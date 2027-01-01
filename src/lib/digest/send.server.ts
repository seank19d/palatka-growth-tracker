import { getSql } from "@/lib/db";
import {
  buildDigestItems,
  digestSubject,
  renderDigestHtml,
  renderDigestText,
  type DigestItem,
} from "@/lib/digest/build";
import {
  describeResendFailure,
  isTemporaryFailure,
  resendDomainStatus,
  sendResendBatch,
  sendResendEmail,
  wasRefused,
} from "@/lib/digest/resend.server";
import { listConfirmedSubscribers } from "@/lib/digest/subscribers.server";
import { shouldHideAutomatedUpdate, withoutRepeats } from "@/lib/data/updates-public";
import { digestWeekKey, hashIp } from "@/lib/digest/tokens";
import { SITE_URL } from "@/lib/seo";

const BATCH_SIZE = 100; // Resend batch max / free-tier daily ceiling
const RETRY_DELAY_MS = 1500;

export type DigestSendResult = {
  ok: boolean;
  weekKey: string;
  skipped?: boolean;
  reason?: string;
  itemCount?: number;
  recipientCount?: number;
  error?: string;
};

export async function loadDigestItemsSince(days = 7): Promise<DigestItem[]> {
  const sql = await getSql();
  const rows = await sql<{
    id: number;
    title: string;
    body: string;
    created_at: string;
    source_label: string | null;
    project_slug: string | null;
    project_name: string | null;
  }>`
    select u.id, u.title, u.body, u.created_at, u.source_label,
           p.slug as project_slug, p.name as project_name
    from project_updates u
    left join projects p on p.id = u.project_id
    where u.kind = 'whats_new'
      and u.created_at > now() - (${days}::text || ' days')::interval
    order by u.created_at desc
    limit 40
  `;
  const shown = withoutRepeats(rows).filter(
    (r) =>
      !shouldHideAutomatedUpdate({
        sourceLabel: r.source_label,
        title: r.title,
        projectSlug: r.project_slug,
        body: r.body,
      }),
  );
  return buildDigestItems(shown);
}

export async function previewDigest(days = 7): Promise<{
  weekKey: string;
  subject: string;
  itemCount: number;
  items: DigestItem[];
  html: string;
  text: string;
  domainVerified: boolean | null;
}> {
  const weekKey = digestWeekKey();
  const items = await loadDigestItemsSince(days);
  const unsub = `${SITE_URL}/digest/unsubscribe?token=PREVIEW`;
  const subject = digestSubject(items, weekKey);
  const domain = await resendDomainStatus("palatkahomesreport.com");
  return {
    weekKey,
    subject,
    itemCount: items.length,
    items,
    html: renderDigestHtml({
      items,
      weekLabel: weekKey,
      unsubscribeUrl: unsub,
    }),
    text: renderDigestText({
      items,
      weekLabel: weekKey,
      unsubscribeUrl: unsub,
    }),
    domainVerified: domain.verified,
  };
}

type Recipient = { id: number; email: string; unsubscribe_token: string };

/** The unsubscribe link in the email, and the address mail apps post one-click requests to. */
export function unsubscribeUrls(token: string): { page: string; oneClick: string } {
  const query = `?token=${encodeURIComponent(token)}`;
  return {
    page: `${SITE_URL}/digest/unsubscribe${query}`,
    oneClick: `${SITE_URL}/api/digest/unsubscribe${query}`,
  };
}

function digestEmail(r: Recipient, items: DigestItem[], subject: string, weekKey: string) {
  const { page, oneClick } = unsubscribeUrls(r.unsubscribe_token);
  const content = { items, weekLabel: weekKey, unsubscribeUrl: page };
  return {
    to: [r.email],
    subject,
    html: renderDigestHtml(content),
    text: renderDigestText(content),
    headers: {
      "List-Unsubscribe": `<${oneClick}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
    tags: [
      { name: "kind", value: "digest-weekly" },
      { name: "week", value: weekKey },
    ],
  };
}

/**
 * Weekly digest send: news only, confirmed subscribers only. Safe to call again in the same week.
 * Each address is claimed in digest_send_recipients before its email goes out, and a claim is
 * released only when Resend definitely refused the email. So a retry reaches whoever was missed
 * and nobody gets the same week twice, even if two runs overlap.
 */
export async function sendWeeklyDigest(opts?: {
  /** Send one copy to this address only, without touching the weekly record. */
  testTo?: string;
  days?: number;
}): Promise<DigestSendResult> {
  const weekKey = digestWeekKey();

  const domain = await resendDomainStatus("palatkahomesreport.com");
  if (domain.verified === false) {
    console.warn(
      "[digest] palatkahomesreport.com is not verified in Resend — skipping weekly send (no unverified-domain sends).",
    );
    return { ok: true, weekKey, skipped: true, reason: "domain_unverified" };
  }

  const items = await loadDigestItemsSince(opts?.days ?? 7);
  const itemCount = items.length;
  if (!itemCount) return { ok: true, weekKey, skipped: true, reason: "no_new_items", itemCount };
  const subject = digestSubject(items, weekKey);

  if (opts?.testTo) {
    const r = { id: 0, email: opts.testTo, unsubscribe_token: "TEST" };
    const mail = await sendResendEmail(digestEmail(r, items, subject, `${weekKey}-test`));
    return mail.ok
      ? { ok: true, weekKey, itemCount, recipientCount: 1 }
      : { ok: false, weekKey, itemCount, recipientCount: 0, error: describeResendFailure(mail) };
  }

  const confirmed = await listConfirmedSubscribers();
  if (!confirmed.length) {
    return { ok: true, weekKey, skipped: true, reason: "no_recipients", itemCount };
  }

  const sql = await getSql();
  const header = await sql<{ id: number }>`
    insert into digest_sends (week_key, subject, item_count)
    values (${weekKey}, ${subject}, ${itemCount})
    on conflict (week_key) do update
      set skipped_reason = null,
          subject = case when digest_sends.skipped_reason is null
                         then digest_sends.subject else excluded.subject end,
          item_count = case when digest_sends.skipped_reason is null
                            then digest_sends.item_count else excluded.item_count end
    returning id
  `;
  const sendId = header[0]!.id;

  let sent = 0;
  let claimedCount = 0;
  let lastError = "";
  const release = (ids: number[]) =>
    sql.query(
      `delete from digest_send_recipients where send_id = $1 and subscriber_id = any($2::int[])`,
      [sendId, ids],
    );
  const markSent = (r: Recipient, resendId: string | null) =>
    sql.query(
      `update digest_send_recipients set resend_id = $3 where send_id = $1 and subscriber_id = $2`,
      [sendId, r.id, resendId],
    );

  for (let i = 0; i < confirmed.length; i += BATCH_SIZE) {
    const ids = confirmed.slice(i, i + BATCH_SIZE).map((r) => r.id);
    const claimed = await sql.query<Recipient>(
      `with claims as (
         insert into digest_send_recipients (send_id, subscriber_id, email)
         select $1, id, email from digest_subscribers
         where id = any($2::int[]) and status = 'confirmed'
         on conflict (send_id, subscriber_id) do nothing
         returning subscriber_id
       )
       select s.id, s.email, s.unsubscribe_token
       from digest_subscribers s join claims c on c.subscriber_id = s.id
       order by s.id`,
      [sendId, ids],
    );
    if (!claimed.length) continue;
    claimedCount += claimed.length;

    const emails = claimed.map((r) => digestEmail(r, items, subject, weekKey));
    const key = `digest/${weekKey}/${claimed.map((r) => r.id).join("-")}`;
    const batchKey = key.length > 200 ? `digest/${weekKey}/${hashIp(key)}` : key;
    let batch = await sendResendBatch(emails, batchKey);
    if (!batch.ok && isTemporaryFailure(batch)) {
      console.warn("[digest] batch failed, retrying once", describeResendFailure(batch));
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      batch = await sendResendBatch(emails, batchKey);
    }

    if (batch.ok) {
      for (const [j, r] of claimed.entries()) await markSent(r, batch.ids[j] ?? null);
      sent += claimed.length;
      continue;
    }

    lastError = describeResendFailure(batch);
    console.error("[digest] batch failed", lastError);
    // No clear answer from Resend: the emails may have gone out, so keep the claims.
    if (!wasRefused(batch)) continue;
    // One bad address makes Resend refuse the whole batch, so try each person alone.
    if (batch.status !== 400 && batch.status !== 422) {
      await release(claimed.map((r) => r.id));
      continue;
    }
    for (const [j, r] of claimed.entries()) {
      const one = await sendResendEmail({
        ...emails[j]!,
        idempotencyKey: `digest/${weekKey}/single/${r.id}`,
      });
      if (one.ok) {
        await markSent(r, one.id);
        sent += 1;
      } else {
        lastError = describeResendFailure(one);
        console.error("[digest] single send failed, subscriber", r.id, lastError);
        if (wasRefused(one)) await release([r.id]);
      }
    }
  }

  await sql.query(
    `update digest_sends
     set recipient_count = (select count(*) from digest_send_recipients where send_id = $1)
     where id = $1`,
    [sendId],
  );

  if (!claimedCount) {
    return { ok: true, weekKey, skipped: true, reason: "already_sent", itemCount };
  }
  if (sent === claimedCount) return { ok: true, weekKey, itemCount, recipientCount: sent };
  return { ok: false, weekKey, itemCount, recipientCount: sent, error: lastError };
}

/** Friday from 12:00 UTC (7 a.m. Eastern in winter), so an overnight job run never sends early. */
export function isDigestTime(d = new Date()): boolean {
  return d.getUTCDay() === 5 && d.getUTCHours() >= 12;
}
