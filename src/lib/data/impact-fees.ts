/**
 * Impact fees and permit costs for a new home, shared by every page that prints them.
 * Checked against IMPACT_FEE_SOURCES on IMPACT_FEES_CHECKED.
 */
export const IMPACT_FEES_CHECKED = "January 1, 2027";

export const COUNTY_BUILDING_PHONE = "(386) 329-0307";
export const CITY_PLANNING_PHONE = "(386) 329-0100";

/** Dollars per new home. County: Ordinance 2025-015, Table 24-1. */
export const COUNTY_IMPACT_FEES = [
  { label: "Roads", house: 4927, mobile: 1768 },
  { label: "Government buildings", house: 1270, mobile: 1197 },
  { label: "Fire rescue", house: 921, mobile: 868 },
  { label: "Parks", house: 445, mobile: 420 },
  { label: "Sheriff", house: 148, mobile: 141 },
] as const;

/** Dollars per new detached house. City code, chapter 54, article IV. */
export const CITY_IMPACT_FEES = [
  { label: "Roads", house: 2148 },
  { label: "Parks", house: 1139 },
  { label: "Fire rescue", house: 542 },
  { label: "Police", house: 317 },
] as const;

/** City water and sewer connection fees for a ¾-inch meter. */
export const CITY_CONNECTION_FEES = { water: 1122, sewer: 1180 } as const;

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const sum = (ns: readonly number[]) => ns.reduce((a, b) => a + b, 0);

export const COUNTY_HOUSE_TOTAL = sum(COUNTY_IMPACT_FEES.map((f) => f.house));
export const COUNTY_MOBILE_TOTAL = sum(COUNTY_IMPACT_FEES.map((f) => f.mobile));
export const CITY_HOUSE_TOTAL = sum(CITY_IMPACT_FEES.map((f) => f.house));

export const IMPACT_FEES_SHORT = `Putnam County charges ${usd(COUNTY_HOUSE_TOTAL)} in impact fees on a new detached house outside city limits, or ${usd(COUNTY_MOBILE_TOTAL)} on a mobile home. The City of Palatka has its own fees.`;

const ORDINANCE_URL =
  "https://www.putnam-fl.gov/wp-content/uploads/2025/09/Impact-Fee-Ordinance.pdf";
export const COUNTY_FEE_SCHEDULE_URL =
  "https://www.putnam-fl.gov/wp-content/uploads/2026/09/Resolution_2026-071_FY26.27_Fee_Schedule.pdf";

export const IMPACT_FEE_SOURCES = [
  {
    label: "Putnam County: impact fee notice",
    url: "https://www.putnam-fl.gov/2025/09/18/impact-fee-notice/",
  },
  { label: "Putnam County Ordinance 2025-015: impact fees (PDF)", url: ORDINANCE_URL },
  {
    label: "Putnam County: permit fees from October 1, 2026 (PDF)",
    url: COUNTY_FEE_SCHEDULE_URL,
  },
  {
    label: "City of Palatka code: impact and connection fees",
    url: "https://library.municode.com/fl/palatka/codes/code_of_ordinances?nodeId=PTIIMUCO_CH54PL_ARTIVIMFE",
  },
  {
    label: "Palatka Daily News, January 15, 2026: City and county discuss impact fees",
    url: "https://www.palatkadailynews.com/articles/featured-stories/governments-discuss-impact-fee-conundrum-at-joint-meeting/",
  },
] as const;

export const IMPACT_FEE_FAQS = [
  {
    question: "Do I pay impact fees on a finished new home?",
    answer:
      "Not to the county at closing. The county collects its fee when it issues the building permit, before the home is built. Ask the builder whether the price covers every fee.",
  },
  {
    question: "What if I replace an old house or mobile home?",
    answer: `The county does not charge its fee when a new home replaces an old one and adds no extra home. You have to claim that exemption before you pay and before the permit is issued. Call Development Services at ${COUNTY_BUILDING_PHONE} first.`,
  },
  {
    question: "Does a garage, shed or extra room trigger the county fee?",
    answer:
      "Not if it doesn’t add another home. The county exempts additions to a house and buildings such as garages and sheds. You still need a building permit.",
  },
  {
    question: "Did the fees change on January 1, 2027?",
    answer:
      "We found no change. The county’s fees have applied since June 10, 2025. The City raised its road fee in yearly steps, and the last step was in 2026.",
  },
] as const;
