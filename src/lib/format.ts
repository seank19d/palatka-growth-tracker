const PALATKA_TZ = "America/New_York";

export function asDate(value: string | Date | null | undefined): Date | null {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  const trimmed = value.trim();
  if (!trimmed) return null;
  // Noon UTC keeps a date-only value on the same calendar day in Palatka.
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? `${trimmed}T12:00:00Z` : trimmed);
  return Number.isNaN(d.getTime()) ? null : d;
}

// Pinned to Palatka time so the server (UTC) and every browser render the same day.
const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: PALATKA_TZ });
const shortDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: PALATKA_TZ });
const isoDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: PALATKA_TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function formatDate(value: string | Date | null | undefined): string {
  const d = asDate(value);
  return d ? longDate.format(d) : "—";
}

export function formatDateShort(value: string | Date | null | undefined): string {
  const d = asDate(value);
  return d ? shortDate.format(d) : "—";
}

/** YYYY-MM-DD in Palatka, valid for `<time dateTime>` and safe to compare as a string. */
export function isoDay(value: string | Date | null | undefined): string | undefined {
  const d = asDate(value);
  return d ? isoDate.format(d) : undefined;
}

export function formatNumber(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatMoney(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * First 1–2 sentences for homepage/directory cards (full narrative stays on the project page).
 * Do not treat single-letter initials (D.R., T., U.S.) as sentence ends — that used to
 * truncate BNR / Horton cards at "D.R." on the developments hub.
 */
export function shortCardBlurb(text: string | null | undefined, max = 220): string {
  const t = String(text ?? "")
    .replace(/\s+/g, " ")
    .trim();
  if (!t) return "";
  // Split on .!? + space, but not after an initial ("D.R.") or a short form ("St. Johns").
  const parts = t
    .split(/(?<=[.!?])(?<!(?:[A-Z]|\b(?:St|Dr|Mr|Mrs|Ms|No|Ave|Rd|Blvd))\.)\s+/)
    .filter(Boolean);
  let out = parts.slice(0, 2).join(" ");
  if (!out) out = t;
  if (out.length <= max) return out;
  const cut = out.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  return `${(sp > 80 ? cut.slice(0, sp) : cut).replace(/[\s.,;:]+$/g, "")}…`;
}

/** Split a What's New sourceLabel that embeds a URL after an em/en dash. */
export function splitSourceLabel(label: string): { text: string; url: string | null } {
  const m = label.trim().match(/^(.*?)(?:\s*[—–]\s*|\s+)(https?:\/\/\S+)\s*$/i);
  if (!m) return { text: label.trim(), url: null };
  const text = m[1].replace(/\s*[—–-]\s*$/, "").trim();
  return { text: text || "Source", url: m[2] };
}

export function parseJson<T>(raw: string | T, fallback: T): T {
  if (raw && typeof raw === "object") return raw as T;
  if (typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** An anchor id from a heading or question. */
export function slugId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
