type Rule = {
  slug: string;
  keys: string[];
  /** Builder / generic phrases that must also mention Palatka or Putnam. */
  requirePlace?: boolean;
};

/** Florida / Palatka place signals. Bare "Putnam" alone is not enough (WV and TN share the name). */
const FL_PLACE =
  /\bpalatka\b|east palatka|\bsjrwmd\b|\bflorida\b|\bfl\b|putnam[\s-]?fl|putnam county,\s*fl/;

const OUT_OF_STATE =
  /\bwest virginia\b|\bw\.?\s*va\.?\b|\bwv\b|\btennessee\b|\btdot\b|\bgainesboro\b|\bcharleston gazette\b|\bwchs\b|\bwsaz\b|\bherald-dispatch\b|\bherald-citizen\b|\btheucnow\b|\b13wmaz\b|\bmacon\b|\bcookeville\b/;

export const MATCHERS: Rule[] = [
  { slug: "alford-farms", keys: ["alford farms", "alford farm", "pud24-000004", "ordinance 2024-017", "224892-1", "224892-2"] },
  {
    slug: "collection-at-palatka",
    keys: ["collection at palatka", "the collection at palatka"],
  },
  {
    slug: "collection-at-palatka",
    keys: ["century complete", "mattamy"],
    requirePlace: true,
  },
  {
    slug: "nobles-crossing",
    keys: ["nobles crossing"],
  },
  {
    slug: "b-and-r-east-palatka-pud",
    keys: ["pud26-000006", "pud 26-00006", "pud26-00006", "b and r properties", "b & r properties"],
  },
  { slug: "east-river-road", keys: ["east river road", "putnam county blvd", "putnam county boulevard"] },
  { slug: "gilbert-road-tract", keys: ["gilbert road"] },
  { slug: "gilbert-road-tract", keys: ["1,300-acre", "1300-acre", "1300 acre"], requirePlace: true },
  { slug: "gilbert-road-tract", keys: ["data center"], requirePlace: true },
  { slug: "palatka-riverfront-infill", keys: ["palatka cra", "downtown palatka"] },
  { slug: "american-gardens", keys: ["american gardens"] },
  { slug: "interlachen-lakes", keys: ["interlachen lakes"] },
];

const HOUSING_SIGNAL =
  /\b(subdivision|planned unit|\bpud\b|rezoning|new construction|new homes|homebuilder|home builder|mattamy|alford farms|collection at palatka|century complete|nobles crossing|site plan|final plat|model home|single-family|single family|built-to-rent|build to rent|data center|stormwater|sjrwmd|plat recorded|lot sales|amenity center)\b/;

export function isOutOfStatePutnamNoise(title: string, snippet = ""): boolean {
  return OUT_OF_STATE.test(`${title} ${snippet}`.toLowerCase());
}

/** True when copy is about Florida Palatka / Putnam — not WV or TN Putnam County. */
export function isFloridaHousingPlace(title: string, snippet = ""): boolean {
  const hay = `${title} ${snippet}`.toLowerCase();
  if (OUT_OF_STATE.test(hay)) return false;
  if (/\bpalatka\b|east palatka|\bsjrwmd\b/.test(hay)) return true;
  if (/\bputnam\b/.test(hay) && (/\bflorida\b|\bfl\b/.test(hay) || /\bpalatka\b/.test(hay))) return true;
  if (FL_PLACE.test(hay)) return true;
  return false;
}

export function isHousingItem(title: string, snippet = ""): boolean {
  const hay = `${title} ${snippet}`.toLowerCase();
  if (!isFloridaHousingPlace(title, snippet)) return false;
  return HOUSING_SIGNAL.test(hay);
}

export function matchProject<T extends { slug: string; name: string }>(
  text: string,
  projects: T[],
): T | null {
  const hay = text.toLowerCase();
  if (OUT_OF_STATE.test(hay) && !/\bpalatka\b|east palatka|\bsjrwmd\b/.test(hay)) {
    return null;
  }
  for (const rule of MATCHERS) {
    if (!rule.keys.some((k) => hay.includes(k))) continue;
    if (rule.requirePlace && !isFloridaHousingPlace(text)) continue;
    return projects.find((p) => p.slug === rule.slug) ?? null;
  }
  for (const p of projects) {
    const name = p.name.toLowerCase();
    if (name.length >= 8 && hay.includes(name)) return p;
  }
  return null;
}
