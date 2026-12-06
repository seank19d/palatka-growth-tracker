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
      "Alford Farms is not selling. SJRWMD issued ERP IND-107-224892-1 on November 25, 2025 (that closed the February 2025 RAI). On September 15, 2026 the District approved transfer permit 224892-3 to CRE_JDG Alford Farms Owners, LLC. On September 23, 2026 it issued amenity-center permit 224892-2 (2.25 acres; Dog Branch). No plat is recorded and no model home is open — rechecked night Dec 6, 2026 (round twelve); no newer District decision found. County PUD24-000004 / Ordinance 2024-017 (Aug 13, 2024) entitled roughly 165 acres on SR 207 / Alford Road (up to 700 homes at rezoning; later 559-lot engineering Sept 2025; ~60,000 sq ft commercial). ERP stormwater scope is 167.51 acres. D.R. Horton, Inc. is named as an agent in county filings. Flood-map note: FIRM 12107C0212C.",
    unitsNote:
      "Rezoning materials described up to 700 single-family homes. September 2025 engineering documents describe a 559-lot layout. The lower number is typical as plans move from entitlement to construction documents — it is not a cancellation. District ERP acreage is 167.51.",
    status: "permitting",
    sjrwmdFile: "IND-107-224892-1 / 224892-3",
    confidence: "confirmed",
  },
  {
    slug: "collection-at-palatka",
    latestSummary:
      "The Collection at Palatka by Century Complete is listed as selling. The builder page (rechecked night Dec 6, 2026) shows a directions address at 2706 Cecille Ave and move-in-ready inventory including 1408 Carr St, with advertised starting prices from $198,888–$239,990 across three one-story plans. Small in-town product. Prices and lots change on the builder site. Alford Farms on SR 207 remains a Putnam PUD file with an issued SJRWMD ERP and no recorded plat.",
    unitsNote:
      "Century Complete lists three one-story floor plans (about 1,114–1,290 sq ft). As of a December 6, 2026 builder-page recheck, plan asks started around $214,990–$239,990, with at least one move-in-ready home (1408 Carr St) advertised from $198,888. The builder directions address is listed as 2706 Cecille Ave. Verify live — prices change.",
    locationLabel: "2706 Cecille Ave / Carr Street area, Palatka",
    lat: 29.6534,
    lng: -81.6459,
    status: "selling",
  },
  {
    slug: "gilbert-road-tract",
    latestSummary:
      "Gilbert Road is not a residential sales community. The Dec 8, 2026 Putnam BOCC agenda (Meeting 1 of 2) carries CPA26-000004 (draft Ordinance 2026-023) and REZ26-000013 (draft Ordinance 2026-024) for about 220.97 acres at 135 Gilbert Road and adjoining parcels in East Palatka — a future-land-use change from Agriculture to Public Facilities and a rezone from AG to Public use, Heavy (P-2) to expand the county wastewater treatment plant beyond 500,000 gpd. That is a Type 4 community facility, not homes for sale. Earlier Oct 28, 2026 informational copy about records requests is superseded by these agenda materials.",
    status: "concept",
    confidence: "watch",
    countyCase: "CPA26-000004 / REZ26-000013",
    locationLabel: "135 Gilbert Road area, East Palatka",
    acres: 220.97,
  },
  {
    slug: "nobles-crossing",
    latestSummary:
      "Nobles Crossing (Century Complete) — builder page rechecked night Dec 6, 2026 still shows “Sold Out / New Releases Coming Soon” while advertising three single-story plans from about $304,990–$338,990 and a directions address at 157 Newcastle Road. Treat current move-in inventory as unconfirmed on the primary builder page; verify there before planning a closing. Separate from The Collection at Palatka.",
    unitsNote:
      "Century Complete still publishes three single-story plans (about 1,684–2,023 sq ft) from about $304,990. A night Dec 6, 2026 builder-page recheck still showed “Sold Out / New Releases Coming Soon,” so treat move-in inventory as unconfirmed on that primary source. Directions address listed as 157 Newcastle Road. Separate from The Collection at Palatka.",
    locationLabel: "157 Newcastle Road, Palatka",
  },
  {
    slug: "east-river-road",
    latestSummary:
      "East River Road is no longer an orphan rumor file. The Horton / Putnam County Blvd corridor matches published PUD26-000006 (BNR Palatka LLC / D.R. Horton agent) — Dec 8, 2026 BOCC Meeting 1 of 2; Planning Commission recommended a 160-unit cap even though staff materials discuss an applicant desire for up to 189 site-built homes. Separately, Dec 9 Planning Commission agenda PUD26-000003 (Fullwood Wright Properties, LLC) seeks a new single-family PUD on about 175 acres along East River Road / Fulwood Road (old River Bend Estates area) with staff-noted maxima around 512–540 units in the draft agreement — not an approved ordinance and not selling. Use the dedicated project pages for case IDs; keep lot fields blank here.",
    unitsNote:
      "Watch index only. Confirmed East River Road filings live on PUD26-000006 and PUD26-000003 pages — do not treat rumored unit counts as entitlements here.",
    status: "concept",
    confidence: "watch",
    lotsCurrent: null,
    lotsRezoning: null,
    builder: null,
    locationLabel: "East River Road corridor, East Palatka",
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
      "PUD26-000006 (BNR Palatka LLC; agent Crain T. Rogers / D.R. Horton, Inc.) is on the Dec 8, 2026 Putnam BOCC agenda as Meeting 1 of 2 under draft Ordinance 2026-022 — not a final adoption. About 55.5 acres at the northwest corner of Putnam County Boulevard and W. Louis Broer Road, bordered by East River Road (parcel 05-10-27-0000-0070-0000). Staff report: prior settlement PUD23-000001 allowed 160 leased manufactured homes; applicant now seeks fee-simple site-built homes, with staff text discussing up to 189 units. Planning Commission (Nov 4, 2026) unanimously recommended approval subject to an amended development agreement capping units at 160, with 5,000 sq ft / 50-foot lots, Phase 1 turn lanes, and Phase 1 at least 80 homes. No recorded plat and not selling. Separate from Alford Farms and from Dec 9’s PUD26-000003 Fullwood Wright filing. Night Dec 6, 2026 recheck: agenda still file viewer ID 6401; meeting not yet held.",
    unitsNote:
      "Planning Commission recommended a 160-unit maximum (Nov 4, 2026) — that is the figure shown in the lot fields. Dec 8 BOCC staff materials also discuss an applicant desire for up to 189 site-built homes (concept sheets show 188/189). Do not treat 189 as an adopted entitlement or “lots at rezoning.”",
    status: "rezoning",
    countyCase: "PUD26-000006",
    confidence: "confirmed",
    locationLabel: "Putnam County Blvd / East River Road / W. Louis Broer Rd, East Palatka",
    acres: 55.5,
    lotsCurrent: 160,
    lotsRezoning: null,
    builder: "D.R. Horton, Inc. (agent)",
    developer: "BNR Palatka LLC",
    lat: 29.6755,
    lng: -81.582,
  },
  {
    slug: "fulwood-wright-east-river",
    latestSummary:
      "PUD26-000003 (Fullwood Wright Properties, LLC; agent Douglas Law Firm) appears on the Dec 9, 2026 Putnam Planning Commission agenda: rezone about 175 acres from PUD to PUD for a new single-family subdivision along East River Road / Fulwood Road in East Palatka (old River Bend Estates / REZ08-000006 area; Urban Reserve FLU). Staff analysis cites a draft development-agreement maximum of 540 units (4.0/acre) and a phasing schedule nearer 512 units — those are filing figures, not a BOCC ordinance or recorded plat. Not selling. Separate from PUD26-000006 (BNR / Horton) closer to Putnam County Blvd. Night Dec 6, 2026 recheck: agenda still file viewer ID 6399; hearing not yet held.",
    unitsNote:
      "Dec 9, 2026 Planning Commission staff report discusses up to 540 units over ~175 acres in the draft agreement, with phasing nearer 512. Underlying River Bend Estates policy language references a larger historic area cap. Lot fields stay blank until a final ordinance confirms a number — draft maxima are not entitlements.",
    status: "rezoning",
    countyCase: "PUD26-000003",
    confidence: "reported",
    locationLabel: "East River Road / Fulwood Road, East Palatka",
    acres: 175,
    lotsCurrent: null,
    lotsRezoning: null,
    builder: null,
    developer: "Fullwood Wright Properties, LLC",
    lat: 29.682,
    lng: -81.595,
  },
];

/** Fast lookup so automation digests cannot overwrite curated project cards. */
export const VOICE_CARD_BY_SLUG = new Map(
  VOICE_CARD_SUMMARIES.map((row) => [row.slug, row.latestSummary] as const),
);

export const GILBERT_ROAD_LATEST_SUMMARY = VOICE_CARD_BY_SLUG.get("gilbert-road-tract")!;

export const ALFORD_FARMS_LATEST_SUMMARY = VOICE_CARD_BY_SLUG.get("alford-farms")!;
