/**
 * Thin Resend helpers for digest mail.
 * Never send marketing digests from an unverified domain — confirmation
 * emails may use RESEND_FROM or the safe onboarding fallback when needed.
 */

const ONBOARDING_FROM = "Palatka Homes Report <onboarding@resend.dev>";

export type ResendSendResult =
  | { ok: true; id: string | null }
  | { ok: false; error: string };

export function digestFromAddress(): string {
  const configured = process.env.RESEND_DIGEST_FROM?.trim() || process.env.RESEND_FROM?.trim();
  if (configured) return configured;
  // Preferred production From once DNS is verified in Resend.
  return "Palatka Homes Report <digest@palatkahomesreport.com>";
}

export function mailingAddress(): string | null {
  const a = process.env.DIGEST_MAILING_ADDRESS?.trim();
  return a || null;
}

export function resendApiKey(): string | null {
  return process.env.RESEND_API_KEY?.trim() || null;
}

/** List domains; used to gate weekly sends on a verified custom domain. */
export async function resendDomainStatus(domain = "palatkahomesreport.com"): Promise<{
  configured: boolean;
  verified: boolean;
  records: Array<{ record: string; name: string; type: string; value: string; status?: string }>;
  error?: string;
}> {
  const key = resendApiKey();
  if (!key) return { configured: false, verified: false, records: [], error: "RESEND_API_KEY unset" };
  try {
    const res = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: `Bearer ${key}` },
    });
    const body = (await res.json().catch(() => ({}))) as {
      data?: Array<{
        name: string;
        status: string;
        records?: Array<{ record: string; name: string; type: string; value: string; status?: string }>;
      }>;
      message?: string;
    };
    if (!res.ok) {
      return {
        configured: false,
        verified: false,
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
      verified: false,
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
  from?: string;
  headers?: Record<string, string>;
  tags?: Array<{ name: string; value: string }>;
  /** When true, allow onboarding@resend.dev fallback (confirm mail only). */
  allowOnboardingFallback?: boolean;
}): Promise<ResendSendResult> {
  const key = resendApiKey();
  if (!key) return { ok: false, error: "RESEND_API_KEY unset" };

  let from = opts.from ?? digestFromAddress();
  const usingCustom =
    !from.includes("resend.dev") && !from.includes("onboarding@");
  if (usingCustom) {
    const status = await resendDomainStatus("palatkahomesreport.com");
    if (!status.verified) {
      if (opts.allowOnboardingFallback !== false) {
        // Confirmations may fall back; weekly digests must pass allowOnboardingFallback: false.
        if (opts.allowOnboardingFallback) {
          from = ONBOARDING_FROM;
        } else {
          return {
            ok: false,
            error: "Sending domain palatkahomesreport.com is not verified in Resend",
          };
        }
      } else {
        return {
          ok: false,
          error: "Sending domain palatkahomesreport.com is not verified in Resend",
        };
      }
    }
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: Array.isArray(opts.to) ? opts.to : [opts.to],
        subject: opts.subject,
        html: opts.html,
        text: opts.text,
        headers: opts.headers,
        tags: opts.tags,
      }),
    });
    const body = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!res.ok) {
      return { ok: false, error: body.message || `resend ${res.status}` };
    }
    return { ok: true, id: body.id ?? null };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "resend failed" };
  }
}

/** Resend batch API — up to 100 emails per request (free-tier friendly). */
export async function sendResendBatch(
  emails: Array<{
    from: string;
    to: string[];
    subject: string;
    html: string;
    text: string;
    headers?: Record<string, string>;
    tags?: Array<{ name: string; value: string }>;
  }>,
): Promise<{ ok: boolean; ids: Array<string | null>; error?: string }> {
  const key = resendApiKey();
  if (!key) return { ok: false, ids: [], error: "RESEND_API_KEY unset" };
  if (!emails.length) return { ok: true, ids: [] };
  try {
    const res = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(emails),
    });
    const body = (await res.json().catch(() => ({}))) as {
      data?: Array<{ id?: string }>;
      message?: string;
    };
    if (!res.ok) {
      return { ok: false, ids: [], error: body.message || `batch ${res.status}` };
    }
    const ids = (body.data ?? []).map((d) => d.id ?? null);
    return { ok: true, ids };
  } catch (err) {
    return {
      ok: false,
      ids: [],
      error: err instanceof Error ? err.message : "batch failed",
    };
  }
}
