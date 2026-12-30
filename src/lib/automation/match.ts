type Rule = {
  slug: string;
  keys: string[];
  /** Builder / generic phrases that must also mention Palatka or Putnam County, FL. */
  requirePlace?: boolean;
};

/**
 * Positive Florida / Palatka place signals.
 * Bare "Putnam County" is never enough — WV and TN share the name.
 */
const FL_STRONG =
  /\bpalatka\b|east palatka|\bsjrwmd\b|putnam[\s-]?fl|putnam county,\s*fl|putnam county(?:\s*,)?\s*florida|\bflorida\b.{0,40}\bputnam\b|\bputnam\b.{0,40}\bflorida\b/;

const OUT_OF_STATE =
  /\bwest virginia\b|\bw\.?\s*va\.?\b|\bwv\b|\btennessee\b|\btdot\b|\bgainesboro\b|\bgradeview\b|\bgrade view\b|\bupper cumberland\b|\btheucnow\b|\bcharleston gazette\b|\bwchs\b|\bwsaz\b|\bherald-dispatch\b|\bherald-citizen\b|\bwvgazette\b|\btodayinhuntington\b|\b13wmaz\b|\bmacon\b|\bcookeville\b|\bwinfield\b|\bremington place\b|\bab contracting\b/;

export const MATCHERS: Rule[] = [
  {
    slug: "alford-farms",
    keys: [
      "alford farms",
      "alford farm",
      "pud24-000004",
      "ordinance 2024-017",
      "224892-1",
      "224892-2",
      "224892-3",
    ],
  },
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
    keys: ["nobles crossing", "97645"],
  },
  {
    slug: "b-and-r-east-palatka-pud",
    keys: [
      "pud26-000006",
      "pud 26-00006",
      "pud26-00006",
      "bnr palatka",
      "b and r properties",
      "b & r properties",
      "ordinance 2026-022",
      "232741-1",
      "east river estates",
    ],
  },
  {
    slug: "fulwood-wright-east-river",
    keys: [
      "pud26-000003",
      "fullwood wright",
      "fulwood wright",
      "river bend estates",
      "fulwood road",
    ],
  },
  { slug: "east-river-road", keys: ["east river road", "east river ranch"] },
  { slug: "davis-park", keys: ["207005-2"] },
  { slug: "davis-park", keys: ["davis park"], requirePlace: true },
  { slug: "cypress-landing", keys: ["239494-2"] },
  { slug: "cypress-landing", keys: ["cypress landing"], requirePlace: true },
  { slug: "mclaury-cove", keys: ["mclaury cove", "223774-2"] },
  { slug: "silver-bay", keys: ["112051-2", "silver bay luxury living"] },
  { slug: "silver-bay", keys: ["silver bay"], requirePlace: true },
  { slug: "st-johns-cottages", keys: ["st. johns cottages", "st johns cottages", "cottages at st johns", "176541-2"] },
  { slug: "sherwood-landing", keys: ["sherwood landing"], requirePlace: true },
  { slug: "stella-oaks", keys: ["stella oaks"], requirePlace: true },
  { slug: "stella-oaks", keys: ["230699-1"] },
  {
    slug: "b-and-r-east-palatka-pud",
    keys: ["putnam county blvd", "putnam county boulevard", "w. louis broer", "louis broer"],
    requirePlace: true,
  },
  { slug: "gilbert-road-tract", keys: ["gilbert road", "cpa26-000004", "rez26-000013"] },
  { slug: "gilbert-road-tract", keys: ["1,300-acre", "1300-acre", "1300 acre"], requirePlace: true },
  { slug: "gilbert-road-tract", keys: ["data center", "wastewater treatment"], requirePlace: true },
  { slug: "palatka-riverfront-infill", keys: ["palatka cra", "downtown palatka"] },
  { slug: "american-gardens", keys: ["american gardens"] },
  { slug: "interlachen-lakes", keys: ["interlachen lakes"] },
];

const HOUSING_SIGNAL =
  /\b(subdivision|planned unit|\bpud\b|rezoning|new construction|new homes|homebuilder|home builder|mattamy|alford farms|collection at palatka|century complete|nobles crossing|site plan|final plat|model home|single-family|single family|built-to-rent|build to rent|data center|stormwater|sjrwmd|plat recorded|lot sales|amenity center|annexation)\b/;

export function isOutOfStatePutnamNoise(title: string, snippet = ""): boolean {
  return OUT_OF_STATE.test(`${title} ${snippet}`.toLowerCase());
}

/**
 * True only with positive Florida Palatka / Putnam identification.
 * Headlines that merely say "Putnam County" (WV Remington Place, TN Gradeview) fail.
 */
export function isFloridaHousingPlace(title: string, snippet = ""): boolean {
  const hay = `${title} ${snippet}`.toLowerCase();
  if (OUT_OF_STATE.test(hay)) return false;
  if (/\bpalatka\b|east palatka|\bsjrwmd\b/.test(hay)) return true;
  if (FL_STRONG.test(hay)) return true;
  return false;
}

/** Extra gate before auto-publishing any new project candidate. */
export function hasConfirmedFloridaHousingSignal(title: string, snippet = ""): boolean {
  if (!isFloridaHousingPlace(title, snippet)) return false;
  const hay = `${title} ${snippet}`.toLowerCase();
  // Require a Florida place token plus a housing/land-use token.
  return HOUSING_SIGNAL.test(hay);
}

export function isHousingItem(title: string, snippet = ""): boolean {
  if (!isFloridaHousingPlace(title, snippet)) return false;
  return HOUSING_SIGNAL.test(`${title} ${snippet}`.toLowerCase());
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
    if (name.length >= 8 && hay.includes(name)) {
      // Don't attach WV/TN Putnam headlines to existing Florida projects via fuzzy name.
      if (!isFloridaHousingPlace(text) && !/\bpalatka\b|east palatka|\bsjrwmd\b|alford|nobles|collection/.test(hay)) {
        continue;
      }
      return p;
    }
  }
  return null;
}
