/** Milestones for projects that exist only in the database, not in SEED_PROJECTS. */
export const STORED_PROJECT_MILESTONES: {
  slug: string;
  occurredOn: string;
  title: string;
  body: string;
  sourceUrl: string;
  sourceLabel: string;
}[] = [
  {
    slug: "gilbert-road-tract",
    occurredOn: "2026-09-08",
    title: "County pauses medium and large data centers",
    body: "Putnam commissioners adopted Ordinance 2026-014, a temporary moratorium on medium- and large-scale data centers. The Palatka Daily News reports that it covers data centers of 5 megawatts and up and runs until at least August 30, 2027.",
    sourceUrl:
      "https://www.palatkadailynews.com/articles/local-news/temporary-data-center-ban-enacted-after-2nd-approval/",
    sourceLabel: "Palatka Daily News, September 2026",
  },
  {
    slug: "palatka-riverfront-infill",
    occurredOn: "2026-06-11",
    title: "City approves an eight-parcel downtown plan",
    body: "The City Commission adopted Ordinance 2026-28, a planned development for parcels at 201, 211, 225, 229, 300 and 320 St. Johns Avenue, 301 Reid Street and a corner lot at 2nd Street. It describes hotel rooms, restaurants and event space, including renovation of the James Hotel. No homes were proposed.",
    sourceUrl: "https://palatkafl.portal.civicclerk.com/event/1427/files",
    sourceLabel: "City Commission packet, June 11, 2026 (vote recorded in the July 23 packet)",
  },
  {
    slug: "palatka-riverfront-infill",
    occurredOn: "2026-11-03",
    title: "Planning Board postpones the Downtown/Newtown historic district",
    body: "The board voted to continue case 26-18 so the legal description could be reviewed. The district would sit between the existing North and South historic districts and use the same design review. The case returned on the December 1 agenda, and no result is posted. The City Commission would still need to hold two hearings.",
    sourceUrl: "https://palatkafl.portal.civicclerk.com/event/1493/files",
    sourceLabel: "November 3 minutes, in the December 1 Planning Board packet",
  },
  {
    slug: "palatka-riverfront-infill",
    occurredOn: "2026-11-05",
    title: "New home design approved at 506 Kirby Street",
    body: "The Historic Preservation Board approved a new single-family home and a detached art studio with a guest apartment above it. The owner must choose exterior colors from the City’s approved palette. This is design approval, not a building permit.",
    sourceUrl: "https://palatkafl.portal.civicclerk.com/event/1492/files",
    sourceLabel: "November 5 minutes, in the December 3 Historic Preservation Board packet",
  },
  {
    slug: "palatka-riverfront-infill",
    occurredOn: "2026-11-13",
    title: "Preservation board backs the Downtown/Newtown historic district 5-1",
    body: "The Historic Preservation Board voted 5-1 to recommend the district to the City Commission. Some property owners raised concerns about notice, restrictions and the cost of redevelopment. This is a recommendation, not a final decision.",
    sourceUrl:
      "https://citizenportal.ai/articles/12106481/florida/putnam-county/palatka/palatka-preservation-board-backs-proposed-downtown-newtown-historic-district",
    sourceLabel: "Citizen Portal record of the November 13 meeting",
  },
];
