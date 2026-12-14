/** Keep digest HTML free of path aliases so unit tests can import this module. */
const SITE_URL = "https://www.palatkahomesreport.com";

function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export type DigestItem = {
  id: number | string;
  title: string;
  body: string;
  createdAt: string;
  projectSlug: string | null;
  projectName: string | null;
  sourceLabel: string | null;
  href: string;
};

const LOG_VOICE =
  /\b(public-source pass|round-\w+|evening recheck|afternoon recheck|night recheck|\d{1,2}:\d{2}\s*p\.?m\.?\s*ET\s*pass)\b/i;

/** Drop internal ops log wording; keep reader-facing facts. */
export function isReaderFacingDigestItem(title: string, body: string): boolean {
  if (LOG_VOICE.test(title) || LOG_VOICE.test(body)) return false;
  const t = `${title} ${body}`.trim();
  return t.length >= 40;
}

export function truncatePlain(text: string, max = 280): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  let cut = t.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  if (sp > Math.floor(max * 0.6)) cut = cut.slice(0, sp);
  return `${cut.replace(/[\s.,;:]+$/g, "")}…`;
}

export function buildDigestItems(
  rows: Array<{
    id: number;
    title: string;
    body: string;
    created_at: string;
    source_label: string | null;
    project_slug: string | null;
    project_name: string | null;
  }>,
): DigestItem[] {
  const out: DigestItem[] = [];
  for (const r of rows) {
    if (!isReaderFacingDigestItem(r.title, r.body)) continue;
    const href = r.project_slug
      ? absoluteUrl(`/developments/${r.project_slug}`)
      : absoluteUrl("/whats-new");
    out.push({
      id: r.id,
      title: r.title.trim(),
      body: truncatePlain(r.body, 320),
      createdAt: String(r.created_at),
      projectSlug: r.project_slug,
      projectName: r.project_name,
      sourceLabel: r.source_label,
      href,
    });
  }
  return out;
}

export function digestSubject(items: DigestItem[], weekLabel: string): string {
  if (!items.length) return `Palatka housing digest — ${weekLabel}`;
  const first = items[0].title.replace(/^Dec \d+:\s*/i, "").slice(0, 70);
  return `Palatka housing this week: ${first}`;
}

export function renderDigestHtml(opts: {
  items: DigestItem[];
  weekLabel: string;
  unsubscribeUrl: string;
  mailingAddress: string;
  includeKitLink?: boolean;
}): string {
  const { items, weekLabel, unsubscribeUrl, mailingAddress, includeKitLink } = opts;
  const rows = items
    .map(
      (it) => `
      <tr>
        <td style="padding:18px 0;border-top:1px solid #dce2dc;">
          <p style="margin:0 0 6px;font:600 18px/1.35 Georgia,serif;color:#123b36;">
            <a href="${escapeHtml(it.href)}" style="color:#123b36;text-decoration:none;">${escapeHtml(it.title)}</a>
          </p>
          <p style="margin:0;font:15px/1.6 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#24352c;">
            ${escapeHtml(it.body)}
          </p>
          <p style="margin:10px 0 0;font:12px/1.4 monospace;color:#56685d;">
            ${escapeHtml(formatShortDate(it.createdAt))}
            ${it.projectName ? ` · ${escapeHtml(it.projectName)}` : ""}
          </p>
        </td>
      </tr>`,
    )
    .join("");

  const kit = includeKitLink
    ? `<p style="margin:24px 0 0;font:14px/1.55 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#24352c;">
         Moving soon? <a href="${SITE_URL}/house" style="color:#123b36;">Browse home essentials on the site</a>
         (Amazon links; check price on Amazon — we do not publish frozen prices).
       </p>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Palatka Homes Report — weekly digest</title>
</head>
<body style="margin:0;padding:0;background:#f3f6f3;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f6f3;">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #dce2dc;">
          <tr>
            <td style="padding:28px 24px 8px;background:#123b36;color:#fff;">
              <p style="margin:0;font:12px/1.2 monospace;letter-spacing:.08em;text-transform:uppercase;opacity:.85;">Palatka Homes Report</p>
              <h1 style="margin:10px 0 0;font:600 26px/1.25 Georgia,serif;">Weekly housing digest</h1>
              <p style="margin:8px 0 0;font:14px/1.5 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;opacity:.9;">${escapeHtml(weekLabel)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 24px 28px;">
              <p style="margin:16px 0 0;font:15px/1.6 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#24352c;">
                Verified Putnam County, Florida housing notes from the past week — agendas, builder checks, and file changes. Nothing invented.
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
              ${kit}
              <p style="margin:28px 0 0;font:13px/1.55 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#56685d;">
                You’re receiving this because you confirmed a weekly digest subscription at
                <a href="${SITE_URL}" style="color:#123b36;">palatkahomesreport.com</a>.
              </p>
              <p style="margin:10px 0 0;font:13px/1.55 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#56685d;">
                <a href="${escapeHtml(unsubscribeUrl)}" style="color:#123b36;">Unsubscribe</a>
                · Independent report, not a brokerage.
              </p>
              <p style="margin:14px 0 0;font:12px/1.5 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#56685d;">
                ${escapeHtml(mailingAddress)}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function renderDigestText(opts: {
  items: DigestItem[];
  weekLabel: string;
  unsubscribeUrl: string;
  mailingAddress: string;
  includeKitLink?: boolean;
}): string {
  const lines = [
    `Palatka Homes Report — weekly housing digest`,
    opts.weekLabel,
    "",
    "Verified Putnam County, Florida housing notes from the past week.",
    "",
  ];
  for (const it of opts.items) {
    lines.push(it.title);
    lines.push(it.body);
    lines.push(it.href);
    lines.push("");
  }
  if (opts.includeKitLink) {
    lines.push(`Moving soon? Home essentials: ${SITE_URL}/house`);
    lines.push("(Amazon links; check price on Amazon — no frozen prices.)");
    lines.push("");
  }
  lines.push("You’re receiving this because you confirmed a weekly digest subscription.");
  lines.push(`Unsubscribe: ${opts.unsubscribeUrl}`);
  lines.push(opts.mailingAddress);
  return lines.join("\n");
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
