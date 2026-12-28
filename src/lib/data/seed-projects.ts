import { CITY_PROJECTS } from "./city-projects";
import { COLLECTION_SUMMARY, COLLECTION_UNITS_NOTE } from "./collection-homes";
import { PROJECT_PINS } from "./project-pins";
import {
  BEVERLYS_SUMMARY,
  BEVERLYS_UNITS_NOTE,
  FAIRWAY_SUMMARY,
  FAIRWAY_UNITS_NOTE,
} from "./small-subdivisions";
import type { Confidence, OfficialLink, ProjectStatus } from "@/lib/types";

export type SeedProject = {
  slug: string;
  name: string;
  locationLabel: string;
  area: string;
  lat: number;
  lng: number;
  status: ProjectStatus;
  acres: number | null;
  lotsCurrent: number | null;
  lotsRezoning: number | null;
  unitsNote: string;
  commercialSqft: number | null;
  builder: string | null;
  developer: string | null;
  countyCase: string | null;
  ordinance: string | null;
  sjrwmdFile: string | null;
  officialLinks: OfficialLink[];
  latestSummary: string;
  latestSummaryAt: string;
  confidence: Confidence;
  published: boolean;
  featured: boolean;
  milestones: {
    occurredOn: string;
    title: string;
    body: string;
    sourceUrl?: string;
    sourceLabel?: string;
  }[];
};

export const SEED_PROJECTS: SeedProject[] = [
  {
    slug: "alford-farms",
    name: "Alford Farms",
    locationLabel: "SR 207 / Alford Road, East Palatka",
    area: "East Palatka",
    ...PROJECT_PINS["alford-farms"],
    status: "permitting",
    acres: 165,
    lotsCurrent: 559,
    lotsRezoning: 700,
    unitsNote:
      "Rezoning materials described up to 700 single-family homes. September 2025 engineering documents describe a 559-lot layout. The lower number is typical as plans move from entitlement to construction documents — it is not a cancellation.",
    commercialSqft: 60000,
    builder: "D.R. Horton, Inc. (named as agent in county filings)",
    developer: "Charles Alford Jr. & Kathryn Clapp (applicants on rezoning)",
    countyCase: "PUD24-000004",
    ordinance: "2024-017",
    sjrwmdFile: "IND-107-224892-1",
    officialLinks: [
      {
        label: "Putnam County Planning & Zoning",
        url: "https://www.putnam-fl.gov/departments/development-services/planning-and-zoning/",
      },
      { label: "Putnam County official site", url: "https://www.putnam-fl.gov/" },
      {
        label: "FEMA — how flood map revisions work",
        url: "https://www.fema.gov/flood-maps/change-your-flood-zone/revision-process",
      },
      {
        label: "SJRWMD e-permit — Alford Farms IND-107-224892-1",
        url: "https://permitting.sjrwmd.com/ep/#/prmtInfo?offclId=224892&seqNo=1",
      },
      {
        label: "SJRWMD permit cover letter (2025-11-25)",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8693914",
      },
      {
        label: "Recorded Notice of Environmental Resource Permit (2026-01-09)",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8733431",
      },
      { label: "SJRWMD e-permitting", url: "https://permitting.sjrwmd.com/ep/" },
      {
        label: "SJRWMD Putnam County permits",
        url: "https://www.sjrwmd.com/district-counties/putnam-county/",
      },
    ],
    latestSummary:
      "Alford Farms is not selling. SJRWMD issued ERP IND-107-224892-1 on November 25, 2025 (that closed the February 2025 RAI). On September 15, 2026 the District approved transfer permit 224892-3 to CRE_JDG Alford Farms Owners, LLC. On September 23, 2026 it issued amenity-center permit 224892-2 (2.25 acres; Dog Branch). No plat is recorded and no model home is open — rechecked Dec 15, 2026; no newer District decision found. County PUD24-000004 / Ordinance 2024-017 (Aug 13, 2024) entitled roughly 165 acres on SR 207 / Alford Road (up to 700 homes at rezoning; later 559-lot engineering Sept 2025; ~60,000 sq ft commercial). ERP stormwater scope is 167.51 acres. D.R. Horton, Inc. is named as an agent in county filings. Flood-map note: FIRM 12107C0212C.",
    latestSummaryAt: "2026-12-14T13:20:00.000Z",
    confidence: "confirmed",
    published: true,
    featured: true,
    milestones: [
      {
        occurredOn: "2024-08-13",
        title: "PUD rezoning approved",
        body: "BOCC adopted Ordinance 2024-017, rezoning the tract from Agriculture (AG) to Planned Unit Development (PUD), case PUD24-000004.",
        sourceLabel: "Ordinance 2024-017",
        sourceUrl: "https://www.putnam-fl.gov/",
      },
      {
        occurredOn: "2024-08-29",
        title: "SJRWMD application received",
        body: "Environmental resource / stormwater application 224892-1 received by St. Johns River Water Management District.",
        sourceLabel: "SJRWMD file 224892-1",
        sourceUrl: "https://permitting.sjrwmd.com/ep/",
      },
      {
        occurredOn: "2025-02-20",
        title: "SJRWMD request for additional information",
        body: "District issued an RAI on the Alford Farms ERP application. That review later closed when the District issued IND-107-224892-1.",
        sourceLabel: "SJRWMD correspondence",
        sourceUrl: "https://permitting.sjrwmd.com/ep/#/prmtInfo?offclId=224892&seqNo=1",
      },
      {
        occurredOn: "2025-11-25",
        title: "SJRWMD ERP issued",
        body: "St. Johns River Water Management District issued environmental resource permit IND-107-224892-1 for Alford Farms, authorizing construction and operation of a stormwater management system for a 167.51-acre project. Applicant DR Horton Inc–Jacksonville; owner Charles E. Alford Jr. This is not a recorded plat or a sales opening.",
        sourceLabel: "SJRWMD IND-107-224892-1 cover letter",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8693914",
      },
      {
        occurredOn: "2026-01-09",
        title: "ERP notice recorded",
        body: "Recorded Notice of Environmental Resource Permit filed for IND-107-224892-1, with recorded permit confirmation following on January 12, 2026.",
        sourceLabel: "Recorded Notice of Environmental Resource Permit",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8733431",
      },
      {
        occurredOn: "2026-08-29",
        title: "Flood map revision noticed",
        body: "Putnam County publicly noticed a proposed flood map revision for the Alford Farms area affecting FIRM panel 12107C0212C (south of SR 207, east of Cabbage Patch Road). Proposed changes would establish base flood elevations and may alter Special Flood Hazard Area boundaries. This is not a sales opening. Confirm hearing materials and lot status with the Putnam County Building Division.",
        sourceLabel: "Putnam County Building Division / public hearing notice",
        sourceUrl: "https://www.putnam-fl.gov/",
      },
      {
        occurredOn: "2026-09-15",
        title: "ERP transfer approved (224892-3)",
        body: "SJRWMD approved transfer of the Alford Farms environmental resource permit as 224892-3 to CRE_JDG Alford Farms Owners, LLC (from CA & KC Properties LLC on the transfer document). Same 167.51-acre residential stormwater scope; expiration remains November 25, 2030. Not a plat or sales opening.",
        sourceLabel: "SJRWMD transfer cover letter EREG_8961619",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8961619",
      },
      {
        occurredOn: "2026-09-23",
        title: "Amenity-center ERP issued (224892-2)",
        body: "SJRWMD issued permit 224892-2 authorizing a surface water management system on 2.25 acres for the Alford Farms Amenity Center (applicant CRE-JDG Alford Farms Owner, LLC; receiving water Dog Branch). Newspaper notice of the District decision ran about October 10, 2026. Still not a recorded plat or home sales.",
        sourceLabel: "SJRWMD notice of agency action / NoticeRegistry",
        sourceUrl: "https://www.noticeregistry.com/florida/notice/public-hearing-palatka-11709591",
      },
    ],
  },
  {
    slug: "collection-at-palatka",
    name: "The Collection at Palatka",
    locationLabel: "2706 Cecille Ave / Carr Street area, Palatka",
    area: "Palatka",
    ...PROJECT_PINS["collection-at-palatka"],
    status: "selling",
    acres: null,
    lotsCurrent: null,
    lotsRezoning: null,
    unitsNote: COLLECTION_UNITS_NOTE,
    commercialSqft: null,
    builder: "Century Complete (Century Communities)",
    developer: "Century Complete",
    countyCase: null,
    ordinance: null,
    sjrwmdFile: null,
    officialLinks: [
      {
        label: "Century Complete — The Collection at Palatka",
        url: "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/",
      },
      { label: "City of Palatka", url: "https://www.palatka-fl.gov/" },
    ],
    latestSummary: COLLECTION_SUMMARY,
    latestSummaryAt: "2026-12-27T13:20:00.000Z",
    confidence: "reported",
    published: true,
    featured: true,
    milestones: [
      {
        occurredOn: "2025-07-01",
        title: "Builder lists the community as selling",
        body: "Century Complete published The Collection at Palatka as an active Palatka community with floor plans and starting prices.",
        sourceLabel: "Century Complete",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/",
      },
      {
        occurredOn: "2026-12-05",
        title: "Builder page re-check",
        body: "Century Complete still lists The Collection as selling, with sales address 2706 Cecille Ave, three one-story plans, and advertised pricing from about $198,888 on a move-in-ready Briscoe (Carr Street inventory noted on the builder page).",
        sourceLabel: "Century Complete community page",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/",
      },
      {
        occurredOn: "2026-12-15",
        title: "Move-in ask drops to $195,888",
        body: "Builder page recheck: move-in-ready 1408 Carr St (Briscoe) advertised from $195,888 (was $198,888 on Dec 14). Plan asks still about $214,990–$239,990 at 2706 Cecille Ave.",
        sourceLabel: "Century Complete community page",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/",
      },
      {
        occurredOn: "2026-12-16",
        title: "1408 Carr St pending; community from $214,990",
        body: "Builder page recheck: 1408 Carr St (Briscoe) listed Already Taken / Pending with “Call for Available Homes.” Community starting price about $214,990 (Lanier II); other plans about $229,990–$239,990.",
        sourceLabel: "Century Complete community page",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/",
      },
      {
        occurredOn: "2026-12-18",
        title: "256 & 264 Mango Dr listed available",
        body: "Builder page recheck: available quick move-in homes at 256 Mango Dr ($266,990) and 264 Mango Dr ($270,990), both Cabot with est. Feb. move-in. Plan asks still from about $214,990 (Lanier II). 1408 Carr St (Briscoe) still Pending / Already Taken.",
        sourceLabel: "Century Complete community page",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/",
      },
      {
        occurredOn: "2026-12-20",
        title: "Community header shows Starting from $266,990",
        body: "Builder page recheck: community header now reads “Starting from $266,990” (was about $214,990 on Dec 16–19 checks). Floor-plan cards unchanged (Lanier II from $214,990). 256/264 Mango Dr still available; 1408 Carr St still Pending.",
        sourceLabel: "Century Complete community page",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/",
      },
      {
        occurredOn: "2026-12-23",
        title: "1408 Carr St marked Sold",
        body: "Builder page recheck: the lot page for 1408 Carr St (Briscoe) now says Sold, and the home is gone from the community page. 256 Mango Dr ($266,990) and 264 Mango Dr ($270,990) are still listed.",
        sourceLabel: "Century Complete lot page",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/lots/2615-1408-carr-st/",
      },
      {
        occurredOn: "2026-12-25",
        title: "1208 S 12th St listed at $285,990",
        body: "Builder page recheck: a third quick move-in home is listed. 1208 S 12th St (Lot 0020) is a Berkshire plan with 4 beds, 2.5 baths and 1,965 sq ft, with an estimated March move-in. It was not on the page on Dec 24.",
        sourceLabel: "Century Complete lot page",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/lots/0020-1208-s-12th-st/",
      },
    ],
  },
  {
    slug: "nobles-crossing",
    name: "Nobles Crossing",
    locationLabel: "157 Newcastle Road, Palatka",
    area: "Palatka",
    lat: 29.622,
    lng: -81.7276,
    status: "selling",
    acres: 38.62,
    lotsCurrent: null,
    lotsRezoning: null,
    unitsNote:
      "Century Complete still publishes three single-story plans (about 1,684–2,023 sq ft) from about $304,990. A December 27, 2026 builder-page recheck still showed “Sold Out / New Releases Coming Soon,” so treat move-in inventory as unconfirmed on that primary source. Directions address listed as 157 Newcastle Road. Separate from The Collection at Palatka.",
    commercialSqft: null,
    builder: "Century Complete (Century Communities)",
    developer: "Century Complete (builder); Nobles Crossing, LLC (SJRWMD permit holder)",
    countyCase: null,
    ordinance: null,
    sjrwmdFile: "97645-3",
    officialLinks: [
      {
        label: "Century Complete — Nobles Crossing",
        url: "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/nobles-crossing/",
      },
      {
        label: "SJRWMD e-permit — Nobles Crossing Lots 2 & 3, 97645-3",
        url: "https://permitting.sjrwmd.com/ep/#/prmtInfo?offclId=97645&seqNo=3",
      },
      {
        label: "SJRWMD technical staff report (Nov 21, 2025)",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8691021",
      },
      { label: "City of Palatka", url: "https://www.palatka-fl.gov/" },
    ],
    latestSummary:
      "Nobles Crossing (Century Complete) — builder page rechecked Dec 27, 2026 still shows “Sold Out / New Releases Coming Soon” while advertising three single-story plans from about $304,990–$338,990 and a directions address at 157 Newcastle Road. Treat current move-in inventory as unconfirmed on the primary builder page; verify there before planning a closing. SJRWMD first permitted the 38.6-acre subdivision for 26 lots in 2006. A Nov 21, 2025 change (permit 97645-3) released Lots 2 and 3 from a conservation easement so they can be built on, and split the old recreation area into Lots 26 and 27. Separate from The Collection at Palatka.",
    latestSummaryAt: "2026-12-27T13:20:00.000Z",
    confidence: "reported",
    published: true,
    featured: true,
    milestones: [
      {
        occurredOn: "2006-11-30",
        title: "SJRWMD permits a 26-lot subdivision",
        body: "Permit 97645-1 authorized the original 26-lot Nobles Crossing subdivision and its stormwater system.",
        sourceLabel: "SJRWMD staff report 97645-3 (permitting history)",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8691021",
      },
      {
        occurredOn: "2025-11-21",
        title: "SJRWMD permit releases Lots 2 and 3",
        body: "Permit 97645-3 released a conservation easement on Lots 2 and 3 (a 2.26-acre project) so they can be built on, and split the old recreation area into Lots 26 and 27. It is a stormwater permit, not a sales listing.",
        sourceLabel: "SJRWMD staff report 97645-3",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8691021",
      },
      {
        occurredOn: "2025-01-01",
        title: "Builder lists community as selling",
        body: "Century Complete publishes Nobles Crossing as an active Palatka community with floor plans and homesites on Newcastle Road.",
        sourceLabel: "Century Complete",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/nobles-crossing/",
      },
      {
        occurredOn: "2026-12-05",
        title: "Builder page re-check — sold-out banner",
        body: "Century Complete page for Nobles Crossing showed “Sold Out / New Releases Coming Soon,” with plan asks still from about $304,990 and directions address 157 Newcastle Road. Inventory not independently confirmed as available.",
        sourceLabel: "Century Complete community page",
        sourceUrl:
          "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/nobles-crossing/",
      },
    ],
  },
  {
    slug: "beverlys-crossing",
    name: "Beverly's Crossing",
    locationLabel: "Peniel Church Road, Palatka",
    area: "Palatka",
    ...PROJECT_PINS["beverlys-crossing"],
    status: "selling",
    acres: 12.9,
    lotsCurrent: 16,
    lotsRezoning: null,
    unitsNote: BEVERLYS_UNITS_NOTE,
    commercialSqft: null,
    builder: null,
    developer: null,
    countyCase: null,
    ordinance: null,
    sjrwmdFile: null,
    officialLinks: [
      {
        label: "Listing — 263 Peniel Church Rd (active Dec 26, 2026)",
        url: "https://www.welakarealty.com/property/2112232/",
      },
      {
        label: "Listing — 267 Peniel Church Rd (active Dec 26, 2026)",
        url: "https://www.welakarealty.com/property/2112231/",
      },
      {
        label: "County parcel record — Lot 7, 263 Peniel Church Rd",
        url: "https://apps.putnam-fl.com/pa/property/?type=api&parcel=21-10-26-0575-0000-0070",
      },
      {
        label: "Sunbiz — Beverly's Crossing Homeowner's Association, Inc. (N25000010683)",
        url: "https://search.sunbiz.org/Inquiry/CorporationSearch/ByName",
      },
      { label: "City of Palatka", url: "https://www.palatka-fl.gov/" },
      { label: "Putnam County", url: "https://www.putnam-fl.gov/" },
    ],
    latestSummary: BEVERLYS_SUMMARY,
    latestSummaryAt: "2026-12-26T13:39:00.000Z",
    confidence: "reported",
    published: true,
    featured: false,
    milestones: [
      {
        occurredOn: "2025-08-15",
        title: "HOA entity filed",
        body: "Beverly's Crossing Homeowner's Association, Inc. appears on Florida Sunbiz as document N25000010683.",
        sourceLabel: "Sunbiz N25000010683",
        sourceUrl: "https://search.sunbiz.org/Inquiry/CorporationSearch/ByName",
      },
    ],
  },

  {
    slug: "fairway-estates",
    name: "Fairway Estates",
    locationLabel: "Moseley Avenue and Edgemoor Street, Palatka",
    area: "Palatka",
    ...PROJECT_PINS["fairway-estates"],
    status: "plat_recorded",
    acres: 2.17,
    lotsCurrent: 6,
    lotsRezoning: null,
    unitsNote: FAIRWAY_UNITS_NOTE,
    commercialSqft: null,
    builder: "A&M Home Builders, LLC",
    developer: null,
    countyCase: null,
    ordinance: "2025-R-32",
    sjrwmdFile: null,
    officialLinks: [
      {
        label: "City Commission 2025-03-27 — Fairway Estates packet (CivicClerk)",
        url: "https://palatkafl.portal.civicclerk.com/event/195/files",
      },
      {
        label: "Resolution 2025-R-32 — Fairway Estates final plat",
        url: "https://palatkafl.portal.civicclerk.com/event/195/files/attachment/2663",
      },
      {
        label: "City Planning Board, March 4, 2025 — Fairway Estates files",
        url: "https://palatkafl.portal.civicclerk.com/event/73/files",
      },
      {
        label: "County parcel record — Lot 1, 2000 Moseley Ave",
        url: "https://apps.putnam-fl.com/pa/property/?type=api&parcel=13-10-26-2360-0060-0010",
      },
      {
        label: "Putnam Clerk plat viewer — Fairway Estates (Plat Book 7 / Page 17)",
        url: "https://apps.putnam-fl.com/peas/peasApplications/recording_maps/frame.php",
      },
      { label: "City of Palatka", url: "https://www.palatka-fl.gov/" },
    ],
    latestSummary: FAIRWAY_SUMMARY,
    latestSummaryAt: "2026-12-26T13:39:00.000Z",
    confidence: "confirmed",
    published: true,
    featured: false,
    milestones: [
      {
        occurredOn: "2025-02-04",
        title: "Planning Board hearing",
        body: "Resolution 2025-R-32 cites a Planning Board hearing on Fairway Estates on February 4, 2025.",
        sourceLabel: "Resolution 2025-R-32",
        sourceUrl: "https://palatkafl.portal.civicclerk.com/event/195/files/attachment/2663",
      },
      {
        occurredOn: "2025-03-04",
        title: "Planning Board hearing",
        body: "Resolution 2025-R-32 cites a Planning Board hearing on Fairway Estates on March 4, 2025.",
        sourceLabel: "Resolution 2025-R-32",
        sourceUrl: "https://palatkafl.portal.civicclerk.com/event/195/files/attachment/2663",
      },
      {
        occurredOn: "2025-03-27",
        title: "City Commission accepted final plat",
        body: "City Commission Resolution 2025-R-32 accepts the Fairway Estates final plat. Putnam clerk indexing shows Fairway Estates at Plat Book 7, Page 17 (STR 13-10-26).",
        sourceLabel: "Resolution 2025-R-32 + Putnam clerk plat viewer",
        sourceUrl: "https://palatkafl.portal.civicclerk.com/event/195/files/attachment/2663",
      },
    ],
  },

  {
    slug: "b-and-r-east-palatka-pud",
    name: "BNR / D.R. Horton East Palatka PUD",
    locationLabel: "Putnam County Blvd / East River Road / W. Louis Broer Rd, East Palatka",
    area: "East Palatka",
    ...PROJECT_PINS["b-and-r-east-palatka-pud"],
    status: "rezoning",
    acres: 55.5,
    lotsCurrent: 160,
    lotsRezoning: null,
    unitsNote:
      "Planning Commission recommended a 160-unit maximum (Nov 4, 2026) — that is the figure shown in the lot fields. At the Dec 8 BOCC hearing Horton asked for up to 165 homes / 4,500 sq ft lots; earlier staff materials also discuss an applicant desire for up to 189 site-built homes. Do not treat 165 or 189 as adopted entitlements.",
    commercialSqft: null,
    builder: "D.R. Horton, Inc. (agent)",
    developer: "BNR Palatka LLC",
    countyCase: "PUD26-000006",
    ordinance: null,
    sjrwmdFile: "232741-1",
    officialLinks: [
      {
        label: "Palatka Daily News — Dec 8 continuance / Jan 22 return",
        url: "https://www.palatkadailynews.com/articles/local-news/board-seeks-changes-before-2nd-hearing-about-east-palatka-subdivision/",
      },
      {
        label: "Putnam BOCC 2026 agendas (open the 12/8/2026 packet)",
        url: "https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?request=SEARCHUPLOADS&step=search&year=2026&DocumentType=1&MeetingType=1&page=1",
      },
      {
        label: "SJRWMD e-permit — East River Estates 232741-1",
        url: "https://permitting.sjrwmd.com/ep/#/prmtInfo?offclId=232741&seqNo=1",
      },
      {
        label: "Putnam County agenda / minutes file viewer",
        url: "https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php",
      },
      {
        label: "Citizen Portal — Planning Commission recommendation (Nov 4, 2026)",
        url: "https://citizenportal.ai/articles/12061256/florida/putnam-county/planning-panel-recommends-pud-allowing-dr-horton-subdivision-with-conditions-to-limit-density-and-require-turn-lanes",
      },
      {
        label: "Govly meeting summary — Putnam Planning Nov 4, 2026",
        url: "https://app.govly.com/public/meetings/119857",
      },
      {
        label: "Putnam County Planning & Zoning",
        url: "https://www.putnam-fl.gov/departments/development-services/planning-and-zoning/",
      },
      { label: "Putnam County official site", url: "https://www.putnam-fl.gov/" },
    ],
    latestSummary:
      "PUD26-000006 (BNR Palatka LLC; agent Crain T. Rogers / D.R. Horton, Inc.) — about 55.5 acres at Putnam County Blvd / East River Road / W. Louis Broer Rd — went to Putnam BOCC on Dec 8, 2026 as Meeting 1 of 2 under draft Ordinance 2026-022. Commissioners continued the hearing to Jan 22, 2027 after questions on turn lanes, pedestrian crossings, lot size, and who pays for road work. The county calendar lists no Jan 22 meeting, only regular meetings on Jan 12 and Jan 26, so confirm the date with the county. Horton asked for up to 165 homes and 4,500 sq ft lots; Planning Commission (Nov 4, 2026) had recommended a 160-unit / 5,000 sq ft / 50-foot-lot cap with Phase 1 turn lanes. No ordinance adopted, no recorded plat, not selling. SJRWMD issued permit 232741-1 (East River Estates) to BNR Palatka on Jan 15, 2026 for an earlier plan of 160 residential rental lots on 40.5 acres; the District file shows no later permit for the current single-family request. Separate from Alford Farms and from Fullwood Wright PUD26-000003.",
    latestSummaryAt: "2026-12-27T13:20:00.000Z",
    confidence: "confirmed",
    published: true,
    featured: true,
    milestones: [
      {
        occurredOn: "2026-01-15",
        title: "SJRWMD permit issued for earlier rental-lot plan",
        body: "The District issued environmental resource permit 232741-1 (East River Estates) to BNR Palatka, LLC for 160 residential rental lots with a clubhouse, amenity center and boat/RV storage on 40.5 acres. That is an earlier plan than the single-family request now before the county.",
        sourceLabel: "SJRWMD technical staff report 232741-1",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8739106",
      },
      {
        occurredOn: "2026-11-04",
        title: "Planning Commission recommends approval (160-unit cap)",
        body: "Putnam County Planning Commission unanimously recommended approval of PUD26-000006 subject to an amended development agreement with a 160-unit maximum, 5,000 sq ft / 50-foot lots, Phase 1 turn lanes, and Phase 1 of at least 80 homes.",
        sourceLabel: "Planning Commission recommendation / Dec 8 BOCC staff report",
        sourceUrl:
          "https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?request=SEARCHUPLOADS&step=search&year=2026&DocumentType=1&MeetingType=1&page=1",
      },
      {
        occurredOn: "2026-12-08",
        title: "BOCC continues first reading to Jan 22, 2027",
        body: "Dec 8, 2026 BOCC left PUD26-000006 / draft Ordinance 2026-022 pending after Meeting 1 of 2 and voted to return Jan 22, 2027. Horton asked for up to 165 homes / 4,500 sq ft lots; no ordinance adopted.",
        sourceLabel: "Palatka Daily News Dec 11, 2026",
        sourceUrl:
          "https://www.palatkadailynews.com/articles/local-news/board-seeks-changes-before-2nd-hearing-about-east-palatka-subdivision/",
      },
    ],
  },

  {
    slug: "fulwood-wright-east-river",
    name: "Fullwood Wright / East River Road PUD",
    locationLabel: "East River Road / Fulwood Road, East Palatka",
    area: "East Palatka",
    ...PROJECT_PINS["fulwood-wright-east-river"],
    status: "rezoning",
    acres: 175,
    lotsCurrent: null,
    lotsRezoning: null,
    unitsNote:
      "Dec 9, 2026 Planning Commission staff report discusses up to 540 units over ~175 acres in the draft agreement, with phasing nearer 512. Underlying River Bend Estates policy language references a larger historic area cap. Lot fields stay blank until a final ordinance confirms a number — draft maxima are not entitlements.",
    commercialSqft: null,
    builder: null,
    developer: "Fullwood Wright Properties, LLC",
    countyCase: "PUD26-000003",
    ordinance: null,
    sjrwmdFile: null,
    officialLinks: [
      {
        label: "Citizen Portal — Dec 9 Planning recommend denial",
        url: "https://citizenportal.ai/articles/12830064/florida/putnam-county/putnam-planning-commission-recommends-denial-of-540-home-subdivision-plan",
      },
      {
        label: "Putnam Planning 2026 agendas (open the 12-09-2026 packet)",
        url: "https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?request=SEARCHUPLOADS&step=search&year=2026&DocumentType=1&MeetingType=25&page=1",
      },
      {
        label: "Putnam County agenda / minutes file viewer",
        url: "https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php",
      },
      {
        label: "Putnam Planning Commission calendar — Dec 9, 2026",
        url: "https://www.putnam-fl.gov/event/planning-commission/2026-12-09/",
      },
      {
        label: "NoticeRegistry — Dec 9 public hearing notice",
        url: "https://www.noticeregistry.com/case/CPA26-000006%3B%20CPA26-000007%3B%20PUD26-000003",
      },
      {
        label: "Putnam County Planning & Zoning",
        url: "https://www.putnam-fl.gov/departments/development-services/planning-and-zoning/",
      },
      { label: "Putnam County official site", url: "https://www.putnam-fl.gov/" },
    ],
    latestSummary:
      "PUD26-000003 (Fullwood Wright Properties, LLC; agent Douglas Law Firm) — about 175 acres along East River Road / Fulwood Road in East Palatka (old River Bend Estates / REZ08-000006 area) — went to Putnam Planning Commission on Dec 9, 2026. The commission unanimously recommended denial over density, traffic, stormwater, wetlands, and comprehensive-plan fit. Staff draft maxima around 512–540 units were filing figures only. Related CPA26-000006 (River Villas) and CPA26-000007 (Pilothouse) were deferred to Jan 13. BOCC makes the final call. Not selling. Separate from PUD26-000006 (BNR / Horton).",
    latestSummaryAt: "2026-12-14T13:20:00.000Z",
    confidence: "reported",
    published: true,
    featured: true,
    milestones: [
      {
        occurredOn: "2026-12-09",
        title: "Planning Commission recommends denial",
        body: "Dec 9, 2026 Planning Commission unanimously recommended denial of PUD26-000003 for Fullwood Wright Properties, LLC — about 175 acres on East River Road / Fulwood Road. Advisory only; BOCC decides. CPA26-000006 / CPA26-000007 deferred to Jan 13.",
        sourceLabel: "Citizen Portal (Dec 9 meeting record)",
        sourceUrl:
          "https://citizenportal.ai/articles/12830064/florida/putnam-county/putnam-planning-commission-recommends-denial-of-540-home-subdivision-plan",
      },
    ],
  },

  {
    slug: "davis-park",
    name: "Davis Park",
    locationLabel: "Davis Lake Road / Lake Shore Drive, Palatka",
    area: "Palatka",
    lat: 29.634,
    lng: -81.689,
    status: "plat_recorded",
    acres: 13.39,
    lotsCurrent: 55,
    lotsRezoning: null,
    unitsNote:
      "The lot count is the 55 single-family lots in the November 2026 SJRWMD staff report. The county’s 2023 vesting resolution allows up to 59 lots in the same part of the plat. The permit covers stormwater; it is not a building permit or a sales opening.",
    commercialSqft: null,
    builder: null,
    developer: "M.D. Smith and Sons Construction Inc.",
    countyCase: "SVD23-000001",
    ordinance: null,
    sjrwmdFile: "207005-2",
    officialLinks: [
      {
        label: "SJRWMD e-permit — Davis Park Subdivision 207005-2",
        url: "https://permitting.sjrwmd.com/ep/#/prmtInfo?offclId=207005&seqNo=2",
      },
      {
        label: "SJRWMD permit and cover letter (Nov 2, 2026)",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_9005160",
      },
      {
        label: "SJRWMD technical staff report (Nov 2, 2026)",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_9005151",
      },
      {
        label: "Putnam County Resolution 2023-096 — vested rights",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8991050",
      },
      {
        label: "Davis Park plat (Plat Book 3, Page 58)",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8775448",
      },
    ],
    latestSummary:
      "Davis Park is an older recorded subdivision on Davis Lake Road in Palatka that now has a permit for new homes. SJRWMD issued environmental resource permit 207005-2 on November 2, 2026 to M.D. Smith and Sons Construction Inc. for a 13.39-acre project: 55 single-family lots, roads and three stormwater ponds, entered from Lake Shore Drive. Putnam County vested this part of the old plat in August 2023 (Resolution 2023-096), allowing up to 59 lots on about 10.29 acres. The applicant agreed to build only site-built homes, and the developer must put in paved roads, drainage, and community water and sewer. The District received objection and concern letters during its review. No prices, builder sales page or listed homes turned up in this check, so it is not shown as selling.",
    latestSummaryAt: "2026-12-24T13:20:00.000Z",
    confidence: "confirmed",
    published: true,
    featured: false,
    milestones: [
      {
        occurredOn: "2023-08-22",
        title: "County vests 59 lots in the old plat",
        body: "Putnam BOCC adopted Resolution 2023-096 (case SVD23-000001), making 59 lots on about 10.29 acres developable in blocks U, X and Y of Davis Park. The developer is responsible for internal roads, drainage, and community water and sewer connections.",
        sourceLabel: "Putnam County Resolution 2023-096",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8991050",
      },
      {
        occurredOn: "2025-10-06",
        title: "SJRWMD application filed",
        body: "M.D. Smith and Sons Construction Inc. applied for an environmental resource permit for a 55-lot single-family project with roads, utilities and stormwater ponds.",
        sourceLabel: "SJRWMD application 207005-2",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8645471",
      },
      {
        occurredOn: "2026-06-14",
        title: "State construction stormwater coverage takes effect",
        body: "Florida DEP acknowledged coverage under its construction generic permit for Davis Park (facility FLR10YN93-001), effective June 14, 2026. The letter covers stormwater runoff from a construction site. It does not say work has started.",
        sourceLabel: "Florida DEP letter, June 11, 2026",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_9006112",
      },
      {
        occurredOn: "2026-11-02",
        title: "SJRWMD permit issued (207005-2)",
        body: "The District issued the individual environmental resource permit for the 13.39-acre project. Its staff report lists objectors to the application. The permit covers stormwater work; it is not a building permit or a sales opening.",
        sourceLabel: "SJRWMD permit 207005-2",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_9005160",
      },
    ],
  },
  {
    slug: "cypress-landing",
    name: "Cypress Landing",
    locationLabel: "St. Johns Avenue / Zeagler Drive, Palatka",
    area: "Palatka",
    lat: 29.6475,
    lng: -81.6945,
    status: "permitting",
    acres: 4.23,
    lotsCurrent: 64,
    lotsRezoning: 68,
    unitsNote:
      "64 townhome lots is the figure in the April 2026 SJRWMD application, and the August drainage report says approximately 64 units. The City approved the zoning on a 68-townhome plan and still lists 68, so the final count is not settled.",
    commercialSqft: null,
    builder: null,
    developer: "Palmetto Palatka Land Trust",
    countyCase: null,
    ordinance: "City of Palatka 2025-1 and 2025-2",
    sjrwmdFile: "239494-2",
    officialLinks: [
      {
        label: "SJRWMD e-permit — Cypress Landing Subdivision 239494-2",
        url: "https://permitting.sjrwmd.com/ep/#/prmtInfo?offclId=239494&seqNo=2",
      },
      {
        label: "SJRWMD application (Apr 20, 2026)",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8824466",
      },
      {
        label: "SJRWMD comments on partial response (Aug 31, 2026)",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8947723",
      },
      {
        label: "Drainage report with project description (Aug 2026)",
        url: "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8923802",
      },
      {
        label: "City zoning report for 68 townhomes (Mar 27, 2025 packet, from page 529)",
        url: "https://palatkafl.portal.civicclerk.com/event/195/files",
      },
      {
        label: "City list of major developments (Oct 22, 2026 packet, page 452)",
        url: "https://palatkafl.portal.civicclerk.com/event/1482/files",
      },
    ],
    latestSummary:
      "Cypress Landing is a proposed townhome neighborhood southwest of St. Johns Avenue and Zeagler Drive in Palatka, and nothing is for sale. The City Commission approved townhome zoning for the site on March 27, 2025, based on a plan for 68 townhomes on 4.23 acres. The later stormwater application to SJRWMD (239494-2) describes 64 townhome lots. That application is still under review. On August 31, 2026 the District said the applicant’s response was only partial and asked for the fee, signatures, homeowners-association documents and proof the site plan had been submitted for local review. No permit has been issued. The City’s October 2026 project list shows 68 units in plat approval review.",
    latestSummaryAt: "2026-12-28T13:20:00.000Z",
    confidence: "confirmed",
    published: true,
    featured: false,
    milestones: [
      {
        occurredOn: "2025-03-27",
        title: "City approves townhome zoning",
        body: "The City Commission unanimously adopted Ordinances 2025-1 and 2025-2, which rezoned the site and set up a planned development based on 68 townhomes. This is zoning approval, not a plat or a building permit.",
        sourceLabel: "March 27, 2025 minutes, in the April 10, 2025 City packet, page 7",
        sourceUrl: "https://palatkafl.portal.civicclerk.com/event/184/files",
      },
      {
        occurredOn: "2026-04-20",
        title: "SJRWMD application received",
        body: "The Palmetto Palatka Land Trust applied for a stormwater permit for 64 townhome lots on 4.23 acres.",
        sourceLabel: "SJRWMD application 239494-2",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8824466",
      },
      {
        occurredOn: "2026-05-15",
        title: "District asks for more information",
        body: "SJRWMD sent a request for additional information. The applicant responded on August 5 and August 12.",
        sourceLabel: "SJRWMD request for additional information",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8847391",
      },
      {
        occurredOn: "2026-08-31",
        title: "Response judged partial; review still open",
        body: "The District said some comments were still unanswered, including the application fee, signatures, homeowners-association documents and proof of city or county site-plan submittal. Its review clock restarts when a complete response arrives.",
        sourceLabel: "SJRWMD comments, Aug 31, 2026",
        sourceUrl:
          "https://permitting.sjrwmd.com/apps/idcplg?IdcService=GET_FILE&coreContentOnly=1&RevisionSelectionMethod=Latest&allowInterrupt=1&dDocName=EREG_8947723",
      },
    ],
  },
  ...CITY_PROJECTS.map((p) => ({
    ...p,
    officialLinks: [...p.officialLinks],
    milestones: [...p.milestones],
  })),
];
