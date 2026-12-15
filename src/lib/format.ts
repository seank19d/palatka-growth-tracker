import { format, parseISO } from "date-fns";

export function asDate(value: string | Date | null | undefined): Date | null {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const d = parseISO(trimmed);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const d = new Date(trimmed);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatDate(value: string | Date | null | undefined): string {
  const d = asDate(value);
  if (!d) return "—";
  return format(d, "MMMM d, yyyy");
}

export function formatDateShort(value: string | Date | null | undefined): string {
  const d = asDate(value);
  if (!d) return "—";
  return format(d, "MMM d, yyyy");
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
  // Split on .!? + space only when the period is not an initial like "D." / "R." / "T.".
  const parts = t.split(/(?<=[.!?])(?<![A-Z]\.)\s+/).filter(Boolean);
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
