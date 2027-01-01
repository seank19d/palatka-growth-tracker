/**
 * Every email the site sends goes through this file, so they all share one From address.
 * That address must be on palatkahomesreport.com: Resend's shared test domain only delivers
 * to the account owner.
 */

const DEFAULT_FROM = "Palatka Homes Report <digest@palatkahomesreport.com>";

export type ResendFailure = {
  ok: false;
  error: string;
  /** Resend's error class, such as "validation_error" or "restricted_api_key". */
  errorName: string;
  status: number | null;
};

export type ResendSendResult = { ok: true; id: string | null } | ResendFailure;

export function digestFromAddress(): string {
  const configured = process.env.RESEND_DIGEST_FROM?.trim();
  if (!configured || /resend\.dev/i.test(configured)) return DEFAULT_FROM;
  return configured;
}

/** One log line: error class, HTTP status, then Resend's own message. */
export function describeResendFailure(f: Omit<ResendFailure, "ok">): string {
  return `[${f.errorName}${f.status ? ` ${f.status}` : ""}] ${f.error}`;
}

type Failure = Omit<ResendFailure, "ok">;

/** Worth trying again shortly: no answer, rate limited, or Resend itself is failing. */
export function isTemporaryFailure(f: Failure): boolean {
  if (f.status === null) return f.errorName === "network_error";
  return f.status === 429 || f.status >= 500;
}

/** Resend answered and did not take the email. False when it may have gone out anyway. */
export function wasRefused(f: Failure): boolean {
  if (f.status === null) return f.errorName !== "network_error";
  return f.status < 500 && f.status !== 409;
}

/** What to tell someone whose confirmation email could not be sent. */
export function confirmFailureMessage(f: Omit<ResendFailure, "ok">): string {
  const lead = "Could not send the confirmation email.";
  if (isTemporaryFailure(f)) return `${lead} Try again in a few minutes.`;
  if (f.status === 422 && f.errorName !== "invalid_from_address")
    return `${lead} Check the address and try again.`;
  return `${lead} The problem is with our email setup, not your address. Please try again later.`;
}

async function failureFrom(res: Response, label: string): Promise<ResendFailure> {
  const body = (await res.json().catch(() => ({}))) as { name?: string; message?: string };
  return {
    ok: false,
    error: body.message || `${label} ${res.status}`,
    errorName: body.name || "http_error",
    status: res.status,
  };
}

function networkFailure(err: unknown, label: string): ResendFailure {
  return {
    ok: false,
    error: err instanceof Error ? err.message : `${label} failed`,
    errorName: "network_error",
    status: null,
  };
}

const NO_KEY: ResendFailure = {
  ok: false,
  error: "RESEND_API_KEY unset",
  errorName: "missing_api_key",
  status: null,
};

export function resendApiKey(): string | null {
  return process.env.RESEND_API_KEY?.trim() || null;
}

/**
 * Look up the sending domain. `verified` is null when the lookup itself failed, which is normal:
 * a sending-only key may not read domains. Null never means "unverified".
 */
export async function resendDomainStatus(domain = "palatkahomesreport.com"): Promise<{
  configured: boolean;
  verified: boolean | null;
  records: Array<{ record: string; name: string; type: string; value: string; status?: string }>;
  error?: string;
}> {
  const key = resendApiKey();
  if (!key)
    return { configured: false, verified: null, records: [], error: "RESEND_API_KEY unset" };
  try {
    const res = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: `Bearer ${key}` },
    });
    const body = (await res.json().catch(() => ({}))) as {
      data?: Array<{
        name: string;
        status: string;
        records?: Array<{
          record: string;
          name: string;
          type: string;
          value: string;
          status?: string;
        }>;
      }>;
      message?: string;
    };
    if (!res.ok) {
      return {
        configured: false,
        verified: null,
        records: [],
        error: body.message || `domains ${res.status}`,
      };
    }
    const hit = (body.data ?? []).find(
      (d) => d.name === domain || d.name.endsWith(`.${domain}`) || domain.endsWith(`.${d.name}`),
    );
    if (!hit) {
      return { configured: false, verified: false, records: [] };
    }
    return {
      configured: true,
      verified: hit.status === "verified",
      records: hit.records ?? [],
    };
  } catch (err) {
    return {
      configured: false,
      verified: null,
      records: [],
      error: err instanceof Error ? err.message : "domains lookup failed",
    };
  }
}

export async function ensureResendDomain(domain = "palatkahomesreport.com"): Promise<{
  ok: boolean;
  domainId?: string;
  records?: Array<{ record: string; name: string; type: string; value: string }>;
  error?: string;
}> {
  const key = resendApiKey();
  if (!key) return { ok: false, error: "RESEND_API_KEY unset" };
  const existing = await resendDomainStatus(domain);
  if (existing.configured) {
    return { ok: true, records: existing.records };
  }
  try {
    const res = await fetch("https://api.resend.com/domains", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ name: domain }),
    });
    const body = (await res.json().catch(() => ({}))) as {
      id?: string;
      records?: Array<{ record: string; name: string; type: string; value: string }>;
      message?: string;
    };
    if (!res.ok) {
      return { ok: false, error: body.message || `create domain ${res.status}` };
    }
    return { ok: true, domainId: body.id, records: body.records };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "create domain failed" };
  }
}

export async function sendResendEmail(opts: {
  to: string | string[];
  subject: string;
  html?: string;
  text: string;
  headers?: Record<string, string>;
  tags?: Array<{ name: string; value: string }>;
  /** Resend ignores a repeat of the same key for 24 hours. */
  idempotencyKey?: string;
}): Promise<ResendSendResult> {
  const { idempotencyKey, ...email } = opts;
  const key = resendApiKey();
  if (!key) return NO_KEY;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "content-type": "application/json",
        ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      },
      body: JSON.stringify({
        ...email,
        from: digestFromAddress(),
        to: Array.isArray(opts.to) ? opts.to : [opts.to],
      }),
    });
    if (!res.ok) return await failureFrom(res, "resend");
    const body = (await res.json().catch(() => ({}))) as { id?: string };
    return { ok: true, id: body.id ?? null };
  } catch (err) {
    return networkFailure(err, "resend");
  }
}

/** Resend batch API — up to 100 emails per request (free-tier friendly). */
export async function sendResendBatch(
  emails: Array<{
    to: string[];
    subject: string;
    html: string;
    text: string;
    headers?: Record<string, string>;
    tags?: Array<{ name: string; value: string }>;
  }>,
  idempotencyKey?: string,
): Promise<{ ok: true; ids: Array<string | null> } | ResendFailure> {
  const key = resendApiKey();
  if (!key) return NO_KEY;
  if (!emails.length) return { ok: true, ids: [] };
  const from = digestFromAddress();
  try {
    const res = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "content-type": "application/json",
        ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      },
      body: JSON.stringify(emails.map((e) => ({ ...e, from }))),
    });
    if (!res.ok) return await failureFrom(res, "batch");
    const body = (await res.json().catch(() => ({}))) as { data?: Array<{ id?: string }> };
    return { ok: true, ids: (body.data ?? []).map((d) => d.id ?? null) };
  } catch (err) {
    return networkFailure(err, "batch");
  }
}
