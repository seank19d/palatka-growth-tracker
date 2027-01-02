export type HearingRef = { date: string; place?: string; when: string; title: string };

/** Page anchor for a hearing row. Place tells apart two boards that meet on one date. */
export function hearingId(h: { date: string; place?: string }): string {
  const place = h.place ? `-${h.place.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : "";
  return `hearing-${h.date}${place}`;
}

/** Upcoming soonest first, past newest first. A hearing stays upcoming through its own day. */
export function splitHearings<T extends { date: string }>(
  hearings: readonly T[],
  today: string,
): { upcoming: T[]; past: T[] } {
  const sorted = [...hearings].sort((a, b) => a.date.localeCompare(b.date));
  return {
    upcoming: sorted.filter((h) => h.date >= today),
    past: sorted.filter((h) => h.date < today).reverse(),
  };
}
