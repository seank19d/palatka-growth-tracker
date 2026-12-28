/**
 * Four housing projects from the City of Palatka's own list of major developments,
 * plus that list as shown on the new-construction page.
 */
const PACKET = (event: number) => `https://palatkafl.portal.civicclerk.com/event/${event}/files`;
const PERMIT = (id: string, seq: number) =>
  `https://permitting.sjrwmd.com/ep/#/prmtInfo?offclId=${id}&seqNo=${seq}`;
const SJRWMD_DOC = (id: number) =>
  `https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_${id}`;

export const CITY_LIST_SOURCE = {
  label: "City of Palatka packet, October 22, 2026 (pages 403 and 452)",
  url: PACKET(1482),
} as const;

/** Unit counts, statuses and years exactly as the City listed them. */
export const CITY_LIST = [
  { slug: "mclaury-cove", name: "McLaury Cove", units: 268, status: "Under construction", completion: 2027 },
  { slug: "st-johns-cottages", name: "St. Johns Cottages", units: 194, status: "Under construction", completion: 2026 },
  { slug: "silver-bay", name: "Silver Bay", units: 100, status: "Under construction", completion: 2027 },
  { slug: "sherwood-landing", name: "Sherwood Landing", units: 78, status: "Permitting", completion: 2027 },
  { slug: "cypress-landing", name: "Cypress Landing", units: 68, status: "Plat approval review", completion: 2026 },
] as const;

const CHECKED_AT = "2026-12-28T13:20:00.000Z";

export const CITY_PROJECTS = [
  {
    slug: "mclaury-cove",
    name: "McLaury Cove",
    locationLabel: "6201 St. Johns Avenue / McLaury Drive, Palatka",
    area: "Palatka",
    lat: 29.6461,
    lng: -81.6879,
    status: "under_construction",
    acres: 31.33,
    lotsCurrent: 100,
    lotsRezoning: 248,
    unitsNote:
      "100 is the number of townhome lots in Phase 1. The City’s planned development approval allows up to 248 townhomes in all. The City’s October 2026 project list says 268 units, and we found no document that explains the difference.",
    commercialSqft: null,
    builder: null,
    developer: "Forestar (USA) Real Estate Group Inc.",
    countyCase: null,
    ordinance: "City of Palatka 2024-15",
    sjrwmdFile: "223774-2",
    officialLinks: [
      { label: "City list of major developments (Oct 22, 2026 packet, page 452)", url: PACKET(1482) },
      { label: "Phase 1 final plat report (Sept 10, 2025 packet, pages 102–112)", url: PACKET(1272) },
      { label: "SJRWMD e-permit — McLaury Cove 223774-2", url: PERMIT("223774", 2) },
      { label: "SJRWMD technical staff report (Mar 6, 2025)", url: SJRWMD_DOC(8443402) },
    ],
    latestSummary:
      "McLaury Cove is a new subdivision off St. Johns Avenue in Palatka, and the City lists it as under construction. No homes there turned up for sale as of December 28, 2026. The developer is Forestar, a lot developer majority-owned by D.R. Horton. Phase 1 has 100 townhome lots, and the City approved up to 248 townhomes on about 31 acres in January 2025. In July 2026 Forestar offered the lots to homebuilders: 100 townhomes in Phase 1, then 148 more townhome lots or up to 98 single-family lots. We found no builder named for the homes, and county parcel records show no buildings on the Phase 1 lots yet.",
    latestSummaryAt: CHECKED_AT,
    confidence: "confirmed",
    published: true,
    featured: false,
    milestones: [
      {
        occurredOn: "2025-01-23",
        title: "City approves up to 248 townhomes",
        body: "The City Commission unanimously adopted Ordinance 2024-15, the planned development for McLaury Cove, on second reading.",
        sourceLabel: "January 23, 2025 minutes, in the February 13, 2025 City packet",
        sourceUrl: PACKET(182),
      },
      {
        occurredOn: "2025-03-06",
        title: "SJRWMD permit issued (223774-2)",
        body: "The District permitted the stormwater system for a 31.33-acre townhome project with three ponds.",
        sourceLabel: "SJRWMD permit 223774-2",
        sourceUrl: SJRWMD_DOC(8443426),
      },
      {
        occurredOn: "2025-08-05",
        title: "Planning Board approves the Phase 1 plat",
        body: "Phase 1 has 100 townhome lots on 11.37 acres. The final plat was then listed for City Commission approval on September 10, 2025 (Resolution 2025-R-116). County parcel records now show the 100 lots.",
        sourceLabel: "City Commission packet, September 10, 2025, pages 102–112",
        sourceUrl: PACKET(1272),
      },
      {
        occurredOn: "2026-04-07",
        title: "Planning Board backs a single-family option",
        body: "The board unanimously approved a change that would let builders choose single-family homes as well as townhomes (case 26-05). We found no City Commission vote on it.",
        sourceLabel: "April 7 minutes, in the May 5, 2026 Planning Board packet",
        sourceUrl: PACKET(1423),
      },
      {
        occurredOn: "2026-07-07",
        title: "Forestar offers lots to homebuilders",
        body: "The company invited Florida builders to reserve townhome or single-family sites. This was an offer of lots to builders, not homes to the public.",
        sourceLabel: "Forestar Group on LinkedIn, July 2026",
        sourceUrl:
          "https://www.linkedin.com/posts/forestar-group-inc_forestar-landdeveloper-florida-activity-7480274058182406145-i5Fy",
      },
    ],
  },
  {
    slug: "silver-bay",
    name: "Silver Bay",
    locationLabel: "7110 Old Wolf Bay Road, Palatka",
    area: "Palatka",
    lat: 29.6428,
    lng: -81.6979,
    status: "selling",
    acres: 33.57,
    lotsCurrent: 100,
    lotsRezoning: null,
    unitsNote:
      "100 is the number of homesites, not homes for sale today. Buyers own the home and rent the land under it, so ask for the current lot rent and how much it can rise each year. The 33.57 acres is the area covered by the SJRWMD permit.",
    commercialSqft: null,
    builder: null,
    developer: "Silver Bay Luxury Living, Inc.",
    countyCase: null,
    ordinance: null,
    sjrwmdFile: "112051-2",
    officialLinks: [
      { label: "Silver Bay — homes and floor plans", url: "https://silverbaypalatka.com/our-homes/" },
      {
        label: "Silver Bay — monthly cost breakdown (Apr 14, 2026)",
        url: "https://silverbaypalatka.com/what-does-it-really-cost-to-live-at-silver-bay-an-honest-monthly-breakdown/",
      },
      { label: "City list of major developments (Oct 22, 2026 packet, page 452)", url: PACKET(1482) },
      { label: "SJRWMD technical staff report (Feb 27, 2024)", url: SJRWMD_DOC(8106360) },
    ],
    latestSummary:
      "Silver Bay is a new 55+ community of manufactured homes on Old Wolf Bay Road in Palatka, and homes are for sale there. Buyers own the home but rent the lot. The community’s website gave prices of about $225,000 to $250,000 and lot rent of $550 to $650 a month in an April 14, 2026 post, so call for current figures. It shows nine floor plans, from 1,029 to 1,600 square feet, most with 2 bedrooms and 2 baths. Lot rent covers mowing, the clubhouse and the pool, and it can go up each year with notice. The City lists 100 units there, still under construction, with completion in 2027.",
    latestSummaryAt: CHECKED_AT,
    confidence: "confirmed",
    published: true,
    featured: false,
    milestones: [
      {
        occurredOn: "2024-02-27",
        title: "SJRWMD permit issued (112051-2)",
        body: "The District permitted the stormwater system for a 33.57-acre residential community with two ponds.",
        sourceLabel: "SJRWMD permit 112051-2",
        sourceUrl: SJRWMD_DOC(8106417),
      },
      {
        occurredOn: "2026-04-14",
        title: "Community publishes its costs",
        body: "A post on the Silver Bay website put homes at about $225,000 to $250,000 and lot rent at $550 to $650 a month, plus utilities and insurance.",
        sourceLabel: "Silver Bay website",
        sourceUrl:
          "https://silverbaypalatka.com/what-does-it-really-cost-to-live-at-silver-bay-an-honest-monthly-breakdown/",
      },
      {
        occurredOn: "2026-08-25",
        title: "Ribbon cutting announced",
        body: "A Silver Bay representative invited county commissioners to a ribbon cutting on September 10, 2026.",
        sourceLabel: "Putnam County Commission minutes, August 25, 2026 (archived copy)",
        sourceUrl: "https://rvrbn.com/records/putnam/minutes-2026-08-25.pdf",
      },
    ],
  },
  {
    slug: "st-johns-cottages",
    name: "St. Johns Cottages",
    locationLabel: "6805 St. Johns Avenue, Palatka",
    area: "Palatka",
    lat: 29.6471,
    lng: -81.6968,
    status: "under_construction",
    acres: 18.55,
    lotsCurrent: null,
    lotsRezoning: null,
    unitsNote:
      "The City lists 194 homes. They are rentals, so this page has no lot count or sale price. Rents and offers change often, so confirm them with the leasing office at 386-866-8219.",
    commercialSqft: null,
    builder: null,
    developer: "DLP Capital",
    countyCase: null,
    ordinance: null,
    sjrwmdFile: "176541-2",
    officialLinks: [
      {
        label: "Living Fully St. Johns Cottages — floor plans and rents",
        url: "https://livingfullystjohnscottages.com/floorplans/",
      },
      { label: "City list of major developments (Oct 22, 2026 packet, page 452)", url: PACKET(1482) },
      { label: "SJRWMD permit transfer (Oct 27, 2022)", url: SJRWMD_DOC(7677814) },
    ],
    latestSummary:
      "St. Johns Cottages is a new community of 194 rental homes on St. Johns Avenue in Palatka, and it is leasing now. The homes are not for sale. On December 28, 2026 its website listed 1-bedroom homes from $1,399 a month, 2-bedroom homes from $1,699 and 3-bedroom homes from $1,999. It also offered two months free on leases of 14 months or longer and said some homes were ready for immediate move-in. The full name is Living Fully St. Johns Cottages, and DLP Capital is the developer. The City’s October 2026 list still showed it as under construction, with completion in 2026.",
    latestSummaryAt: CHECKED_AT,
    confidence: "confirmed",
    published: true,
    featured: false,
    milestones: [
      {
        occurredOn: "2022-06-08",
        title: "SJRWMD permit issued",
        body: "The District permitted an 18.55-acre multifamily project called Cottages at St. Johns. The permit moved to Valencia Ventures LLC, the current owner in county records, on October 27, 2022.",
        sourceLabel: "SJRWMD permit transfer 176541-2",
        sourceUrl: SJRWMD_DOC(7677814),
      },
      {
        occurredOn: "2022-11-23",
        title: "Groundbreaking reported",
        body: "Multi-Housing News reported that DLP Capital had broken ground on the project.",
        sourceLabel: "Multi-Housing News, November 23, 2022",
        sourceUrl:
          "https://www.multihousingnews.com/dlp-capital-breaks-ground-on-north-florida-project/",
      },
      {
        occurredOn: "2026-12-28",
        title: "Rents listed from $1,399 a month",
        body: "The community’s website listed 1, 2 and 3-bedroom homes of 635, 924 and 1,120 square feet. Utilities are extra.",
        sourceLabel: "Living Fully St. Johns Cottages website",
        sourceUrl: "https://livingfullystjohnscottages.com/floorplans/",
      },
    ],
  },
  {
    slug: "sherwood-landing",
    name: "Sherwood Landing",
    locationLabel: "Moody Road, near Lowe’s and the airport, Palatka",
    area: "Palatka",
    lat: 29.6574,
    lng: -81.6769,
    status: "permitting",
    acres: 16.72,
    lotsCurrent: 78,
    lotsRezoning: null,
    unitsNote:
      "78 is both the most lots the City’s 2025 agreement allows and the count on its October 2026 project list. The plan described at approval was 61 single-family homes, down from 128 townhomes in the first proposal.",
    commercialSqft: null,
    builder: null,
    developer: "Sherwood Land Development LLC",
    countyCase: null,
    ordinance: "City of Palatka 2025-37 and 2025-39",
    sjrwmdFile: null,
    officialLinks: [
      { label: "City staff report and agreement (Aug 28, 2025 packet, pages 807–845)", url: PACKET(1255) },
      { label: "City Commission vote (Sept 25, 2025 packet, page 16)", url: PACKET(1273) },
      { label: "City list of major developments (Oct 22, 2026 packet, page 452)", url: PACKET(1482) },
    ],
    latestSummary:
      "Sherwood Landing is a planned neighborhood on Moody Road in Palatka, and no homes are for sale there. The City Commission annexed the 16.72-acre site and approved its zoning on August 28, 2025. The plan then was 61 single-family homes, with a limit of 78 lots. The City’s October 2026 project list shows 78 units in permitting, with completion in 2027. The site sits between Lowe’s and the Palatka airport, and the City’s staff report called for an easement protecting the City from noise complaints by future residents. We found no SJRWMD stormwater permit for the project as of December 28, 2026.",
    latestSummaryAt: CHECKED_AT,
    confidence: "confirmed",
    published: true,
    featured: false,
    milestones: [
      {
        occurredOn: "2025-08-28",
        title: "City annexes the site and approves zoning",
        body: "The City Commission unanimously adopted Ordinances 2025-37 and 2025-39. They brought the Moody Road site into the city and allowed a planned neighborhood of up to 78 lots.",
        sourceLabel: "August 28, 2025 minutes, in the September 25, 2025 City packet",
        sourceUrl: PACKET(1273),
      },
      {
        occurredOn: "2026-10-22",
        title: "City lists it in permitting",
        body: "The City’s list of major developments shows 78 units, in permitting, with completion in 2027.",
        sourceLabel: "City Commission packet, October 22, 2026, page 452",
        sourceUrl: PACKET(1482),
      },
    ],
  },
] as const;

export const CITY_PROJECT_SEO: Record<string, { title: string; description: string }> = {
  "mclaury-cove": {
    title: "McLaury Cove Palatka: townhomes on St. Johns Ave",
    description:
      "McLaury Cove in Palatka, FL: 100 townhome lots in Phase 1 and up to 248 approved. Forestar is the developer. No homes found for sale as of Dec 28, 2026.",
  },
  "silver-bay": {
    title: "Silver Bay Palatka: 55+ homes, prices and lot rent",
    description:
      "Silver Bay is a new 55+ manufactured home community in Palatka, FL. Homes about $225,000 to $250,000 plus lot rent of $550 to $650 a month (April 2026).",
  },
  "st-johns-cottages": {
    title: "St. Johns Cottages Palatka: new homes for rent",
    description:
      "St. Johns Cottages in Palatka, FL: 194 new rental homes at 6805 St. Johns Ave. 1-bedrooms from $1,399 a month on Dec 28, 2026. Not for sale.",
  },
  "sherwood-landing": {
    title: "Sherwood Landing Palatka: homes on Moody Road",
    description:
      "Sherwood Landing in Palatka, FL: up to 78 lots approved on Moody Road near Lowe’s and the airport. The City lists it in permitting. No homes for sale yet.",
  },
};
