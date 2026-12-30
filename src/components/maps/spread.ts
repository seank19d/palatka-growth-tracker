export type Mark = {
  slug: string;
  name: string;
  /** Exact position, in percent of the map. */
  x: number;
  y: number;
};

export type Placed = {
  /** Where the pin is drawn once overlaps are eased apart, in percent of the map. */
  ox: number;
  oy: number;
};

const EDGE = 4;
const clamp = (n: number) => Math.min(100 - EDGE, Math.max(EDGE, n));

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Ease overlapping pins apart until each pair is `gap` apart, measured in percent of the map's
 * height. Both pins in a pair move, so a cluster opens around its true centre.
 */
export function spreadMarks<T extends Mark>(
  marks: T[],
  aspect: number,
  gap: number,
): (T & Placed)[] {
  const out = marks.map((m) => ({ ...m, ox: clamp(m.x), oy: clamp(m.y) }));
  for (let pass = 0; pass < 200; pass += 1) {
    let moved = false;
    for (let i = 1; i < out.length; i += 1) {
      for (let j = 0; j < i; j += 1) {
        const a = out[i];
        const b = out[j];
        const dx = (a.ox - b.ox) * aspect;
        const dy = a.oy - b.oy;
        const dist = Math.hypot(dx, dy);
        if (dist >= gap) continue;
        const angle = dist === 0 ? i : Math.atan2(dy, dx);
        const push = (gap - dist) / 2 + 0.02;
        const px = (Math.cos(angle) * push) / aspect;
        const py = Math.sin(angle) * push;
        a.ox = clamp(a.ox + px);
        a.oy = clamp(a.oy + py);
        b.ox = clamp(b.ox - px);
        b.oy = clamp(b.oy - py);
        moved = true;
      }
    }
    if (!moved) break;
  }
  // Rounded because the server and the browser can differ in the last digits of a sine.
  return out.map((m) => ({ ...m, ox: round2(m.ox), oy: round2(m.oy) }));
}

/** One pin, two positions: phones need more room between pins than a wide map does. */
export function pinPosition(wide: Placed, compact: Placed): Record<`--${string}`, string> {
  return {
    "--x": `${wide.ox}%`,
    "--y": `${wide.oy}%`,
    "--compact-x": `${compact.ox}%`,
    "--compact-y": `${compact.oy}%`,
  };
}
