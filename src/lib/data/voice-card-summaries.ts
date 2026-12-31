/** Inviteful card summaries pinned so automation digests cannot re-bot them. */
import { CITY_PROJECTS } from "./city-projects";
import { STELLA_OAKS } from "./stella-oaks";
import { CALENDAR_CHECKED } from "./county-calendar";
import { COLLECTION_SUMMARY, COLLECTION_UNITS_NOTE } from "./collection-homes";
import { NOBLES_SUMMARY, NOBLES_UNITS_NOTE } from "./nobles-crossing";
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
      "Alford Farms is not selling homes. Putnam County approved the zoning in August 2024 (Ordinance 2024-017, case PUD24-000004) for about 165 acres on SR 207 at Alford Road, with up to 700 homes. Plans from September 2025 show 559 lots. The St. Johns River Water Management District approved the main stormwater permit on November 25, 2025. In September 2026 it moved that permit to CRE_JDG Alford Farms Owners, LLC and approved a separate permit for the amenity center. No lot map (plat) was recorded and no model home was open when we checked on December 15, 2026. County filings name D.R. Horton, Inc. as an agent. The county has also posted notice of a flood map change for the area (map panel 12107C0212C).",
    unitsNote:
      "The 2024 zoning allows up to 700 single-family homes. September 2025 engineering plans show 559 lots. Fewer lots is common once wetlands, ponds and roads are drawn in, and it does not mean the project was canceled.",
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
      "Gilbert Road is not a residential sales community. At the Dec 8, 2026 Putnam BOCC meeting, commissioners transmitted large-scale plan amendment CPA26-000004 (draft Ordinance 2026-023) to the state and moved companion rezoning REZ26-000013 (draft Ordinance 2026-024) to a later hearing for about 220.97 acres at 135 Gilbert Road — Agriculture to Public Facilities / AG to Public use, Heavy (P-2) to expand the county wastewater plant beyond 500,000 gpd. That is a Type 4 community facility, not homes for sale. The treatment-plant project was not approved at that stage. The public hearing on the rezoning is Tuesday, January 12, 2027 at 9 a.m. A separate, privately marketed tract of about 1,300 acres on Gilbert Road drew talk of a data center. On September 8, 2026 the county adopted Ordinance 2026-014, a temporary moratorium on medium- and large-scale data centers.",
    unitsNote:
      "The 220.97 acres are four county-owned parcels in the wastewater plant request, not the privately marketed tract. The Palatka Daily News reported in April 2026 that no data-center application had been filed, and in September that the moratorium covers data centers of 5 megawatts and up until at least August 30, 2027.",
    checkedAt: "2026-12-31T13:41:00.000Z",
    status: "concept",
    confidence: "watch",
    countyCase: "CPA26-000004 / REZ26-000013",
    locationLabel: "135 Gilbert Road area, East Palatka",
    acres: 220.97,
  },
  {
    slug: "nobles-crossing",
    latestSummary: NOBLES_SUMMARY,
    unitsNote: NOBLES_UNITS_NOTE,
    locationLabel: "157 Newcastle Road, Palatka",
    acres: 38.62,
    developer: "Century Complete (builder); Nobles Crossing, LLC (SJRWMD permit holder)",
    sjrwmdFile: "97645-3",
  },
  {
    slug: "east-river-road",
    latestSummary:
      `Two rezoning requests are pending along East River Road in East Palatka, and neither is selling homes. PUD26-000006 (BNR / D.R. Horton) covers about 55.5 acres. The Planning Commission recommended a 160-unit cap, Horton asked for up to 165, and on December 8, 2026 commissioners continued the hearing to January 22, 2027. The county calendar still lists no January 22 meeting as of ${CALENDAR_CHECKED}, so confirm the date with the county. PUD26-000003 (Fullwood Wright) covers about 175 acres along East River Road and Fulwood Road, in the old River Bend Estates area. On December 9 the Planning Commission unanimously recommended denial; county commissioners make the final decision. Each request has its own page on this site.`,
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
      "This is a request to rezone about 55.5 acres at Putnam County Boulevard and East River Road for new homes. The owner is BNR Palatka LLC, and D.R. Horton is its agent (case PUD26-000006). No homes are for sale, and the county has not approved it. In November the Planning Commission recommended a limit of 160 homes. On December 8, 2026 Horton asked county commissioners for up to 165, and they continued the hearing to January 22, 2027. The county calendar lists no January 22 meeting, only regular meetings on January 12 and 26, so confirm the date with the county. A stormwater permit from January 2026 (232741-1) covers an earlier plan for 160 rental lots, not this request.",
    unitsNote:
      "160 is the limit the Planning Commission recommended on November 4, 2026. Horton asked for up to 165 on December 8, and earlier staff papers mention up to 189. None of these numbers is approved.",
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
      "This is a request to rezone about 175 acres along East River Road and Fulwood Road for new homes. The owner is Fullwood Wright Properties, LLC (case PUD26-000003). No homes are for sale. On December 9, 2026 the Planning Commission voted unanimously to recommend denial. County commissioners make the final decision. Two related land-use requests, CPA26-000006 and CPA26-000007, were moved to the January 13 planning meeting.",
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
      "No large housing project turned up for downtown Palatka or the riverfront in the City records checked December 29, 2026. A downtown plan approved this year is mostly hotel rooms, restaurants and event space. On June 11 the City Commission adopted Ordinance 2026-28, a planned development for eight parcels (about 1.37 acres) on St. Johns Avenue and Reid Street, including the James Hotel. The staff report said homes were possible later but none were proposed. On November 5 the Historic Preservation Board approved the design of a new single-family home with a guest apartment at 506 Kirby Street. A proposed Downtown/Newtown historic district would add design review there. The Historic Preservation Board backed it 5-1 on November 13. It was on the Planning Board’s December 1 agenda, but no result is posted.",
    unitsNote:
      "This page covers many small sites, so it has no lot count. The downtown plan gives the 200 block of St. Johns Avenue four years to finish and the remaining parcels ten, counted from when the agreement is recorded.",
    checkedAt: "2026-12-29T13:40:00.000Z",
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
  ...[...CITY_PROJECTS, STELLA_OAKS].map((p) => ({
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
