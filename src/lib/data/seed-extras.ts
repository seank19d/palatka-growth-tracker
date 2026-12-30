import { COLLECTION_NOW } from "./collection-homes";
import { APPRAISER, HOMESTEAD_SHORT } from "./homestead";
import { CLAY, FPL } from "./utility-contacts";
import { WATER_PAUSE_SHORT } from "./water-pause";

export const SEED_PRODUCTS: {
  asin: string | null;
  title: string;
  category: string;
  blurb: string;
  searchQuery: string;
  sortOrder: number;
}[] = [
  {
    asin: "B00QSON6X0",
    title: "Heavy-duty moving boxes",
    category: "moving",
    blurb: "Florida humidity and a long I-95 day will crush bargain cartons. Use real moving boxes.",
    searchQuery: "Bankers Box SmoothMove small moving boxes 15 pack",
    sortOrder: 1,
  },
  {
    asin: "B000087KUA",
    title: "Packing tape (multi-pack)",
    category: "moving",
    blurb: "Cheap tape fails in heat. Get a name-brand multi-pack and extra dispensers.",
    searchQuery: "Scotch 3850 heavy duty packing tape 6 pack",
    sortOrder: 2,
  },
  {
    asin: "B000069EYA",
    title: "First-aid kit",
    category: "moving",
    blurb: "For the truck, the first night, and the junk-drawer gap before you unpack.",
    searchQuery: "First Aid Only 298 piece all purpose first aid kit",
    sortOrder: 3,
  },
  {
    asin: "B0CYFJL7QR",
    title: "Basic home tool kit",
    category: "tools",
    blurb: "New construction and 1940s cottages both need a driver, level, tape, and hammer on day one.",
    searchQuery: "CRAFTSMAN 102 piece home and car tool kit",
    sortOrder: 4,
  },
  {
    asin: "B003PWNH4Q",
    title: "Mattress protector (waterproof)",
    category: "home-setup",
    blurb: "Humidity, spills, and Florida pests. Put one on every bed before the first night.",
    searchQuery: "SafeRest waterproof queen mattress protector",
    sortOrder: 5,
  },
  {
    asin: "B073VBWKJZ",
    title: "Dehumidifier",
    category: "home-setup",
    blurb: "Closets and interior rooms will sweat in summer if the A/C is undersized or you are between systems.",
    searchQuery: "hOmeLabs 50 pint dehumidifier basement",
    sortOrder: 6,
  },
  {
    asin: "B000E5WAUO",
    title: "Box fan / air circulator",
    category: "home-setup",
    blurb: "Useful during move-in, storms, and the week you wait on an A/C appointment.",
    searchQuery: "Vornado 630 medium air circulator fan",
    sortOrder: 7,
  },
  {
    asin: "B00520874Y",
    title: "Outdoor all-weather rug",
    category: "outdoor",
    blurb: "Screened porch or lanai. Start with a washable outdoor rug.",
    searchQuery: "nuLOOM indoor outdoor rug 5x7 patio",
    sortOrder: 8,
  },
  {
    asin: "B00RFXS1Z6",
    title: "Gas or charcoal grill",
    category: "outdoor",
    blurb: "Most East Palatka lots have the space. Check HOA/PUD rules before you pour a patio.",
    searchQuery: "Weber Q1200 portable propane grill",
    sortOrder: 9,
  },
  {
    asin: "B003TFE7ZM",
    title: "Garden hose and nozzle",
    category: "outdoor",
    blurb: "New sod, well water, and sandy soil. A long hose is not overkill.",
    searchQuery: "Flexzilla 50 foot 5/8 garden hose",
    sortOrder: 10,
  },
  {
    asin: "B00DJPPLU2",
    title: "Hurricane supply kit",
    category: "home-setup",
    blurb: "Season runs June through November. Water, radio, batteries, and a plan beat last-minute stores.",
    searchQuery: "Ready America 70286 Hurricane Emergency Kit 2 person",
    sortOrder: 11,
  },
  {
    asin: "B015QIC1PW",
    title: "NOAA weather radio",
    category: "storm",
    blurb: "County weather alerts when the phone's dead or Clay Electric and FPL take the lines down. Crank or battery — charge it before a named storm.",
    searchQuery: "Midland ER310 emergency crank NOAA weather radio",
    sortOrder: 38,
  },
  {
    asin: "B099FJYD9S",
    title: "LED flashlights and lanterns",
    category: "home-setup",
    blurb: "Clay Electric and FPL are usually reliable. Storms still take trees down on the lines out of town.",
    searchQuery: "Energizer LED camping lantern battery",
    sortOrder: 12,
  },
  {
    asin: "B09WZJ81JQ",
    title: "Mosquito treatment for yards",
    category: "outdoor",
    blurb: "River and wetlands. Treat the yard before dusk if you’re sitting outside.",
    searchQuery: "Cutter Backyard Bug Control spray concentrate mosquitoes",
    sortOrder: 13,
  },
  {
    asin: "B000KKM8EG",
    title: "Window solar film",
    category: "home-setup",
    blurb: "West-facing rooms on new construction can cook. Film is cheaper than fighting the A/C.",
    searchQuery: "Gila Heat Control Platinum window film 36 inch",
    sortOrder: 14,
  },
  {
    asin: "B082TMBYR6",
    title: "Portable power station",
    category: "storm",
    blurb: "Keeps phones, a lamp, and a small fridge going for a few hours. Charge it before the weather turns.",
    searchQuery: "Jackery Explorer 300 portable power station",
    sortOrder: 15,
  },
  {
    asin: "B001QC31G6",
    title: "Drinking water containers",
    category: "storm",
    blurb: "Well pumps need power, and city water can lose pressure. Store some you can actually carry.",
    searchQuery: "Reliance Aqua-Tainer 7 gallon water container",
    sortOrder: 16,
  },
  {
    asin: "B00VGWPR5E",
    title: "Carbon monoxide detector",
    category: "storm",
    blurb: "If you run a generator, put the detector in the house. Never run a generator in the garage.",
    searchQuery: "First Alert battery carbon monoxide detector",
    sortOrder: 17,
  },
  {
    asin: "B0009ON12G",
    title: "Heavy-duty extension cord",
    category: "storm",
    blurb: "Outdoor-rated, 12-gauge, long enough to keep a generator away from windows.",
    searchQuery: "Yellow Jacket 50 foot 12 gauge outdoor extension cord",
    sortOrder: 18,
  },
  {
    asin: "B0895439SG",
    title: "Well water test kit",
    category: "storm",
    blurb: "After floodwater around a wellhead, get the well tested before you drink it.",
    searchQuery: "Safe Home well drinking water test kit",
    sortOrder: 19,
  },
  {
    asin: "B00MNV8E0C",
    title: "AA batteries (bulk)",
    category: "storm",
    blurb: "For radios, lanterns, and detectors. Buy them now. They sell out when a storm is on the map.",
    searchQuery: "Amazon Basics AA batteries 48 pack",
    sortOrder: 20,
  },
  {
    asin: "B003KZSO7S",
    title: "Cooler",
    category: "storm",
    blurb: "If the power is out overnight, this holds the food. Get ice while the station still has it.",
    searchQuery: "Igloo MaxCold 50 quart cooler",
    sortOrder: 21,
  },
  {
    asin: "B07DRQS4RN",
    title: "Heavy-duty tarp",
    category: "storm",
    blurb: "For an older roof or yard debris after a storm.",
    searchQuery: "heavy duty poly tarp 10x12 waterproof",
    sortOrder: 22,
  },
  {
    asin: "B00G1HWS06",
    title: "Closet moisture absorbers",
    category: "home-setup",
    blurb: "For closets that feel cool and a little sticky after a closed-up week.",
    searchQuery: "DampRid refillable moisture absorber unscented",
    sortOrder: 23,
  },
  {
    asin: "B07WCR5Y4B",
    title: "Indoor humidity meter",
    category: "home-setup",
    blurb: "A number is easier than waiting until you can smell the closet.",
    searchQuery: "ThermoPro indoor humidity thermometer hygrometer",
    sortOrder: 24,
  },
  {
    asin: "B07SYBBRQR",
    title: "Whole-house sediment filter",
    category: "storm",
    blurb: "Well water stirs up sediment, especially when the house has been sitting.",
    searchQuery: "APEC CB1-SED10-BB whole house sediment filter",
    sortOrder: 25,
  },
  {
    asin: "B08F7Y8TFW",
    title: "Under-sink water filter",
    category: "storm",
    blurb: "Simple tap filter until you know what the well puts out.",
    searchQuery: "Brita tap water filtration system",
    sortOrder: 26,
  },
  {
    asin: "B085WSCTS4",
    title: "Mesh Wi-Fi system",
    category: "home-setup",
    blurb: "Builder modems don’t cover a whole new house, and acreage is worse.",
    searchQuery: "eero 6 mesh wifi system 3 pack",
    sortOrder: 27,
  },
  {
    asin: "B01FWAZEIU",
    title: "UPS battery backup for modem",
    category: "home-setup",
    blurb: "Keeps the modem up through the short power blinks so you don’t drop the call.",
    searchQuery: "APC BE600M1 UPS battery backup",
    sortOrder: 28,
  },
  {
    asin: "B0134QJH4G",
    title: "Cat 6 ethernet cable",
    category: "home-setup",
    blurb: "If the desk can take a cable, it’s cheaper than another year of buffering.",
    searchQuery: "Cat 6 ethernet cable 50 ft snagless",
    sortOrder: 29,
  },
  {
    asin: "B07C82HPM7",
    title: "LED desk lamp",
    category: "home-setup",
    blurb: "West rooms get harsh after lunch. Put a lamp on the desk.",
    searchQuery: "LED desk lamp for home office adjustable",
    sortOrder: 30,
  },
  {
    asin: "B093ZK53YQ",
    title: "Patio mosquito repeller",
    category: "outdoor",
    blurb: "For dusk on the patio while the yard treatment works.",
    searchQuery: "Thermacell patio mosquito repeller",
    sortOrder: 31,
  },
  {
    asin: "B0000DI82L",
    title: "Kitchen and bath caulk",
    category: "tools",
    blurb: "Builder caulk lines are the first thing that shows after a Florida summer.",
    searchQuery: "GE Advanced Silicone 2 Kitchen Bath white 10.1 oz",
    sortOrder: 32,
  },
  {
    asin: "B0002YTSYS",
    title: "Caulk gun",
    category: "tools",
    blurb: "A real gun for a 10 oz tube. The throwaway ones strip on the first walkthrough.",
    searchQuery: "Newborn 250 caulk gun 10 oz",
    sortOrder: 39,
  },
  {
    asin: "B01CTAW3LC",
    title: "Outlet tester",
    category: "tools",
    blurb: "Take it to the walkthrough. Dead outlets are easier to argue about before the sofa is in.",
    searchQuery: "Klein Tools GFCI receptacle tester",
    sortOrder: 33,
  },
  {
    asin: "B002Z8HB2A",
    title: "Painter's tape",
    category: "tools",
    blurb: "For the touch-up list you make on walkthrough day.",
    searchQuery: "FrogTape multi surface painter's tape",
    sortOrder: 34,
  },
  {
    asin: "B009R5OFH8",
    title: "Step stool",
    category: "tools",
    blurb: "High paint marks and smoke detectors. A kitchen chair is how people get hurt.",
    searchQuery: "Cosco 2 step folding step stool",
    sortOrder: 35,
  },
  {
    asin: "B07FCQ33FR",
    title: "Moving blankets",
    category: "moving",
    blurb: "For the truck. Furniture knocks around on I-95 whether you’re coming from Jacksonville or Ohio.",
    searchQuery: "moving blankets 6 pack heavy duty",
    sortOrder: 36,
  },
  {
    asin: "B09JZFGRLZ",
    title: "Stretch wrap",
    category: "moving",
    blurb: "Keeps drawers shut and pads from sliding. Buy a real roll, not the kitchen stuff.",
    searchQuery: "industrial stretch wrap moving 18 inch",
    sortOrder: 37,
  },
];

export const SEED_FAQS: { question: string; answer: string; sortOrder: number }[] = [
  {
    question: "Is Alford Farms selling homes yet?",
    answer:
      "Not according to the public record this site reviews. The PUD rezoning was approved in August 2024. SJRWMD issued ERP IND-107-224892-1 on November 25, 2025, approved transfer 224892-3 on September 15, 2026, and issued amenity-center permit 224892-2 on September 23, 2026. No subdivision plat is recorded yet. The 2024 PUD is an entitlement, not a closing date. Check D.R. Horton and the county plat books before you plan around this community.",
    sortOrder: 2,
  },
  {
    question: "Why do some pages say 700 homes and others say 559?",
    answer:
      "The 700 figure is the entitlement envelope described at rezoning. The 559 figure appears in later engineering documents. Large Florida PUDs often shrink between the political approval and the construction set. Neither number is a promise of a closing calendar.",
    sortOrder: 6,
  },
  {
    question: "Is D.R. Horton the builder?",
    answer:
      "County filings name D.R. Horton, Inc. as an agent on Alford Farms and on PUD26-000006 (BNR Palatka LLC) at Putnam County Blvd / East River Road. Horton is not listed as an open Palatka model-home community on Horton’s site. Confirm there and with the county before treating either file as shoppable.",
    sortOrder: 7,
  },
  {
    question: "When will Alford Farms homes be available?",
    answer:
      "No public sales date is in the records this site reviews. Putnam County approved the PUD in August 2024. SJRWMD issued the main ERP in November 2025, transferred it in September 2026 (224892-3), and issued an amenity-center permit the same month — but no plat is recorded yet. Engineering and later permits can still move without a sales opening.",
    sortOrder: 8,
  },
  {
    question: "What new subdivisions are being built in East Palatka?",
    answer:
      "The clearest large planned subdivision in the East Palatka public file is Alford Farms on SR 207 (PUD24-000004). Separate cases: PUD26-000006 (BNR / Horton at Putnam County Blvd / East River Road; PC recommended 160 units; Dec 8 BOCC continued first reading to Jan 22, 2027) and PUD26-000003 (Fullwood Wright on East River Road / Fulwood Road; Dec 9 Planning unanimously recommended denial — BOCC decides later). Neither PUD26 case is selling. In-town Palatka already has Century Complete product at The Collection — that is Palatka city, not East Palatka.",
    sortOrder: 5,
  },
  {
    question: "Are there new construction homes for sale in Palatka right now?",
    answer:
      `${COLLECTION_NOW} Nobles Crossing (157 Newcastle Road) still shows plan asks from about $304,990 but also showed a “Sold Out / New Releases Coming Soon” banner — confirm live inventory before planning a closing. Alford Farms in East Palatka is not selling lots in the public record this site reviews.`,
    sortOrder: 1,
  },
  {
    question: "Where is East Palatka relative to Palatka?",
    answer:
      "East Palatka sits across / along the St. Johns River from downtown Palatka, on the SR 207 side toward St. Augustine. Many people who work in St. Johns County look here because land and list prices are lower. The commute on 207 is real; so are school-district and utility boundaries that do not match the marketing name “Palatka.”",
    sortOrder: 3,
  },
  {
    question: "Will I have city water and sewer?",
    answer:
      `Inside Palatka city limits, usually yes (confirm with the city). ${WATER_PAUSE_SHORT} Unincorporated East Palatka and much of Putnam County still use wells and septic on older lots. New PUDs typically extend or build central utilities — that is one reason they take years. Ask the builder and the county utilities staff about the specific parcel; do not assume the neighbor’s setup.`,
    sortOrder: 4,
  },
  {
    question: "Clay Electric or FPL?",
    answer:
      `Both serve Putnam County, and the street decides which one you have. Check a recent electric bill for the address, or call with the exact street: Clay Electric’s Palatka office is ${CLAY.phone} and FPL is ${FPL.phone}.`,
    sortOrder: 9,
  },
  {
    question: "What about flood zones and insurance?",
    answer:
      "You are on a major Florida river with tributaries, wetlands, and a hurricane coast two counties away. Pull the FEMA flood map for the exact parcel, budget for Florida property insurance (which has been volatile statewide), and ask about wind-mitigation credits. This site does not sell insurance and will not guess your premium.",
    sortOrder: 10,
  },
  {
    question: "How do I get the homestead exemption in Putnam County?",
    answer:
      `${HOMESTEAD_SHORT} For non-school taxes it covers up to $150,000 of assessed value in 2027 and up to $250,000 in 2028, if you were a permanent Florida resident by December 31, 2026. People who move here later start with up to $50,000. File online, or at ${APPRAISER.office}. Questions: ${APPRAISER.phone}. The homestead guide on this site has the details.`,
    sortOrder: 11,
  },
  {
    question: "Which schools would we use?",
    answer:
      "Putnam County School District. Palatka Jr.-Sr. High is the main Palatka secondary campus. Elementary assignments depend on the address — use the district’s school locator, not a Facebook comment. St. Johns River State College has a Palatka campus for dual-enrollment and two-year programs.",
    sortOrder: 12,
  },
  {
    question: "How does this site stay updated?",
    answer:
      "County pages, water-management notices, and news feeds are checked on a schedule. New items must show positive Putnam County, Florida identification plus a housing signal before they can become public project pages. Auto-detected candidates stay quarantined until reviewed. If a check fails, the last good file stays on the site. The footer “report refreshed” date is not the same as every project’s source verification date.",
    sortOrder: 13,
  },
  {
    question: "Are you the county or a realtor?",
    answer:
      "No. This is an independent public report and moving guide. It is not Putnam County, not the City of Palatka, not D.R. Horton, and not a brokerage. Sources are linked. If a county PDF and this page disagree, the county PDF wins.",
    sortOrder: 14,
  },
];