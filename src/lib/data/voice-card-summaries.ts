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
      "Alford Farms is not selling. SJRWMD issued ERP IND-107-224892-1 on November 25, 2025 (that closed the February 2025 RAI). On September 15, 2026 the District approved transfer permit 224892-3 to CRE_JDG Alford Farms Owners, LLC. On September 23, 2026 it issued amenity-center permit 224892-2 (2.25 acres; Dog Branch). No plat is recorded and no model home is open — rechecked Dec 15, 2026; no newer District decision found. County PUD24-000004 / Ordinance 2024-017 (Aug 13, 2024) entitled roughly 165 acres on SR 207 / Alford Road (up to 700 homes at rezoning; later 559-lot engineering Sept 2025; ~60,000 sq ft commercial). ERP stormwater scope is 167.51 acres. D.R. Horton, Inc. is named as an agent in county filings. Flood-map note: FIRM 12107C0212C.",
    unitsNote:
      "Rezoning materials described up to 700 single-family homes. September 2025 engineering documents describe a 559-lot layout. The lower number is typical as plans move from entitlement to construction documents — it is not a cancellation. District ERP acreage is 167.51.",
    status: "permitting",
    sjrwmdFile: "IND-107-224892-1 / 224892-3",
    confidence: "confirmed",
  },
  {
    slug: "collection-at-palatka",
    latestSummary:
      "The Collection at Palatka by Century Complete is listed as selling. The builder page (rechecked Dec 20, 2026) shows a directions address at 2706 Cecille Ave, and the community header now reads “Starting from $266,990,” compared with about $214,990 on the Dec 16–19 checks. One-story plan asks are unchanged at about $214,990–$239,990 (Lanier II from $214,990, Briscoe from $229,990, Abernathy from $239,990). Two quick move-in homes are listed on Mango Dr: 256 Mango (Lot 0017) at $266,990 and 264 Mango (Lot 0018) at $270,990 (both Cabot, est. Feb. move-in). Move-in-ready 1408 Carr St (Briscoe) remains Pending / Already Taken. Prices and lots change on the builder site. Alford Farms on SR 207 remains a Putnam PUD file with an issued SJRWMD ERP and no recorded plat.",
    unitsNote:
      "Century Complete lists three one-story floor plans (about 1,114–1,290 sq ft) from about $214,990 (Lanier II). As of a December 20, 2026 builder-page recheck, the community header showed “Starting from $266,990,” and available quick move-in inventory included 256 Mango Dr at $266,990 and 264 Mango Dr at $270,990 (Cabot). Move-in-ready 1408 Carr St (Briscoe) was still Already Taken / Pending. Directions address: 2706 Cecille Ave. Verify live — prices and lots change.",
    locationLabel: "2706 Cecille Ave / Carr Street area, Palatka",
    lat: 29.6534,
    lng: -81.6459,
    status: "selling",
  },
  {
    slug: "gilbert-road-tract",
    latestSummary:
      "Gilbert Road is not a residential sales community. At the Dec 8, 2026 Putnam BOCC meeting, commissioners transmitted large-scale plan amendment CPA26-000004 (draft Ordinance 2026-023) to the state and moved companion rezoning REZ26-000013 (draft Ordinance 2026-024) to a later hearing for about 220.97 acres at 135 Gilbert Road — Agriculture to Public Facilities / AG to Public use, Heavy (P-2) to expand the county wastewater plant beyond 500,000 gpd. That is a Type 4 community facility, not homes for sale. The treatment-plant project was not approved at that stage.",
    status: "concept",
    confidence: "watch",
    countyCase: "CPA26-000004 / REZ26-000013",
    locationLabel: "135 Gilbert Road area, East Palatka",
    acres: 220.97,
  },
  {
    slug: "nobles-crossing",
    latestSummary:
      "Nobles Crossing (Century Complete) — builder page rechecked Dec 22, 2026 still shows “Sold Out / New Releases Coming Soon” while advertising three single-story plans from about $304,990–$338,990 and a directions address at 157 Newcastle Road. Treat current move-in inventory as unconfirmed on the primary builder page; verify there before planning a closing. Separate from The Collection at Palatka.",
    unitsNote:
      "Century Complete still publishes three single-story plans (about 1,684–2,023 sq ft) from about $304,990. A December 22, 2026 builder-page recheck still showed “Sold Out / New Releases Coming Soon,” so treat move-in inventory as unconfirmed on that primary source. Directions address listed as 157 Newcastle Road. Separate from The Collection at Palatka.",
    locationLabel: "157 Newcastle Road, Palatka",
  },
  {
    slug: "east-river-road",
    latestSummary:
      "East River Road is no longer an orphan rumor file. PUD26-000006 (BNR / Horton) was continued by BOCC on Dec 8, 2026 to Jan 22, 2027 — Planning Commission still recommends a 160-unit cap; Horton asked for up to 165. Separately, Dec 9 Planning Commission unanimously recommended denial of PUD26-000003 (Fullwood Wright) on about 175 acres along East River Road / Fulwood Road (old River Bend Estates area); BOCC decides later. Use the dedicated project pages for case IDs; keep lot fields blank here.",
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
      "PUD26-000006 (BNR Palatka LLC; agent Crain T. Rogers / D.R. Horton, Inc.) — about 55.5 acres at Putnam County Blvd / East River Road / W. Louis Broer Rd — went to Putnam BOCC on Dec 8, 2026 as Meeting 1 of 2 under draft Ordinance 2026-022. Commissioners continued the hearing to Jan 22, 2027 at 9 a.m. Horton asked for up to 165 homes and 4,500 sq ft lots; Planning Commission (Nov 4, 2026) recommended a 160-unit / 5,000 sq ft / 50-foot-lot cap with Phase 1 turn lanes. No ordinance adopted, no recorded plat, not selling. Separate from Alford Farms and from Fullwood Wright PUD26-000003.",
    unitsNote:
      "Planning Commission recommended a 160-unit maximum (Nov 4, 2026) — that is the figure shown in the lot fields. At the Dec 8 BOCC hearing Horton asked for up to 165 homes / 4,500 sq ft lots; earlier staff materials also discuss an applicant desire for up to 189. Do not treat 165 or 189 as adopted entitlements.",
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
      "PUD26-000003 (Fullwood Wright Properties, LLC; agent Douglas Law Firm) — about 175 acres along East River Road / Fulwood Road in East Palatka (old River Bend Estates area) — went to Putnam Planning Commission on Dec 9, 2026. The commission unanimously recommended denial. Staff draft maxima around 512–540 units were filing figures only. Related CPA26-000006 / CPA26-000007 were deferred to Jan 13. BOCC makes the final call. Not selling. Separate from PUD26-000006 (BNR / Horton).",
    unitsNote:
      "Dec 9, 2026 Planning Commission recommended denial. Staff materials had discussed up to 540 units over ~175 acres (phasing nearer 512). Lot fields stay blank until a final BOCC ordinance confirms a number — draft maxima are not entitlements.",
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
