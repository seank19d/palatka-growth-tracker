import { getSql } from "@/lib/db";
import {
  buildDigestItems,
  digestSubject,
  renderDigestHtml,
  renderDigestText,
  type DigestItem,
} from "@/lib/digest/build";
import {
  digestFromAddress,
  mailingAddress,
  resendDomainStatus,
  sendResendBatch,
  sendResendEmail,
} from "@/lib/digest/resend.server";
import { listConfirmedSubscribers } from "@/lib/digest/subscribers.server";
import { digestWeekKey } from "@/lib/digest/tokens";
import { SITE_URL } from "@/lib/seo";

const BATCH_SIZE = 100; // Resend batch max / free-tier daily ceiling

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
  return buildDigestItems(rows);
}

export async function previewDigest(days = 7): Promise<{
  weekKey: string;
  subject: string;
  itemCount: number;
  items: DigestItem[];
  html: string;
  text: string;
  mailingAddressSet: boolean;
  domainVerified: boolean;
}> {
  const weekKey = digestWeekKey();
  const items = await loadDigestItemsSince(days);
  const address = mailingAddress() ?? "[DIGEST_MAILING_ADDRESS not set]";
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
      mailingAddress: address,
      includeKitLink: true,
    }),
    text: renderDigestText({
      items,
      weekLabel: weekKey,
      unsubscribeUrl: unsub,
      mailingAddress: address,
      includeKitLink: true,
    }),
    mailingAddressSet: Boolean(mailingAddress()),
    domainVerified: domain.verified,
  };
}

/**
 * Weekly digest send. Idempotent per ISO week_key.
 * Skips (ok:true, skipped:true) when nothing new, mailing address unset,
 * or sending domain unverified — never double-sends.
 */
export async function sendWeeklyDigest(opts?: {
  force?: boolean;
  /** Override recipients (admin test). Still records under week_key + "-test" if test. */
  testTo?: string;
  days?: number;
}): Promise<DigestSendResult> {
  const weekKey = opts?.testTo ? `${digestWeekKey()}-test` : digestWeekKey();
  const sql = await getSql();

  const existing = await sql<{ id: number; skipped_reason: string | null }>`
    select id, skipped_reason from digest_sends where week_key = ${weekKey} limit 1
  `;
  if (existing[0] && !opts?.force) {
    const prior = existing[0].skipped_reason || "";
    // Config skips from older builds should not permanently block the week.
    if (
      prior === "missing_mailing_address" ||
      prior === "domain_unverified"
    ) {
      await sql.query(`delete from digest_sends where id = $1`, [existing[0].id]);
    } else {
      return {
        ok: true,
        weekKey,
        skipped: true,
        reason: existing[0].skipped_reason || "already_sent",
        recipientCount: 0,
      };
    }
  }

  const address = mailingAddress();
  if (!address) {
    // Do not persist this skip — once Sean sets DIGEST_MAILING_ADDRESS, the next cron can send.
    console.warn(
      "[digest] DIGEST_MAILING_ADDRESS is unset — skipping weekly send (CAN-SPAM). Set it in Vercel env.",
    );
    return {
      ok: true,
      weekKey,
      skipped: true,
      reason: "missing_mailing_address",
    };
  }

  const domain = await resendDomainStatus("palatkahomesreport.com");
  const testViaOnboarding = Boolean(opts?.testTo) && !domain.verified;
  if (!domain.verified && !testViaOnboarding) {
    // Config gate — do not persist so retries work after DNS verifies.
    console.warn(
      "[digest] palatkahomesreport.com is not verified in Resend — skipping weekly send (no unverified-domain sends).",
      domain.error || "",
    );
    return {
      ok: true,
      weekKey,
      skipped: true,
      reason: "domain_unverified",
      error: domain.error,
    };
  }
  if (testViaOnboarding) {
    console.warn(
      "[digest] domain unverified — admin test send will use onboarding@resend.dev only (not the custom From).",
    );
  }

  const items = await loadDigestItemsSince(opts?.days ?? 7);
  if (!items.length) {
    await recordSkip(sql, weekKey, "no_new_items", 0);
    return { ok: true, weekKey, skipped: true, reason: "no_new_items", itemCount: 0 };
  }

  const subject = digestSubject(items, weekKey);
  const from = testViaOnboarding
    ? "Palatka Homes Report <onboarding@resend.dev>"
    : digestFromAddress();

  type Recipient = { id: number; email: string; unsubscribe_token: string };
  let recipients: Recipient[];
  if (opts?.testTo) {
    recipients = [
      {
        id: 0,
        email: opts.testTo,
        unsubscribe_token: "TEST",
      },
    ];
  } else {
    recipients = await listConfirmedSubscribers();
  }

  if (!recipients.length) {
    await recordSkip(sql, weekKey, "no_recipients", items.length);
    return {
      ok: true,
      weekKey,
      skipped: true,
      reason: "no_recipients",
      itemCount: items.length,
    };
  }

  // Insert send header first (unique week_key) — concurrent cron loses the race safely.
  let sendId: number;
  try {
    if (existing[0] && opts?.force) {
      await sql.query(`delete from digest_sends where id = $1`, [existing[0].id]);
    }
    const inserted = await sql<{ id: number }>`
      insert into digest_sends (week_key, subject, item_count, recipient_count)
      values (${weekKey}, ${subject}, ${items.length}, ${recipients.length})
      returning id
    `;
    sendId = inserted[0]!.id;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (/unique|duplicate/i.test(msg)) {
      return { ok: true, weekKey, skipped: true, reason: "already_sent" };
    }
    return { ok: false, weekKey, error: msg };
  }

  let sent = 0;
  for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
    const chunk = recipients.slice(i, i + BATCH_SIZE);
    const payloads = chunk.map((r) => {
      const unsubPage =
        r.unsubscribe_token === "TEST"
          ? `${SITE_URL}/digest/unsubscribe`
          : `${SITE_URL}/digest/unsubscribe?token=${encodeURIComponent(r.unsubscribe_token)}`;
      const unsubApi =
        r.unsubscribe_token === "TEST"
          ? `${SITE_URL}/api/digest/unsubscribe`
          : `${SITE_URL}/api/digest/unsubscribe?token=${encodeURIComponent(r.unsubscribe_token)}`;
      return {
        from,
        to: [r.email],
        subject,
        html: renderDigestHtml({
          items,
          weekLabel: weekKey,
          unsubscribeUrl: unsubPage,
          mailingAddress: address,
          includeKitLink: true,
        }),
        text: renderDigestText({
          items,
          weekLabel: weekKey,
          unsubscribeUrl: unsubPage,
          mailingAddress: address,
          includeKitLink: true,
        }),
        headers: {
          "List-Unsubscribe": `<${unsubApi}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
        tags: [
          { name: "kind", value: "digest-weekly" },
          { name: "week", value: weekKey },
        ],
      };
    });

    // Prefer batch; fall back to single sends if batch fails.
    const batch = await sendResendBatch(payloads);
    if (batch.ok) {
      for (let j = 0; j < chunk.length; j++) {
        const r = chunk[j]!;
        if (r.id > 0) {
          await sql.query(
            `insert into digest_send_recipients (send_id, subscriber_id, email, resend_id)
             values ($1,$2,$3,$4)
             on conflict (send_id, subscriber_id) do nothing`,
            [sendId, r.id, r.email, batch.ids[j] ?? null],
          );
        }
        sent += 1;
      }
    } else {
      console.warn("[digest] batch failed, falling back to singles", batch.error);
      for (const r of chunk) {
        const unsubPage =
          r.unsubscribe_token === "TEST"
            ? `${SITE_URL}/digest/unsubscribe`
            : `${SITE_URL}/digest/unsubscribe?token=${encodeURIComponent(r.unsubscribe_token)}`;
        const unsubApi =
          r.unsubscribe_token === "TEST"
            ? `${SITE_URL}/api/digest/unsubscribe`
            : `${SITE_URL}/api/digest/unsubscribe?token=${encodeURIComponent(r.unsubscribe_token)}`;
        const one = await sendResendEmail({
          to: r.email,
          from,
          subject,
          html: renderDigestHtml({
            items,
            weekLabel: weekKey,
            unsubscribeUrl: unsubPage,
            mailingAddress: address,
            includeKitLink: true,
          }),
          text: renderDigestText({
            items,
            weekLabel: weekKey,
            unsubscribeUrl: unsubPage,
            mailingAddress: address,
            includeKitLink: true,
          }),
          headers: {
            "List-Unsubscribe": `<${unsubApi}>`,
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
          },
          tags: [
            { name: "kind", value: "digest-weekly" },
            { name: "week", value: weekKey },
          ],
          allowOnboardingFallback: false,
        });
        if (one.ok && r.id > 0) {
          await sql.query(
            `insert into digest_send_recipients (send_id, subscriber_id, email, resend_id)
             values ($1,$2,$3,$4)
             on conflict (send_id, subscriber_id) do nothing`,
            [sendId, r.id, r.email, one.id],
          );
          sent += 1;
        } else if (!one.ok) {
          console.error("[digest] single send failed", r.email, one.error);
        }
      }
    }
  }

  await sql.query(
    `update digest_sends set recipient_count = $2 where id = $1`,
    [sendId, sent],
  );

  return {
    ok: true,
    weekKey,
    itemCount: items.length,
    recipientCount: sent,
  };
}

async function recordSkip(
  sql: Awaited<ReturnType<typeof getSql>>,
  weekKey: string,
  reason: string,
  itemCount: number,
) {
  try {
    await sql.query(
      `insert into digest_sends (week_key, subject, item_count, recipient_count, skipped_reason)
       values ($1, $2, $3, 0, $4)
       on conflict (week_key) do nothing`,
      [weekKey, `skipped:${reason}`, itemCount, reason],
    );
  } catch (err) {
    console.warn("[digest] recordSkip failed", err);
  }
}

/** True when UTC day is Friday — used by the daily cron piggyback (Hobby: 1 cron). */
export function isFridayUtc(d = new Date()): boolean {
  return d.getUTCDay() === 5;
}
