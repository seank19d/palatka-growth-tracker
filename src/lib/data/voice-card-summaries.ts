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
      "Alford Farms is not a sales opening. Putnam County approved an Agriculture-to-PUD rezoning on August 13, 2024 (Ordinance 2024-017, case PUD24-000004) for roughly 165 acres along SR 207 and Alford Road in East Palatka. Rezoning materials described up to 700 single-family homes plus about 60,000 square feet of commercial space, an amenity center, and a park. Later engineering (September 2025) shows a 559-lot layout. D.R. Horton, Inc. is named as an agent in the county file. St. Johns River Water Management District issued environmental resource permit IND-107-224892-1 on November 25, 2025 (applicant DR Horton Inc–Jacksonville; owner Charles E. Alford Jr.), authorizing a stormwater system for a 167.51-acre project — that closed the February 2025 RAI on this file. A recorded ERP notice followed in January 2026. On September 23, 2026 the District issued related permit 224892-2 for a 2.25-acre Alford Farms Amenity Center surface-water system (applicant CRE-JDG Alford Farms Owner, LLC; receiving water Dog Branch). No subdivision plat is recorded yet and no model home is open. Putnam County has noticed a proposed flood map revision for FIRM panel 12107C0212C near SR 207 / Cabbage Patch Road — confirm with the Building Division.",
    unitsNote:
      "Rezoning materials described up to 700 single-family homes. September 2025 engineering documents describe a 559-lot layout. The lower number is typical as plans move from entitlement to construction documents — it is not a cancellation.",
    status: "permitting",
    sjrwmdFile: "IND-107-224892-1",
    confidence: "confirmed",
  },
  {
    slug: "collection-at-palatka",
    latestSummary:
      "Need keys this year: The Collection at Palatka by Century Complete is listed as selling. The builder page (checked December 2026) shows a sales address at 2706 Cecille Ave and move-in-ready inventory that has included Carr Street addresses, with advertised starting prices from about $198,888–$239,990 across three one-story plans. Small in-town product. Prices and lots change on the builder site. Alford Farms on SR 207 remains a Putnam PUD file with an issued SJRWMD ERP and no recorded plat.",
    unitsNote:
      "Century Complete lists three one-story floor plans (about 1,114–1,290 sq ft). As of a December 2026 builder-page check, plan asks started around $214,990–$239,990, with at least one move-in-ready home advertised from about $198,888. Inventory addresses have included Carr Street; the builder sales address is listed as 2706 Cecille Ave. Verify live — prices change.",
    locationLabel: "2706 Cecille Ave / Carr Street area, Palatka",
    lat: 29.6534,
    lng: -81.6459,
    status: "selling",
  },
  {
    slug: "gilbert-road-tract",
    latestSummary:
      "News mentions of a Gilbert Road tract show up beside data-center ordinance coverage. Not a confirmed residential PUD on this site until a county case number lands. Watch list only.",
  },
  {
    slug: "nobles-crossing",
    latestSummary:
      "Nobles Crossing is a Century Complete community on Newcastle Road in Palatka, still listed as selling as of a December 2026 builder-page check. Plans start from about $304,990 (Cabot / Augusta / Reynolds). Inventory has shown Newcastle Road and Fenham Court addresses — some ready, some still building. This is a different product from The Collection at Palatka (Century Complete’s lower advertised band, sales address 2706 Cecille Ave).",
    unitsNote:
      "Century Complete lists Nobles Crossing as an active Palatka community on Newcastle Road with single-story plans (about 1,684–2,023 sq ft). As of a December 2026 check, plan asks started from about $304,990; third-party listing mirrors showed several move-in-ready homes roughly $302,000–$330,000. Verify on the builder page. Separate from The Collection at Palatka.",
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
      "A second East Palatka Horton-linked PUD is now in the county file as PUD26-000006 (also styled PUD 26-00006 in some write-ups). On November 4, 2026 the Putnam County Planning Commission recommended approval for B and R Properties / D.R. Horton to create a single-family subdivision of up to 160 homes on about 55.5 acres, converting land previously planned as a manufactured-home park. Reported conditions include 5,000 sq ft / 50-foot minimum lots, a 160-unit cap, and turn lanes installed with initial Phase 1 infrastructure. The Board of County Commissioners makes the final decision — this site has not independently confirmed a BOCC ordinance number yet. This is separate from Alford Farms (PUD24-000004) and from the unconfirmed East River Road watch item. Not selling.",
    unitsNote:
      "Planning Commission materials and meeting summaries describe a single-family subdivision of up to 160 homes on about 55.5 acres, converting a proposed manufactured-home park plan. Conditions reported with the recommendation include 5,000 sq ft minimum lots, 50-foot minimum width, a 160-unit cap, and turn lanes with Phase 1 infrastructure. BOCC final action was not independently confirmed in this December 2026 pass.",
    status: "rezoning",
    countyCase: "PUD26-000006",
    confidence: "reported",
  },
];

export const GILBERT_ROAD_LATEST_SUMMARY =
  VOICE_CARD_SUMMARIES.find((r) => r.slug === "gilbert-road-tract")!.latestSummary;
