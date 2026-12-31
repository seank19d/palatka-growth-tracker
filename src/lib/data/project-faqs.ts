import { COLLECTION_NOW } from "./collection-homes";
import { CALENDAR_CHECKED } from "./county-calendar";
import { NOBLES_CHECKED } from "./nobles-crossing";

export const PROJECT_FAQS: Record<string, Array<{ question: string; answer: string }>> = {
  "alford-farms": [
    {
      question: "Is Alford Farms approved?",
      answer:
        "Yes, as a land-use change. Putnam County adopted Ordinance 2024-017 on August 13, 2024, rezoning about 165 acres on SR 207 / Alford Road in East Palatka from Agriculture to PUD (case PUD24-000004). Approval of a PUD is not a recorded plat, a building permit, or a sales opening.",
    },
    {
      question: "When will Alford Farms homes be available in East Palatka?",
      answer:
        "No public sales date is in the file. SJRWMD issued environmental resource permit IND-107-224892-1 on November 25, 2025, approved transfer 224892-3 on September 15, 2026, and issued amenity-center permit 224892-2 on September 23, 2026. Until a plat is recorded, that is not inventory and not a sales opening.",
    },
    {
      question: "How many homes will be built at Alford Farms?",
      answer:
        "Rezoning materials described up to 700 single-family homes plus about 60,000 square feet of commercial space. Later engineering documents describe a 559-lot layout. The drop is normal as wetlands, setbacks, and infrastructure are designed. Neither number is a closing calendar.",
    },
    {
      question: "Is D.R. Horton building Alford Farms in East Palatka?",
      answer:
        "County filings name D.R. Horton, Inc. as an agent. That is not the same as a published Horton community with prices and a model home. Confirm on Horton’s own site and against the county file before planning a purchase around this name.",
    },
    {
      question: "What is Putnam case PUD24-000004?",
      answer:
        "That’s the county rezoning case for Alford Farms. Putnam adopted Ordinance 2024-017 on August 13, 2024, changing about 165 acres on SR 207 / Alford Road from Agriculture to PUD. A PUD case number is not a recorded plat or a sales opening.",
    },
    {
      question: "Is construction underway at Alford Farms?",
      answer:
        "Public records reviewed here show an issued SJRWMD environmental resource permit (later transferred), an amenity-center permit, and county PUD entitlement — not a finished plat or a public home-sale opening. An ERP is not proof of home construction. Land-clearing talk on social media is not a substitute for a recorded plat or a building permit.",
    },
    {
      question: "Where is Alford Farms in East Palatka?",
      answer:
        "Along the SR 207 corridor at Alford Road in unincorporated East Palatka, Putnam County, Florida — the St. Augustine-facing side of the river, not downtown Palatka.",
    },
    {
      question: "Is there a flood map change at Alford Farms?",
      answer:
        "Putnam County has publicly noticed a proposed flood map revision for the Alford Farms area affecting Flood Insurance Rate Map panel 12107C0212C (south of SR 207, east of Cabbage Patch Road). The notice describes establishing base flood elevations and possible Special Flood Hazard Area changes. That is not a sales opening and is not a final map until FEMA/county process completes. Review materials at the Putnam County Building Division and check the exact lot on the official flood map before you buy or insure.",
    },
  ],
  "collection-at-palatka": [
    {
      question: "Are there new construction homes for sale in Palatka right now?",
      answer:
        `${COLLECTION_NOW} Nobles Crossing still shows plan asks from about $304,990 but also showed a sold-out / new-releases banner — verify live inventory. Both differ from Alford Farms in East Palatka, which has an issued SJRWMD ERP but no recorded plat and is not selling lots.`,
    },
    {
      question: "Who builds The Collection at Palatka?",
      answer:
        "Century Complete, the value line of Century Communities. The builder lists a sales address at 2706 Cecille Ave, Palatka, FL 32177, with three one-story floor plans (about 1,114–1,290 square feet). Verify live on the builder page.",
    },
  ],

  "nobles-crossing": [
    {
      question: "Is Nobles Crossing selling homes in Palatka?",
      answer:
        `Century Complete still publishes Nobles Crossing as a Palatka community with plans from about $304,990 (directions address 157 Newcastle Road). A ${NOBLES_CHECKED} builder-page check still showed “Sold Out / New Releases Coming Soon,” so treat current move-in inventory as unconfirmed until you verify on the builder site.`,
    },
    {
      question: "Could more homes be built at Nobles Crossing?",
      answer:
        "Possibly. A November 21, 2025 SJRWMD permit (97645-3) released Lots 2 and 3 from a conservation easement so they can be built on, and split the old recreation area into Lots 26 and 27. The permit does not show that any of those lots are for sale.",
    },
    {
      question: "Who builds Nobles Crossing?",
      answer:
        "Century Complete, the value line of Century Communities — the same builder brand as The Collection at Palatka. The two communities are different sites: Nobles Crossing at 157 Newcastle Road, The Collection with a Cecille Ave / Carr Street footprint.",
    },
    {
      question: "Is Nobles Crossing the same as Alford Farms?",
      answer:
        "No. Nobles Crossing is in Palatka (Century Complete). Alford Farms is a large East Palatka PUD on SR 207 with an issued SJRWMD ERP, no recorded plat yet, and not a public sales opening.",
    },
  ],

  "b-and-r-east-palatka-pud": [
    {
      question: "Is PUD26-000006 the same as Alford Farms?",
      answer:
        "No. Alford Farms is PUD24-000004 on SR 207 / Alford Road. PUD26-000006 is a separate BNR Palatka LLC / D.R. Horton (agent) case on about 55.5 acres at Putnam County Blvd / East River Road. Planning Commission recommended a 160-unit cap on November 4, 2026; Dec 8, 2026 BOCC continued first reading under draft Ordinance 2026-022 to Jan 22, 2027 — not a final adoption here.",
    },
    {
      question: "Is the BNR / Horton East Palatka PUD selling yet?",
      answer:
        "No. As of the December 2026 review on this site, it is a rezoning case in the county file (BOCC continued first reading from Dec 8 to Jan 22, 2027) — not a recorded plat and not a sales opening.",
    },
    {
      question: "Is it 160 homes or 189?",
      answer:
        "Planning Commission recommended a 160-unit maximum. At the Dec 8 BOCC hearing Horton asked for up to 165 homes / 4,500 sq ft lots; staff materials also discuss an applicant desire for up to 189 fee-simple site-built homes. Treat 165 and 189 as discussion until a final ordinance confirms a number.",
    },
    {
      question: "When is the next county hearing on the BNR / Horton rezoning?",
      answer:
        `News reports say commissioners continued it to January 22, 2027, and an AI-generated record of the December 8 meeting gives a 9 a.m. start. As of ${CALENDAR_CHECKED} the county calendar lists no January 22 meeting. It shows regular commission meetings on January 12 and January 26, both at 9 a.m. Check the posted agenda or call the county before you go.`,
    },
    {
      question: "Does the BNR site already have a water management permit?",
      answer:
        "Yes, but for an earlier plan. SJRWMD issued permit 232741-1 (East River Estates) to BNR Palatka on January 15, 2026 for 160 residential rental lots on 40.5 acres. The District file shows no later permit for the single-family request now before the county.",
    },
  ],

  "davis-park": [
    {
      question: "Are Davis Park homes for sale?",
      answer:
        "Not in the records checked on December 24, 2026. The file shows a recorded plat, a November 2, 2026 SJRWMD stormwater permit and state DEP construction stormwater coverage effective June 14, 2026. It does not show prices, a model home or a builder sales page.",
    },
    {
      question: "How many homes are planned at Davis Park?",
      answer:
        "The SJRWMD staff report describes 55 single-family lots on 13.39 acres. Putnam County’s 2023 vesting resolution allows up to 59 lots in the same part of the old plat, so 55 is the current design and 59 is the county ceiling.",
    },
  ],

  "mclaury-cove": [
    {
      question: "Can I buy a home at McLaury Cove yet?",
      answer:
        "No homes there turned up for sale as of December 28, 2026. The City lists the project as under construction, and county parcel records show no buildings on the Phase 1 lots. In July 2026 Forestar was offering the lots to homebuilders, not to the public.",
    },
    {
      question: "Is D.R. Horton building McLaury Cove?",
      answer:
        "We have not found a builder named for it. The developer is Forestar, which prepares lots and sells them to builders. D.R. Horton owned 62 percent of Forestar as of September 30, 2025, but that does not mean it will build here.",
    },
    {
      question: "How many homes are planned at McLaury Cove?",
      answer:
        "Phase 1 has 100 townhome lots, and the City approved up to 248 townhomes in all. Forestar says the second phase could be 148 more townhomes or up to 98 single-family homes. The City’s October 2026 project list says 268 units, which does not match the approval.",
    },
  ],

  "silver-bay": [
    {
      question: "How much does it cost to live at Silver Bay in Palatka?",
      answer:
        "An April 14, 2026 post on the community’s website puts homes at about $225,000 to $250,000 and lot rent at $550 to $650 a month. Water, sewer, electricity and home insurance are extra. Call 386-242-2488 for current prices.",
    },
    {
      question: "Do you own the land at Silver Bay?",
      answer:
        "No. You buy the home and rent the lot. The community says lot rent covers mowing, irrigation, the clubhouse, the pool and streetlights, and that it can rise each year with notice. Ask for the lot lease and the rules on increases before you sign.",
    },
    {
      question: "Is Silver Bay only for people 55 and older?",
      answer:
        "It is marketed as a 55+ community. Ask the office how the age rule applies to a younger spouse, family member or long-term guest.",
    },
  ],

  "st-johns-cottages": [
    {
      question: "Are St. Johns Cottages for sale?",
      answer:
        "No. They are rental homes. The community’s website offers leases of 12 to 24 months.",
    },
    {
      question: "How much is rent at St. Johns Cottages?",
      answer:
        "On December 28, 2026 the community’s website listed 1-bedroom homes from $1,399 a month, 2-bedroom homes from $1,699 and 3-bedroom homes from $1,999. Utilities and some fees are extra. Rents change often, so confirm with the leasing office at 386-866-8219.",
    },
  ],

  "sherwood-landing": [
    {
      question: "Are homes for sale at Sherwood Landing?",
      answer:
        "No. The City lists the project in permitting, with completion in 2027. We found no builder, prices or stormwater permit for it as of December 28, 2026.",
    },
    {
      question: "How many homes are planned at Sherwood Landing?",
      answer:
        "Up to 78. The plan described when the City approved the site in August 2025 was 61 single-family homes, and the agreement allows as many as 78 lots. The first proposal was 128 townhomes.",
    },
    {
      question: "Is Sherwood Landing close to the airport?",
      answer:
        "Yes. The site is next to the Palatka Municipal Airport. The City’s staff report called for a recorded easement protecting the City from noise complaints by future residents, so ask to see it before you buy.",
    },
  ],

  "stella-oaks": [
    {
      question: "Are homes for sale at Stella Oaks?",
      answer:
        "No. The city’s records name no builder, prices or opening date as of December 30, 2026. It still needs utility funding and a stormwater permit.",
    },
    {
      question: "How many homes are planned on Cherry Street in Crescent City?",
      answer:
        "About 13. A March 2025 letter from the water district describes 13 lots, and the city manager’s reports say 13 new homes. The final count will be on the recorded plat, the official map of the lots.",
    },
    {
      question: "What is holding up Stella Oaks?",
      answer:
        "Money for utility lines. The city planner called the unfunded utility extension the main obstacle in November 2026. The city is asking the state for $400,000 for a Cherry Street sewer line in 2027–28. Its $575,000 request for the year before was not funded. The water district also said in March 2025 that the project needs a permit, and we found none on file as of December 30, 2026.",
    },
  ],

  "cypress-landing": [
    {
      question: "Is Cypress Landing approved?",
      answer:
        "Partly. The City Commission approved townhome zoning for the site on March 27, 2025 (Ordinances 2025-1 and 2025-2). The SJRWMD stormwater permit (239494-2) has not been issued. SJRWMD still listed the application as pending on December 28, 2026. The City’s October 2026 project list shows the plat still under review.",
    },
    {
      question: "What would be built at Cypress Landing?",
      answer:
        "Townhomes on 4.23 acres southwest of St. Johns Avenue and Zeagler Drive. The City approved the zoning on a plan for 68 townhomes. The later stormwater application describes 64 lots, so the final number is not settled.",
    },
    {
      question: "Would the City water pause affect Cypress Landing?",
      answer:
        "It could. The site is inside the City of Palatka, and Ordinance 2026-47 would pause new City water commitments if it is adopted on second reading. Projects with a valid written City water commitment are exempt. The records checked here do not show whether Cypress Landing has one.",
    },
  ],

  "fulwood-wright-east-river": [
    {
      question: "Is PUD26-000003 the same as PUD26-000006?",
      answer:
        "No. PUD26-000003 is Fullwood Wright Properties on about 175 acres along East River Road / Fulwood Road (old River Bend Estates area). PUD26-000006 is BNR / Horton nearer Putnam County Blvd. Different applicants and acreages.",
    },
    {
      question: "Are Fullwood Wright / East River Road homes for sale?",
      answer:
        "No. Dec 9, 2026 Planning Commission unanimously recommended denial — that is advisory; BOCC decides later. Not a recorded plat or sales opening. Staff draft unit maxima are not confirmed entitlements.",
    },
  ],

  "beverlys-crossing": [
    {
      question: "Is Beverly's Crossing the same as The Collection or Nobles Crossing?",
      answer:
        "No. Collection and Nobles Crossing are Century Complete communities on the builder site — Collection is listed as selling; Nobles recently showed a sold-out / new-releases banner, so confirm inventory live. Beverly's Crossing is a separate 16-lot subdivision of custom-built homes on Peniel Church Road, with its own homeowners' association on Sunbiz (N25000010683).",
    },
    {
      question: "Are Beverly's Crossing homes for sale?",
      answer:
        "Two listings were active on December 26, 2026, at 263 and 267 Peniel Church Rd, each at $385,000. They are custom build packages, so that is a starting price for a home still to be built. Ask the listing agent what the price includes, and about water and septic, before you sign. This site is not a brokerage.",
    },
  ],

  "fairway-estates": [
    {
      question: "Are Fairway Estates homes for sale?",
      answer:
        "None turned up in this check on December 26, 2026. The final plat is recorded, but county parcel records show no building on any of the six lots. A recorded plat is not the same as homes listed for sale.",
    },
    {
      question: "How many homes are planned at Fairway Estates?",
      answer:
        "Six. City Resolution 2025-R-32 and the City staff report both describe six single-family lots, at Moseley Avenue and Edgemoor Street.",
    },
    {
      question: "Is Fairway Estates the same as Fairway Crossing?",
      answer:
        "No. The plat and City files are all for Fairway Estates, which was first filed as Moseley Heights. No clerk or City meeting record turned up under the name Fairway Crossing.",
    },
    {
      question: "Who is the builder named in city files?",
      answer:
        "Covenant docs in the March 27, 2025 City Commission packet name A&M Home Builders, LLC.",
    },
  ],
  "american-gardens": [
    {
      question: "How many homes are in American Gardens?",
      answer:
        "County parcel records checked December 27, 2026 show 194 parcels. The county classes 91 as mobile homes and 36 as single-family homes, 127 in all. Another 37 are vacant, and the rest include farm, church and business property.",
    },
    {
      question: "Is American Gardens a new-construction community?",
      answer:
        "No. It is an existing neighborhood of large lots, with a median size of 2.35 acres. For new subdivisions in East Palatka, see Alford Farms and the East River Road files, none of which is selling homes yet.",
    },
  ],
  "interlachen-lakes": [
    {
      question: "Is Interlachen Lakes Estates built out?",
      answer:
        "No. County parcel records checked December 27, 2026 class 13,818 of its 17,990 parcels as vacant. That does not mean those lots are for sale or ready to build on.",
    },
    {
      question: "Can I build on a lot in Interlachen Lakes Estates?",
      answer:
        "It depends on the lot. Before you buy, give Putnam County Planning and Zoning the parcel number and ask about zoning, road access, water, septic and flood rules. Most lots are small, with a median of 0.23 acre, so ask whether one lot is enough.",
    },
  ],
  "palatka-riverfront-infill": [
    {
      question: "Are apartments or condos planned in downtown Palatka?",
      answer:
        "None turned up in the City records checked December 29, 2026. The eight-parcel plan approved June 11 (Ordinance 2026-28) covers hotel rooms, restaurants and event space. The staff report said homes were possible later but none were proposed.",
    },
    {
      question: "Can I build a new house in Palatka’s historic districts?",
      answer:
        "Yes, with design approval from the Historic Preservation Board as well as the usual permits. On November 5, 2026 the board approved a new single-family home at 506 Kirby Street, on the condition that its exterior colors come from the City’s approved palette.",
    },
    {
      question: "Is downtown Palatka becoming a historic district?",
      answer:
        "It is proposed, not adopted. The Downtown/Newtown district would cover about 74 acres between the existing North and South historic districts and use the same design review. The Historic Preservation Board voted 5-1 on November 13, 2026 to recommend it. The Planning Board postponed it on November 3 and had it on the December 1 agenda, but no result is posted. A printed notice set City Commission hearings for November 12 and December 10, yet the ordinance (2026-44) was on neither agenda.",
    },
  ],
  "gilbert-road-tract": [
    {
      question: "Is a data center coming to Gilbert Road?",
      answer:
        "None is approved. The Palatka Daily News reported in April 2026 that no data-center application had been filed for the land. On September 8, 2026 the county adopted Ordinance 2026-014, a temporary moratorium on medium- and large-scale data centers. The paper reports that it covers data centers of 5 megawatts and up and runs until at least August 30, 2027.",
    },
    {
      question: "Are homes planned on Gilbert Road?",
      answer:
        "No housing request turned up in the county files. The pending county request, CPA26-000004 and REZ26-000013, covers 220.97 acres for expanding the county wastewater plant. The public hearing on the rezoning is January 12, 2027 at 9 a.m., at 2509 Crill Avenue, Suite 100, in Palatka.",
    },
  ],

  "east-river-road": [
    {
      question: "Is D.R. Horton building on East River Road?",
      answer:
        "The Horton / Putnam County Blvd corridor is published as PUD26-000006 (BNR Palatka LLC / D.R. Horton agent). Staff materials discuss up to 189 site-built homes; Planning Commission recommended a 160-unit cap; Dec 8 BOCC continued first reading to Jan 22, 2027. Separately, PUD26-000003 (Fullwood Wright) is a different East River Road / Fulwood Road filing — Dec 9 Planning recommended denial (BOCC decides). Neither is selling here.",
    },
    {
      question: "What happened to East River Ranch?",
      answer:
        "It was withdrawn. Forestar had applied to SJRWMD (114405-5) for a 51.94-acre subdivision on East River Road. In February 2026 its consultant told the District that Forestar had decided to end the project, and the District confirmed the withdrawal.",
    },
  ],
};
