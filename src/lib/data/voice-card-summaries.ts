/** Inviteful card summaries pinned so automation digests cannot re-bot them. */
import { CITY_PROJECTS } from "./city-projects";
import { COLLECTION_SUMMARY, COLLECTION_UNITS_NOTE } from "./collection-homes";
import {
  BEVERLYS_SUMMARY,
  BEVERLYS_UNITS_NOTE,
  FAIRWAY_SUMMARY,
  FAIRWAY_UNITS_NOTE,
} from "./small-subdivisions";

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
  ordinance?: string | null;
  sjrwmdFile?: string | null;
  confidence?: string;
  /** Only for rows that are not in SEED_PROJECTS, which carry their own date. */
  checkedAt?: string;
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
    latestSummary: COLLECTION_SUMMARY,
    unitsNote: COLLECTION_UNITS_NOTE,
    locationLabel: "2706 Cecille Ave / Carr Street area, Palatka",
    status: "selling",
  },
  {
    slug: "gilbert-road-tract",
    latestSummary:
      "Gilbert Road is not a residential sales community. At the Dec 8, 2026 Putnam BOCC meeting, commissioners transmitted large-scale plan amendment CPA26-000004 (draft Ordinance 2026-023) to the state and moved companion rezoning REZ26-000013 (draft Ordinance 2026-024) to a later hearing for about 220.97 acres at 135 Gilbert Road — Agriculture to Public Facilities / AG to Public use, Heavy (P-2) to expand the county wastewater plant beyond 500,000 gpd. That is a Type 4 community facility, not homes for sale. The treatment-plant project was not approved at that stage. A separate, privately marketed tract of about 1,300 acres on Gilbert Road drew talk of a data center. On September 8, 2026 the county adopted Ordinance 2026-014, a temporary moratorium on medium- and large-scale data centers.",
    unitsNote:
      "The 220.97 acres are four county-owned parcels in the wastewater plant request, not the privately marketed tract. The Palatka Daily News reported in April 2026 that no data-center application had been filed, and in September that the moratorium covers data centers of 5 megawatts and up until at least August 30, 2027.",
    checkedAt: "2026-12-26T13:39:00.000Z",
    status: "concept",
    confidence: "watch",
    countyCase: "CPA26-000004 / REZ26-000013",
    locationLabel: "135 Gilbert Road area, East Palatka",
    acres: 220.97,
  },
  {
    slug: "nobles-crossing",
    latestSummary:
      "Nobles Crossing (Century Complete) — builder page rechecked Dec 27, 2026 still shows “Sold Out / New Releases Coming Soon” while advertising three single-story plans from about $304,990–$338,990 and a directions address at 157 Newcastle Road. Treat current move-in inventory as unconfirmed on the primary builder page; verify there before planning a closing. SJRWMD first permitted the 38.6-acre subdivision for 26 lots in 2006. A Nov 21, 2025 change (permit 97645-3) released Lots 2 and 3 from a conservation easement so they can be built on, and split the old recreation area into Lots 26 and 27. Separate from The Collection at Palatka.",
    unitsNote:
      "Century Complete still publishes three single-story plans (about 1,684–2,023 sq ft) from about $304,990. A December 27, 2026 builder-page recheck still showed “Sold Out / New Releases Coming Soon,” so treat move-in inventory as unconfirmed on that primary source. Directions address listed as 157 Newcastle Road. Separate from The Collection at Palatka.",
    locationLabel: "157 Newcastle Road, Palatka",
    acres: 38.62,
    developer: "Century Complete (builder); Nobles Crossing, LLC (SJRWMD permit holder)",
    sjrwmdFile: "97645-3",
  },
  {
    slug: "east-river-road",
    latestSummary:
      "Two rezoning requests are pending along East River Road in East Palatka, and neither is selling homes. PUD26-000006 (BNR / D.R. Horton) covers about 55.5 acres. The Planning Commission recommended a 160-unit cap, Horton asked for up to 165, and on December 8, 2026 commissioners continued the hearing to January 22, 2027. The county calendar still lists no January 22 meeting as of December 27, so confirm the date with the county. PUD26-000003 (Fullwood Wright) covers about 175 acres along East River Road and Fulwood Road, in the old River Bend Estates area. On December 9 the Planning Commission unanimously recommended denial; county commissioners make the final decision. Each request has its own page on this site.",
    unitsNote:
      "This page is an index for the corridor. Unit counts are on the PUD26-000006 and PUD26-000003 pages, and none has been adopted by the county.",
    checkedAt: "2026-12-27T13:20:00.000Z",
    status: "concept",
    confidence: "watch",
    lotsCurrent: null,
    lotsRezoning: null,
    builder: null,
    locationLabel: "East River Road corridor, East Palatka",
  },
  {
    slug: "beverlys-crossing",
    latestSummary: BEVERLYS_SUMMARY,
    unitsNote: BEVERLYS_UNITS_NOTE,
    acres: 12.9,
    lotsCurrent: 16,
  },
  {
    slug: "fairway-estates",
    latestSummary: FAIRWAY_SUMMARY,
    unitsNote: FAIRWAY_UNITS_NOTE,
    locationLabel: "Moseley Avenue and Edgemoor Street, Palatka",
    acres: 2.17,
    lotsCurrent: 6,
  },
  {
    slug: "b-and-r-east-palatka-pud",
    latestSummary:
      "PUD26-000006 (BNR Palatka LLC; agent Crain T. Rogers / D.R. Horton, Inc.) — about 55.5 acres at Putnam County Blvd / East River Road / W. Louis Broer Rd — went to Putnam BOCC on Dec 8, 2026 as Meeting 1 of 2 under draft Ordinance 2026-022. Commissioners continued the hearing to Jan 22, 2027. The county calendar lists no Jan 22 meeting, only regular meetings on Jan 12 and Jan 26, so confirm the date with the county. Horton asked for up to 165 homes and 4,500 sq ft lots; Planning Commission (Nov 4, 2026) recommended a 160-unit / 5,000 sq ft / 50-foot-lot cap with Phase 1 turn lanes. No ordinance adopted, no recorded plat, not selling. SJRWMD issued permit 232741-1 (East River Estates) to BNR Palatka on Jan 15, 2026 for an earlier plan of 160 residential rental lots on 40.5 acres; the District file shows no later permit for the current single-family request. Separate from Alford Farms and from Fullwood Wright PUD26-000003.",
    unitsNote:
      "Planning Commission recommended a 160-unit maximum (Nov 4, 2026) — that is the figure shown in the lot fields. At the Dec 8 BOCC hearing Horton asked for up to 165 homes / 4,500 sq ft lots; earlier staff materials also discuss an applicant desire for up to 189. Do not treat 165 or 189 as adopted entitlements.",
    status: "rezoning",
    countyCase: "PUD26-000006",
    sjrwmdFile: "232741-1",
    confidence: "confirmed",
    locationLabel: "Putnam County Blvd / East River Road / W. Louis Broer Rd, East Palatka",
    acres: 55.5,
    lotsCurrent: 160,
    lotsRezoning: null,
    builder: "D.R. Horton, Inc. (agent)",
    developer: "BNR Palatka LLC",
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
  },
  {
    slug: "davis-park",
    latestSummary:
      "Davis Park is an older recorded subdivision on Davis Lake Road in Palatka that now has a permit for new homes. SJRWMD issued environmental resource permit 207005-2 on November 2, 2026 to M.D. Smith and Sons Construction Inc. for a 13.39-acre project: 55 single-family lots, roads and three stormwater ponds, entered from Lake Shore Drive. Putnam County vested this part of the old plat in August 2023 (Resolution 2023-096), allowing up to 59 lots on about 10.29 acres. The applicant agreed to build only site-built homes, and the developer must put in paved roads, drainage, and community water and sewer. The District received objection and concern letters during its review. No prices, builder sales page or listed homes turned up in this check, so it is not shown as selling.",
    unitsNote:
      "The lot count is the 55 single-family lots in the November 2026 SJRWMD staff report. The county’s 2023 vesting resolution allows up to 59 lots in the same part of the plat. The permit covers stormwater; it is not a building permit or a sales opening.",
    status: "plat_recorded",
    sjrwmdFile: "207005-2",
    confidence: "confirmed",
  },
  {
    slug: "american-gardens",
    latestSummary:
      "American Gardens is an existing East Palatka neighborhood of large lots, not a new subdivision. County parcel records checked December 27, 2026 show 194 parcels across its three units, about 534 acres in all, with a median size of 2.35 acres. The county classes 91 of them as mobile homes, 36 as single-family homes and 37 as vacant. The rest include farm, church and business property. This is not one builder’s community, so expect resale homes, vacant land and one-off builds.",
    unitsNote:
      "194 is the number of county parcels, not homes for sale. It replaces 211, a figure we could not trace to a source. Unit 3 is a recorded plat (Map Book 5, Page 106). County legal descriptions call Units 1 and 2 unrecorded, so check access and lot lines on the exact parcel.",
    checkedAt: "2026-12-27T13:20:00.000Z",
    status: "built_out",
    lotsCurrent: 194,
  },
  {
    slug: "interlachen-lakes",
    latestSummary:
      "Interlachen Lakes Estates is a very large older plat around Interlachen in western Putnam County, not a new community. County parcel records checked December 27, 2026 show 17,990 parcels in it. The county classes 13,818 as vacant, 2,887 as mobile homes and 450 as single-family homes. Most lots are small, with a median of 0.23 acre. A lot on the plat is not automatically ready to build on, so check the exact parcel with the county before you buy.",
    unitsNote:
      "These are county parcel counts, not lots for sale. This page used to call the area built-out. The records do not support that, because about three in four parcels are classed as vacant.",
    checkedAt: "2026-12-27T13:20:00.000Z",
    status: "plat_recorded",
  },
  {
    slug: "palatka-riverfront-infill",
    latestSummary:
      "No large housing project turned up for downtown Palatka or the riverfront in the City records checked December 27, 2026. A downtown plan approved this year is mostly hotel rooms, restaurants and event space. On June 11 the City Commission adopted Ordinance 2026-28, a planned development for eight parcels (about 1.37 acres) on St. Johns Avenue and Reid Street, including the James Hotel. The staff report said homes were possible later but none were proposed. On November 5 the Historic Preservation Board approved the design of a new single-family home with a guest apartment at 506 Kirby Street. A proposed Downtown/Newtown historic district, which would add design review there, was on the Planning Board’s December 1 agenda. No result is posted.",
    unitsNote:
      "This page covers many small sites, so it has no lot count. The downtown plan gives the 200 block of St. Johns Avenue four years to finish and the remaining parcels ten, counted from when the agreement is recorded.",
    checkedAt: "2026-12-27T13:20:00.000Z",
    status: "concept",
    confidence: "watch",
  },
  {
    slug: "cypress-landing",
    latestSummary:
      "Cypress Landing is a proposed townhome neighborhood southwest of St. Johns Avenue and Zeagler Drive in Palatka, and nothing is for sale. The City Commission approved townhome zoning for the site on March 27, 2025, based on a plan for 68 townhomes on 4.23 acres. The later stormwater application to SJRWMD (239494-2) describes 64 townhome lots. That application is still under review. On August 31, 2026 the District said the applicant’s response was only partial and asked for the fee, signatures, homeowners-association documents and proof the site plan had been submitted for local review. No permit has been issued. The City’s October 2026 project list shows 68 units in plat approval review.",
    unitsNote:
      "64 townhome lots is the figure in the April 2026 SJRWMD application, and the August drainage report says approximately 64 units. The City approved the zoning on a 68-townhome plan and still lists 68, so the final count is not settled.",
    status: "permitting",
    lotsRezoning: 68,
    ordinance: "City of Palatka 2025-1 and 2025-2",
    sjrwmdFile: "239494-2",
    confidence: "confirmed",
  },
  ...CITY_PROJECTS.map((p) => ({
    slug: p.slug,
    latestSummary: p.latestSummary,
    unitsNote: p.unitsNote,
    status: p.status,
    confidence: p.confidence,
  })),
];

/** Fast lookup so automation digests cannot overwrite curated project cards. */
export const VOICE_CARD_BY_SLUG = new Map(
  VOICE_CARD_SUMMARIES.map((row) => [row.slug, row.latestSummary] as const),
);

export const GILBERT_ROAD_LATEST_SUMMARY = VOICE_CARD_BY_SLUG.get("gilbert-road-tract")!;

export const ALFORD_FARMS_LATEST_SUMMARY = VOICE_CARD_BY_SLUG.get("alford-farms")!;
