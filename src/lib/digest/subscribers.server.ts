import { getSql } from "@/lib/db";
import { normalizeEmail } from "@/lib/data/leads.server";
import { hashIp, newDigestToken } from "@/lib/digest/tokens";
import { SITE_URL } from "@/lib/seo";
import {
  confirmFailureMessage,
  describeResendFailure,
  sendResendEmail,
} from "@/lib/digest/resend.server";

const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX_PER_IP = 8;
const RATE_MAX_PER_EMAIL = 3;

type RateBucket = { n: number; reset: number };
const ipBuckets = new Map<string, RateBucket>();
const emailBuckets = new Map<string, RateBucket>();

function hitRate(map: Map<string, RateBucket>, key: string, max: number): boolean {
  const now = Date.now();
  const cur = map.get(key);
  if (!cur || now > cur.reset) {
    map.set(key, { n: 1, reset: now + RATE_WINDOW_MS });
    return false;
  }
  cur.n += 1;
  return cur.n > max;
}

export type DigestSubscribeResult =
  | { ok: true; alreadyConfirmed: boolean }
  | { ok: false; error: string };

export async function subscribeDigest(input: {
  email: unknown;
  source?: unknown;
  honeypot?: unknown;
  ip?: string | null;
}): Promise<DigestSubscribeResult> {
  // Honeypot: pretend success so bots leave.
  if (String(input.honeypot ?? "").trim()) return { ok: true, alreadyConfirmed: false };

  const email = normalizeEmail(input.email);
  if (!email) return { ok: false, error: "Enter a real email address." };

  const ip = (input.ip ?? "unknown").slice(0, 80);
  if (hitRate(ipBuckets, hashIp(ip), RATE_MAX_PER_IP)) {
    return { ok: false, error: "Too many signup attempts. Try again in an hour." };
  }
  if (hitRate(emailBuckets, email, RATE_MAX_PER_EMAIL)) {
    return { ok: false, error: "Too many signup attempts for that address. Try again later." };
  }

  const source = String(input.source ?? "").trim().slice(0, 120) || null;
  const sql = await getSql();

  const existing = await sql<{
    id: number;
    status: string;
    confirm_token: string | null;
  }>`
    select id, status, confirm_token from digest_subscribers
    where lower(email) = ${email}
    limit 1
  `;

  if (existing[0]?.status === "confirmed") {
    return { ok: true, alreadyConfirmed: true };
  }

  // Keep a pending token, so the link in an earlier confirmation email still works.
  const confirmToken =
    (existing[0]?.status === "pending" && existing[0].confirm_token) || newDigestToken();
  const unsubscribeToken = newDigestToken();

  if (existing[0]) {
    await sql.query(
      `update digest_subscribers
       set status = 'pending',
           confirm_token = $2,
           unsubscribe_token = coalesce(unsubscribe_token, $3),
           source = coalesce($4, source),
           unsubscribed_at = null,
           confirmed_at = null
       where id = $1`,
      [existing[0].id, confirmToken, unsubscribeToken, source],
    );
  } else {
    await sql.query(
      `insert into digest_subscribers
         (email, status, confirm_token, unsubscribe_token, source)
       values ($1, 'pending', $2, $3, $4)`,
      [email, confirmToken, unsubscribeToken, source],
    );
  }

  const confirmUrl = `${SITE_URL}/digest/confirm?token=${encodeURIComponent(confirmToken)}`;
  const mail = await sendResendEmail({
    to: email,
    subject: "Confirm your Palatka housing digest",
    text: [
      "Confirm your weekly Palatka Homes Report digest.",
      "",
      `Open this link to confirm: ${confirmUrl}`,
      "",
      "If you did not request this, ignore this email.",
    ].join("\n"),
    html: `<p>Confirm your weekly <strong>Palatka Homes Report</strong> digest.</p>
<p><a href="${confirmUrl}">Confirm my email</a></p>
<p style="color:#435a63;font-size:13px">If you did not request this, ignore this email.</p>`,
    tags: [{ name: "kind", value: "digest-confirm" }],
  });

  if (!mail.ok) {
    console.error("[digest] confirm email failed", describeResendFailure(mail));
    return { ok: false, error: confirmFailureMessage(mail) };
  }
  console.info("[digest] confirm email accepted", mail.id);

  return { ok: true, alreadyConfirmed: false };
}

export async function confirmDigest(token: unknown): Promise<
  { ok: true; email: string } | { ok: false; error: string }
> {
  const t = String(token ?? "").trim();
  if (!t || t.length < 16) return { ok: false, error: "That confirmation link is invalid." };
  const sql = await getSql();
  const rows = await sql<{ id: number; email: string; status: string }>`
    select id, email, status from digest_subscribers
    where confirm_token = ${t}
    limit 1
  `;
  const row = rows[0];
  if (!row) return { ok: false, error: "That confirmation link is invalid or no longer active." };
  // The token outlives the first visit: mail scanners and second clicks open the same link.
  if (row.status === "confirmed") return { ok: true, email: row.email };
  if (row.status === "unsubscribed") {
    return { ok: false, error: "This address was unsubscribed. Sign up again from the site." };
  }
  await sql.query(
    `update digest_subscribers
     set status = 'confirmed',
         confirmed_at = now()
     where id = $1`,
    [row.id],
  );
  return { ok: true, email: row.email };
}

export async function unsubscribeDigest(token: unknown): Promise<
  { ok: true; email: string } | { ok: false; error: string }
> {
  const t = String(token ?? "").trim();
  if (!t || t.length < 16) return { ok: false, error: "That unsubscribe link is invalid." };
  const sql = await getSql();
  const rows = await sql<{ id: number; email: string; status: string }>`
    select id, email, status from digest_subscribers
    where unsubscribe_token = ${t}
    limit 1
  `;
  const row = rows[0];
  if (!row) return { ok: false, error: "That unsubscribe link is invalid." };
  if (row.status !== "unsubscribed") {
    await sql.query(
      `update digest_subscribers
       set status = 'unsubscribed',
           unsubscribed_at = now(),
           confirm_token = null
       where id = $1`,
      [row.id],
    );
  }
  return { ok: true, email: row.email };
}

export async function listConfirmedSubscribers() {
  const sql = await getSql();
  return sql<{ id: number; email: string; unsubscribe_token: string }>`
    select id, email, unsubscribe_token from digest_subscribers
    where status = 'confirmed'
    order by id
  `;
}
