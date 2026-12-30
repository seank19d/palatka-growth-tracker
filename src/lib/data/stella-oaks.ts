/** Planned homes on Cherry Street in Crescent City. Shared by the seed row and the card copy. */
const SEWER_LIST =
  "https://crescentcity-fl.com/wp-content/uploads/2026/11/Crescent-City-FY-2027-28-Putnam-County-Legislative-Delegation.pdf";
const NOV_MINUTES =
  "https://crescentcity-fl.com/wp-content/uploads/2026/12/Packet-PZ-December-17-2026.pdf";
const OCT_2024_PACKET =
  "https://crescentcity-fl.com/wp-content/uploads/2024/10/Revised-Packet.pdf";
const AUGUST_REPORT =
  "https://crescentcity-fl.com/wp-content/uploads/2026/07/City-Manager-Report_AUGUST_DM.pdf";

const PERMIT_LETTER =
  "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8448063";

export const STELLA_OAKS = {
  slug: "stella-oaks",
  name: "Stella Oaks",
  locationLabel: "600 Cherry Street, Crescent City",
  area: "Crescent City",
  lat: 29.4376,
  lng: -81.5209,
  status: "engineering",
  acres: 3.38,
  lotsCurrent: 13,
  lotsRezoning: null,
  unitsNote:
    "13 is the count in the water district’s March 2025 letter and the city manager’s reports. An AI-generated summary of the November 2026 planning meeting said roughly 14. County records list the owner of 600 Cherry Street as Marker 83 Investments LLC.",
  commercialSqft: null,
  builder: null,
  developer: null,
  countyCase: null,
  ordinance: "Crescent City 2024-11 and 2024-12",
  sjrwmdFile: "230699-1",
  officialLinks: [
    { label: "November 19, 2026 planning minutes, in the December 17 packet", url: NOV_MINUTES },
    { label: "City manager’s report, August 2026", url: AUGUST_REPORT },
    { label: "City’s state funding requests for 2027–28", url: SEWER_LIST },
    { label: "SJRWMD letter saying a permit is required (Mar 11, 2025)", url: PERMIT_LETTER },
    { label: "September 2024 zoning vote, in the October 15, 2024 packet", url: OCT_2024_PACKET },
  ],
  latestSummary:
    "Stella Oaks is a plan for about 13 homes on Cherry Street in Crescent City. None are for sale yet. In November 2026 the city planner said the lot layout, called a plat, was mostly finished, but the utility lines the homes need had no funding. The city manager said the city will ask the state for help. Its request list includes $400,000 to extend sewer along Cherry Street. The project also needs a stormwater permit from the St. Johns River Water Management District, and we found none on file as of December 30, 2026.",
  latestSummaryAt: "2026-12-30T13:41:00.000Z",
  confidence: "confirmed",
  published: true,
  featured: false,
  milestones: [
    {
      occurredOn: "2024-09-12",
      title: "Commission backs single-family zoning 5-0",
      body: "Crescent City commissioners voted 5-0 on first reading for Ordinances 2024-11 and 2024-12, changing 3.38 acres from commercial and agricultural to single-family. The city’s October 2024 report says the change was approved in September.",
      sourceLabel: "September 12, 2024 minutes, in the October 15, 2024 packet",
      sourceUrl: OCT_2024_PACKET,
    },
    {
      occurredOn: "2025-03-11",
      title: "Water district says the project needs a permit",
      body: "A contractor asked for an exemption to build houses on 13 lots with driveways onto Cherry Street. The St. Johns River Water Management District said no: the project is expected to pass its limits for paved and covered ground, and may affect wetlands.",
      sourceLabel: "SJRWMD letter, file 230699-1",
      sourceUrl: PERMIT_LETTER,
    },
    {
      occurredOn: "2025-12-01",
      title: "Bids come in for the Cherry Street sewer line",
      body: "The lowest base bid was $328,047.90 for about 1,040 feet of sewer near Lake Stella. The city says design and permitting are done. Its $575,000 state request for 2026–27 was not funded. The exact bid day in December is not given.",
      sourceLabel: "City’s state funding requests for 2027–28",
      sourceUrl: SEWER_LIST,
    },
    {
      occurredOn: "2026-11-19",
      title: "Planner says unfunded utility lines are the main obstacle",
      body: "The city planner told the planning commission that the plat was substantially complete. The city manager said building could go ahead once the utility funding is settled.",
      sourceLabel: "November 19, 2026 minutes, in the December 17 packet",
      sourceUrl: NOV_MINUTES,
    },
  ],
} as const;

export const STELLA_OAKS_SEO = {
  title: "Stella Oaks, Crescent City FL: 13 homes planned",
  description:
    "Stella Oaks is a plan for about 13 homes on Cherry Street in Crescent City, FL. It still needs utility funding and a stormwater permit. Not for sale yet.",
};
