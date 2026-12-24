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
