/** Inviteful card summaries pinned so automation digests cannot re-bot them. */
export const VOICE_CARD_SUMMARIES: {
  slug: string;
  latestSummary: string;
  unitsNote?: string;
  locationLabel?: string;
  status?: string;
  acres?: number | null;
  lotsCurrent?: number | null;
  lotsRezoning?: number | null;
  builder?: string | null;
  developer?: string | null;
  countyCase?: string | null;
  sjrwmdFile?: string | null;
  confidence?: string;
  lat?: number;
  lng?: number;
}[] = [
  {
    slug: "alford-farms",
    latestSummary:
      "Alford Farms is not selling. SJRWMD issued ERP IND-107-224892-1 on November 25, 2025 (that closed the February 2025 RAI). On September 15, 2026 the District approved transfer permit 224892-3 to CRE_JDG Alford Farms Owners, LLC. On September 23, 2026 it issued amenity-center permit 224892-2 (2.25 acres; Dog Branch). No plat is recorded and no model home is open — rechecked Dec 5, 2026 (round three); no newer District decision found. County PUD24-000004 / Ordinance 2024-017 (Aug 13, 2024) entitled roughly 165 acres on SR 207 / Alford Road (up to 700 homes at rezoning; later 559-lot engineering Sept 2025; ~60,000 sq ft commercial). ERP stormwater scope is 167.51 acres. D.R. Horton, Inc. is named as an agent in county filings. Flood-map note: FIRM 12107C0212C.",
    unitsNote:
      "Rezoning materials described up to 700 single-family homes. September 2025 engineering documents describe a 559-lot layout. The lower number is typical as plans move from entitlement to construction documents — it is not a cancellation. District ERP acreage is 167.51.",
    status: "permitting",
    sjrwmdFile: "IND-107-224892-1 / 224892-3",
    confidence: "confirmed",
  },
  {
    slug: "collection-at-palatka",
    latestSummary:
      "The Collection at Palatka by Century Complete is listed as selling. The builder page (rechecked Dec 5, 2026) shows a directions address at 2706 Cecille Ave and move-in-ready inventory including 1408 Carr St, with advertised starting prices from $198,888–$239,990 across three one-story plans. Small in-town product. Prices and lots change on the builder site. Alford Farms on SR 207 remains a Putnam PUD file with an issued SJRWMD ERP and no recorded plat.",
    unitsNote:
      "Century Complete lists three one-story floor plans (about 1,114–1,290 sq ft). As of a December 5, 2026 builder-page recheck, plan asks started around $214,990–$239,990, with at least one move-in-ready home (1408 Carr St) advertised from $198,888. The builder directions address is listed as 2706 Cecille Ave. Verify live — prices change.",
    locationLabel: "2706 Cecille Ave / Carr Street area, Palatka",
    lat: 29.6534,
    lng: -81.6459,
    status: "selling",
  },
  {
    slug: "gilbert-road-tract",
    latestSummary:
      "Gilbert Road remains a watch item, not a residential sales community. An Oct 28, 2026 Putnam BOCC informational item referenced records requests for CPA26-000004 and REZ26-000013 (~97 acres on or near Gilbert Road in East Palatka) in connection with data-center / industrial questions — not a confirmed residential PUD or home-sale opening. Status stays concept until a Florida residential case and housing scope are independently confirmed.",
    status: "concept",
    confidence: "watch",
    countyCase: "CPA26-000004 / REZ26-000013 (reported)",
  },
  {
    slug: "nobles-crossing",
    latestSummary:
      "Nobles Crossing (Century Complete) — builder page rechecked Dec 5, 2026 still shows “Sold Out / New Releases Coming Soon” while advertising three single-story plans from about $304,990–$338,990 and a directions address at 157 Newcastle Road. Treat current move-in inventory as unconfirmed on the primary builder page; verify there before planning a closing. Separate from The Collection at Palatka.",
    unitsNote:
      "Century Complete still publishes three single-story plans (about 1,684–2,023 sq ft) from about $304,990. A Dec 5, 2026 builder-page recheck still showed “Sold Out / New Releases Coming Soon,” so treat move-in inventory as unconfirmed on that primary source. Directions address listed as 157 Newcastle Road. Separate from The Collection at Palatka.",
    locationLabel: "157 Newcastle Road, Palatka",
  },
  {
    slug: "east-river-road",
    latestSummary:
      "Community reports describe a possible D.R. Horton plan near Putnam County Boulevard and East River Road in East Palatka. No published PUD ordinance or SJRWMD file number has been matched here. The rumored ~189-home figure is not treated as a confirmed lot count on this site. Keep separate from PUD26-000006 (B & R / Horton, up to 160 homes — Planning Commission recommendation Nov 4, 2026). Not selling.",
    unitsNote:
      "Reported concept only. Lot counts stay blank until a county case and layout appear in the public file.",
    status: "concept",
    confidence: "watch",
    lotsCurrent: null,
    lotsRezoning: null,
    builder: "D.R. Horton (reported)",
  },
  {
    slug: "beverlys-crossing",
    latestSummary:
      "Beverly's Crossing shows up as custom new construction on Peniel Church Road in Palatka. Florida Sunbiz lists Beverly's Crossing Homeowner's Association, Inc. as active (document N25000010683, formed August 15, 2025). Multiple MLS-style listings advertise build packages from about $385,000 on well/septic lots — prices and plans change; verify on the live listing. This is a different product from Century Complete's Collection and Nobles Crossing.",
    unitsNote:
      "Custom new-construction lots on Peniel Church Road listed as Beverly's Crossing. Listings describe build packages advertised from about $385,000 — verify live on any listing and with the seller. Not Century Complete Collection/Nobles.",
  },
  {
    slug: "b-and-r-east-palatka-pud",
    latestSummary:
      "A second East Palatka Horton-linked PUD is now in the county file as PUD26-000006 (also styled PUD 26-00006 in some write-ups). On November 4, 2026 the Putnam County Planning Commission recommended approval for B and R Properties / D.R. Horton to create a single-family subdivision of up to 160 homes on about 55.5 acres, converting land previously planned as a manufactured-home park. Reported conditions include 5,000 sq ft / 50-foot minimum lots, a 160-unit cap, and turn lanes installed with initial Phase 1 infrastructure. The Board of County Commissioners makes the final decision — this site has not independently confirmed a BOCC ordinance number yet (round-three Dec 5, 2026 check; next regular BOCC listed Dec 22). This is separate from Alford Farms (PUD24-000004) and from the unconfirmed East River Road watch item. Not selling.",
    unitsNote:
      "Planning Commission materials and meeting summaries describe a single-family subdivision of up to 160 homes on about 55.5 acres, converting a proposed manufactured-home park plan. Conditions reported with the recommendation include 5,000 sq ft minimum lots, 50-foot minimum width, a 160-unit cap, and turn lanes with Phase 1 infrastructure. BOCC final action was not independently confirmed in the Dec 5, 2026 round-three pass (next regular BOCC listed Dec 22).",
    status: "rezoning",
    countyCase: "PUD26-000006",
    confidence: "reported",
  },
];

/** Fast lookup so automation digests cannot overwrite curated project cards. */
export const VOICE_CARD_BY_SLUG = new Map(
  VOICE_CARD_SUMMARIES.map((row) => [row.slug, row.latestSummary] as const),
);

export const GILBERT_ROAD_LATEST_SUMMARY = VOICE_CARD_BY_SLUG.get("gilbert-road-tract")!;

export const ALFORD_FARMS_LATEST_SUMMARY = VOICE_CARD_BY_SLUG.get("alford-farms")!;
