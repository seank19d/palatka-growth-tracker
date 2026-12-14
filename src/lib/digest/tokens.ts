import { randomBytes, createHash } from "node:crypto";

/** URL-safe token for confirm / unsubscribe links. */
export function newDigestToken(bytes = 24): string {
  return randomBytes(bytes).toString("base64url");
}

/** Stable ISO week key (UTC), e.g. 2026-W50 — used for send idempotency. */
export function digestWeekKey(d = new Date()): string {
  const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  // Thursday in current week decides the year (ISO).
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

export function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").slice(0, 32);
}
