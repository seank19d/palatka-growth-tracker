import type { GuidePage } from "@/lib/types";
import { HOMESTEAD_SHORT } from "./homestead";
import { CLAY, FPL } from "./utility-contacts";
import { WATER_PAUSE_SHORT } from "./water-pause";

/** Change updatedAt only when that guide's own text changes. Readers and the sitemap see it as the page date. */
export const SEED_GUIDES: (Omit<GuidePage, "lastRefreshedAt"> & { updatedAt: string })[] = [
  {
    slug: "moving-checklist",
    updatedAt: "2026-12-30T12:00:00.000Z",
    title: "Moving to Palatka & East Palatka checklist",
    navLabel: "Moving checklist",
    excerpt:
      "A practical sequence for people actually relocating — not a brochure. Utilities, schools, insurance, and the first two weeks.",
    affiliateCategory: "moving",
    sortOrder: 1,
    sections: [
      {
        callout: {
          title: "The truck is a different list",
          body: "Boxes, tape, and the first night are on the moving list on this site. This checklist is the calls — appraiser, schools, electric — before the keys.",
        },
      },
      {
        heading: "Eight weeks out",
        paragraphs: [
          "Decide whether you are buying in Palatka city limits, unincorporated East Palatka, or further out in Putnam County. Those three choices change your water, sewer, trash, school assignment, and flood story. A listing photo of “Palatka” is not a legal address.",
          "Get a Florida insurance quote early. Carriers and premiums move. Wind-mitigation inspections and elevation certificates take time. Do not wait until the week of closing.",
        ],
        list: [
          "Confirm the parcel’s city vs unincorporated status with the Putnam County Property Appraiser.",
          "Pull a FEMA flood map for the exact parcel, not the neighborhood name.",
          "If you have kids, use Putnam County School District’s locator — not a Facebook group.",
          "Ask the title company about outstanding assessments or PUD bonds on new construction.",
        ],
      },
      {
        heading: "Four weeks out",
        paragraphs: [
          "Start utility connects before the truck rolls. Clay Electric and FPL both operate here; the wrong call center cannot start the other company’s service. For internet, Spectrum coverage is decent in town and uneven in rural pockets — have a Starlink or hotspot fallback if you work remotely from a dirt-road lot.",
        ],
        list: [
          "Electric: Clay Electric (Palatka district) or FPL — look up the address.",
          "Water/sewer: City of Palatka, a county system, or well/septic.",
          "Trash: county franchise (often Gottago in Putnam) or city sanitation.",
          "Change of address with USPS, banks, and Florida DHSMV if you are coming from out of state.",
        ],
      },
      {
        heading: "The week you arrive",
        paragraphs: [
          "Florida summers are hot and wet. Unpack beds, window coverings, and the kitchen before decorative boxes. If the house has been vacant, run the A/C, check for moisture in closets, and flush every trap.",
          "Register vehicles and update your driver license within the Florida window if you are becoming a resident. Putnam County Tax Collector handles plates.",
        ],
        list: [
          "Photograph the meter, A/C model, well equipment, and any builder punch-list items the first morning.",
          HOMESTEAD_SHORT,
          "Find the nearest grocery (Publix and Walmart in Palatka) and the hospital (HCA Florida Putnam Hospital on Zeagler Drive).",
          "Put hurricane season on the calendar if you arrive between June and November.",
        ],
      },
      {
        heading: "What this checklist is not",
        paragraphs: [
          "It is not a promise that Alford Farms, or any other pipeline project, will be ready when your lease ends. Match your move date to a house that exists.",
        ],
      },
    ],
  },
  {
    slug: "utilities",
    updatedAt: "2026-12-28T12:00:00.000Z",
    title: "Clay Electric and FPL in Palatka, FL",
    navLabel: "Utilities",
    excerpt:
      "Two companies supply power in Palatka and East Palatka, and the street decides which one you have. Here are both sets of numbers, plus what to expect for water, sewer, gas, trash and internet.",
    affiliateCategory: "home-setup",
    sortOrder: 2,
    sections: [
      {
        heading: "Which electric company serves your address?",
        paragraphs: [
          "Clay Electric Cooperative and Florida Power & Light both serve Putnam County, and an East Palatka lot can be on either one. You don’t get to choose. The street is already assigned.",
        ],
        list: [
          "Ask the seller, landlord or builder for a recent electric bill for the address.",
          "No bill? Call either company with the exact street address and ask whether it serves that home.",
          "The Florida Public Service Commission has a statewide map of utility territories. Use it as a guide, then confirm by phone.",
        ],
        callout: {
          title: "A co-op and a power company",
          body: "Clay Electric is owned by its members. You pay a $5 membership fee and earn capital credits, which the co-op can refund later. FPL is owned by investors.",
        },
      },
      {
        heading: "Water, sewer, well, septic",
        paragraphs: [
          `Inside the City of Palatka, expect municipal water and sewer — confirm with city utilities. ${WATER_PAUSE_SHORT} Unincorporated East Palatka and much of the county still rely on private wells and septic systems, especially on older lots and acreage.`,
          "New large PUDs like Alford Farms usually propose central water/wastewater as part of the engineering. That infrastructure is one of the reasons permitting takes a year or more after rezoning. Until the system is built and accepted, a lot on a plat is not a turn-key city tap.",
        ],
        list: [
          "City of Palatka utilities — palatka-fl.gov",
          "Putnam County Public Works / utilities staff for unincorporated systems",
          "SJRWMD for well and environmental permits on new development",
          "Have well water tested if you buy an existing rural home",
        ],
      },
      {
        heading: "Gas, trash, internet",
        paragraphs: [
          "Palatka Gas Authority serves parts of the city. Many homes, especially newer all-electric packages, have no gas. Do not assume a grill stub.",
          "Trash in unincorporated Putnam is typically a franchise hauler (Gottago of Putnam County is commonly listed). City residents follow Palatka sanitation rules.",
          "Internet: Spectrum is the default cable option in town. Rural addresses may see fixed wireless, DSL leftovers, or satellite. If your job needs upload, test the exact address — “Palatka has fiber” is not a coverage map.",
        ],
      },
    ],
  },
  {
    slug: "home-setup",
    updatedAt: "2026-09-07T12:00:00.000Z",
    title: "Palatka home setup: humidity, storms, and bugs",
    navLabel: "Home setup",
    excerpt:
      "First-week Palatka house setup: run the A/C, waterproof the mattresses, watch west glass, and treat standing water before you unpack.",
    affiliateCategory: "home-setup",
    sortOrder: 3,
    sections: [
      {
        callout: {
          title: "Storm season is June through November",
          body: "You can close in September and still sit through a hurricane the first month. The storm list on this site is water, lights, and who to call for the house you’re in.",
        },
      },
      {
        heading: "Climate first, furniture second",
        paragraphs: [
          "Palatka is humid subtropical. Interior moisture, west-facing glass, and afternoon storms will trash unprotected mattresses, cardboard, and particleboard. Deal with air, light, and water before the sectional.",
        ],
        list: [
          "Run A/C continuously the first week in a vacant house.",
          "Waterproof mattress protectors on every bed.",
          "A dehumidifier for interior closets if you see condensation.",
          "Window film or proper blinds on west glass — cheaper than fighting the compressor.",
        ],
      },
      {
        heading: "Outdoor living",
        paragraphs: [
          "Screened porch or lanai gets used here. Outdoor rugs, a ceiling fan rated for damp locations, and a grill get more use than a formal dining set. Check any PUD or HOA rules before you pour a patio.",
          "Screen the porch. Treat standing water. You are on the St. Johns, next to wetlands, and dusk is mosquito hour.",
        ],
      },
      {
        heading: "New construction vs old Florida house",
        paragraphs: [
          "New builder homes usually mean a warranty and HOA rules. Older Palatka cottages mean charm, maybe well/septic, and no warranty. Budget a tool kit and a licensed HVAC/electrical look on anything built before the 1990s.",
        ],
      },
    ],
  },
  {
    slug: "schools",
    updatedAt: "2026-08-28T12:00:00.000Z",
    title: "Palatka FL schools and Putnam County assignment",
    navLabel: "Schools",
    excerpt:
      "Putnam County School District assignment for Palatka and East Palatka. Verify the parcel — a PUD marketing map is not a school assignment.",
    affiliateCategory: null,
    sortOrder: 4,
    sections: [
      {
        callout: {
          title: "Verify the assignment",
          body: "Putnam County School District — putnamschools.org. Call the district with the parcel or street address. Do not use a builder map or a Facebook comment as the assignment.",
        },
      },
      {
        heading: "District",
        paragraphs: [
          "Public schools are Putnam County School District (putnamschools.org). Assignment is by address. East Palatka and Palatka are not always the same cluster; Interlachen and Crescent City are different high-school worlds entirely.",
        ],
        list: [
          "Palatka Jr.-Sr. High — the combined secondary campus in Palatka. Start time listed by the district around 9:00 a.m. for 2026–27 planning.",
          "Palatka Intermediate School",
          "William D. Moseley Elementary and other Palatka-area elementaries — confirm on the locator.",
          "Crescent City Jr.-Sr. High and Middleton-Burney Elementary serve the south county / Crescent City area.",
          "Children’s Reading Center Charter School is a district-listed charter option with different hours.",
        ],
      },
      {
        heading: "After high school",
        paragraphs: [
          "St. Johns River State College has a Palatka campus (the original campus). Dual enrollment and associate degrees are a real local path; Jacksonville and Gainesville universities are a drive, not a commute you make twice a day without planning.",
        ],
      },
      {
        callout: {
          title: "Do not trust marketing maps",
          body: "A new PUD will eventually publish a school assignment. Until the district says so in writing, assume nothing. Call the district with the parcel number.",
        },
      },
    ],
  },
  {
    slug: "healthcare",
    updatedAt: "2026-08-28T12:00:00.000Z",
    title: "Healthcare in Palatka and Putnam County",
    navLabel: "Healthcare",
    excerpt:
      "HCA Florida Putnam Hospital in Palatka, what people drive to Jacksonville or Gainesville for, and the rural-care tradeoff.",
    affiliateCategory: null,
    sortOrder: 5,
    sections: [
      {
        callout: {
          title: "Local hospital",
          body: "HCA Florida Putnam Hospital — 611 Zeagler Drive, Palatka · (386) 328-5711. About 99 beds. For many everyday emergencies this is the local facility.",
        },
      },
      {
        heading: "In Palatka",
        paragraphs: [
          "HCA Florida Putnam Hospital (formerly Putnam Community Medical Center) is the acute-care hospital in Palatka, 611 Zeagler Drive, about 99 beds, main number (386) 328-5711. For many everyday emergencies this is the local facility. For some specialties, people drive.",
        ],
      },
      {
        heading: "When people leave town",
        paragraphs: [
          "St. Augustine (Flagler Hospital / nearby specialists), Jacksonville (multiple systems), and Gainesville (UF Health) are the usual next rungs. That is a fact of Putnam County life, not a knock on the local hospital. If you have an established specialist relationship in one of those cities, factor drive time into where you buy.",
        ],
      },
      {
        heading: "Pharmacies and routine care",
        paragraphs: [
          "Palatka has the national pharmacy chains plus local clinics. Rural lots mean you should not be on the last day’s supply of a critical prescription. Transfer scripts before you move, not after the truck is empty.",
        ],
      },
    ],
  },
  {
    slug: "shopping",
    updatedAt: "2026-09-14T12:00:00.000Z",
    title: "Palatka shopping: Publix, Walmart, and the St. Augustine run",
    navLabel: "Shopping",
    excerpt:
      "Groceries and basics in town. What people still drive SR 207 to St. Augustine for. East Palatka isn’t a Target run yet — don’t budget this year’s errands around a site plan.",
    affiliateCategory: "home-setup",
    sortOrder: 6,
    sections: [
      {
        heading: "In town",
        paragraphs: [
          "Palatka covers groceries and basics: Publix, Walmart, and other national chains along the usual commercial corridors. Downtown Palatka has independent restaurants, the riverfront, and a historic brick core that is more evening-and-Saturday than a daily Target run.",
          "East Palatka’s SR 207 corridor is the growth edge. If Alford Farms’ commercial square footage is eventually built, that is where some of the new daily retail would land — eventually. Do not budget your 2026 errands around a site plan.",
        ],
      },
      {
        heading: "What people still leave for",
        paragraphs: [
          "Bigger retail, more restaurants, and some medical specialists pull toward St. Augustine (SR 207) and Jacksonville. That pattern is why East Palatka lots are in demand: you can live cheaper in Putnam and still reach St. Johns County jobs and stores. It is also why 207 traffic is a live local issue when large PUDs are discussed.",
        ],
      },
    ],
  },
  {
    slug: "outdoors",
    updatedAt: "2026-08-19T12:00:00.000Z",
    title: "Outdoors & recreation",
    navLabel: "Outdoors",
    excerpt: "The St. Johns River, Ravine Gardens, and the reason a lot of people pick this county.",
    affiliateCategory: "outdoor",
    sortOrder: 7,
    sections: [
      {
        heading: "The river is the point",
        paragraphs: [
          "Palatka sits on the St. Johns River, one of the few U.S. rivers that flows north. Downtown Palatka’s riverfront, boat ramps, and the Palatka Blueways are the local recreation backbone. East Palatka lots that back up to wetlands are pretty; they are also mosquitoes, drainage, and floodplain homework.",
        ],
      },
      {
        heading: "Parks and nearby public land",
        list: [
          "Ravine Gardens State Park — a real, unusual park inside Palatka; azaleas in season, steep ravines, a looping road.",
          "Palatka riverfront parks and the historic district for walking.",
          "Ocala National Forest is a west/southwest drive.",
          "Welaka, Satsuma, and the southern river towns for fishing and quieter water.",
        ],
      },
      {
        heading: "Weather",
        paragraphs: [
          "Summer is long, wet, and hot. Afternoon storms are routine. Hurricane season is June 1–November 30. Winters are mild with the occasional hard cold snap that Florida plumbing notices. If you are coming from New England, you will miss a real autumn and you will not miss ice scrapers.",
        ],
      },
    ],
  },
  {
    slug: "cost-of-living",
    updatedAt: "2026-12-30T12:00:00.000Z",
    title: "Moving to Palatka cost of living, utilities, and commute",
    navLabel: "Cost of living",
    excerpt:
      "Moving to Palatka: housing medians, Clay Electric vs FPL, well vs city, and the SR 207 commute. Insurance and flood are the fine print.",
    affiliateCategory: null,
    sortOrder: 8,
    sections: [
      {
        heading: "What homes cost in Putnam County",
        paragraphs: [
          "As of mid-2026, public dashboards do not agree on a single Putnam County median, because they measure different mixes. Typical-value products print near $220,000. Some sale-median prints for Palatka listings sit closer to $300,000. Redfin’s short-window county median around June 2026 came in near $309,000. Local recaps have also cited county-wide sale medians in the mid-$200,000s. The honest statement: Putnam is still inexpensive by Florida coastal standards, Palatka proper is not a $150,000 town anymore, and waterfront or newer homes pull the average up.",
          "East Palatka new construction, when it actually sells, will price like builder product in a cheaper county — not like a St. Augustine 32084 ZIP. That is the whole economic story of Alford Farms.",
        ],
      },
      {
        heading: "Property taxes drop for many homeowners in 2027",
        paragraphs: [
          `Florida voters approved a bigger homestead exemption in November 2026. For non-school taxes, it covers up to $150,000 of a main home’s assessed value in 2027 and up to $250,000 in 2028. People who move to Florida after December 31, 2026 start with a smaller one. ${HOMESTEAD_SHORT}`,
          "Don’t budget from the seller’s old tax bill. A home is generally reassessed after it sells, and the seller’s exemption does not pass to you.",
        ],
      },
      {
        heading: "The costs people forget",
        list: [
          "Florida homeowners insurance — shop early; it can rival a second car payment on older or flood-exposed houses.",
          "Flood insurance if the parcel needs it.",
          "Well pumps, septic pumping, and lawn on acreage.",
          "Commute fuel on SR 207 if your job is in St. Augustine or Jacksonville.",
          "Higher summer electric bills; Clay Electric and FPL rates are public and not the cheapest thing in your budget.",
        ],
      },
      {
        heading: "Utilities: Clay Electric vs FPL, city vs well",
        paragraphs: [
          `Clay Electric Cooperative and FPL both serve Putnam. Territory follows the power line on the parcel, not the word “Palatka” on the listing. Call Clay Electric at ${CLAY.phone} (outages ${CLAY.outage}) or FPL at ${FPL.phone} with the street — the wrong call center cannot start the other company’s service.`,
          `Inside the City of Palatka, expect municipal water and sewer (confirm with city utilities). ${WATER_PAUSE_SHORT} Unincorporated East Palatka and a lot of the county still run private wells and septic. That changes the first-week list: drinking water you can carry, a test kit, and a long hose. See the utilities guide and the well list on this site.`,
        ],
      },
      {
        heading: "Commute: SR 207, US-17, and what “45 minutes” really means",
        paragraphs: [
          "Palatka sits on the St. Johns River in Putnam County. Jacksonville is roughly 45–60 minutes north via US-17 depending on traffic; St. Augustine is about an hour east via SR 207; Gainesville is longer west. If your job is in St. Johns or Duval, budget fuel and leave time — SR 207 is also the corridor every East Palatka PUD (including Alford Farms) will dump onto.",
          "Drive the actual street at 7:30 a.m. and 5:30 p.m. before you write an offer. “Moving to Palatka” in a group chat often means “cheaper house in Putnam,” not downtown 2nd Street.",
        ],
      },
      {
        heading: "Compared with nearby counties",
        paragraphs: [
          "St. Johns County (St. Augustine, Nocatee, World Golf Village) is the expensive neighbor. Clay County is mixed. Jacksonville/Duval depends on the neighborhood. Putnam’s pitch is land and a lower entry price in exchange for fewer restaurants, fewer specialists, and a real rural/small-city fabric. If that trade is not actually what you want, you will be unhappy here no matter what Alford Farms looks like on a rendering.",
        ],
      },
    ],
  },
  {
    slug: "homestead-exemption",
    updatedAt: "2026-12-30T12:00:00.000Z",
    title: "Putnam County homestead exemption: 2027 changes and how to file",
    navLabel: "Homestead exemption",
    excerpt:
      "Buying a main home in Putnam County can cut your property tax, and the savings grow in 2027. You have to apply, and the deadline is March 1.",
    affiliateCategory: null,
    sortOrder: 9,
    sections: [
      {
        heading: "What changes in 2027",
        paragraphs: [
          "Florida voters approved Amendment 3 on November 3, 2026. It takes effect January 1, 2027 and first applies to 2027 property taxes. These amounts come off your home’s assessed value before the tax is figured.",
        ],
        list: [
          "Non-school taxes, 2027: up to $150,000.",
          "Non-school taxes, 2028: up to $250,000, then adjusted for inflation.",
          "School taxes: $25,000, the same as before.",
        ],
        callout: {
          title: "New to Florida?",
          body: "The larger amounts are for people whose permanent home was in Florida as of December 31, 2026. If you move here later, you start with up to $50,000 for non-school taxes.",
        },
      },
      {
        heading: "Who can file",
        list: [
          "Your name is on the property.",
          "You are a permanent Florida resident.",
          "The home was your main home on January 1 of the tax year.",
        ],
      },
      {
        heading: "What to bring",
        paragraphs: [
          "If you are married and both live in the home, bring these for both of you, even if only one name is on the deed.",
        ],
        list: [
          "A Florida driver license or ID card with the new address.",
          "A Florida vehicle registration with the new address.",
          "A Putnam County voter card, if you are registered.",
          "Social Security numbers, dates of birth, and the dates you bought and moved in.",
          "For a mobile home, proof that you own both the home and the land.",
        ],
      },
      {
        heading: "New homes and homes on rented lots",
        paragraphs: [
          "With a new home, the move-in date matters more than the contract date. A home you move into in February 2027 was not your main home on January 1, so your first homestead year would be 2028.",
          "If you own the home but rent the lot, as at Silver Bay, ask the Property Appraiser how the exemption works before you count on it.",
        ],
      },
    ],
  },
  {
    slug: "local-tips",
    updatedAt: "2026-08-21T12:00:00.000Z",
    title: "Local tips for new residents",
    navLabel: "Local tips",
    excerpt: "Small, practical things that do not show up on a builder brochure.",
    affiliateCategory: "outdoor",
    sortOrder: 10,
    sections: [
      {
        heading: "Names on a map are not the same place",
        paragraphs: [
          "Palatka, East Palatka, Interlachen, Crescent City, Welaka, Satsuma, Florahome, and Melrose-adjacent Putnam are different daily lives. “Moving to Palatka” in a group chat often means “I found a cheaper house in Putnam.” Drive the actual street at 7:30 a.m. and 5:30 p.m. before you write an offer.",
        ],
      },
      {
        heading: "SR 207 is the commute — and the PUD road",
        paragraphs: [
          "SR 207 is the reason East Palatka is in play for people who work toward St. Augustine. It is also the road every large PUD will dump onto. County hearings about Alford Farms were, in part, hearings about that road. Budget time, not just miles.",
        ],
      },
      {
        heading: "River weather and bugs",
        paragraphs: [
          "Keep a simple storm plan, even in a new house: water, radio, documents, pet crate. The river makes beautiful evenings and aggressive mosquitoes. Screened porches are not a luxury finish here.",
        ],
      },
      {
        heading: "How to use this site",
        paragraphs: [
          "Watch the Alford Farms page for permit and plat milestones, not for floor-plan gossip. If a new PUD name appears in county agendas, it should show up here as a draft or a What’s New item. If this site and a sales agent disagree, ask for the ordinance number.",
        ],
      },
    ],
  },
];
