/**
 * Electric company contacts, shared by every page that prints them.
 * Checked against the company pages in UTILITY_SOURCES on UTILITIES_CHECKED.
 */
export const UTILITIES_CHECKED = "December 28, 2026";

export const CLAY = {
  office: "300 N. State Road 19, Palatka, FL 32177",
  phone: "(386) 328-1432",
  tollFree: "1-800-224-4917",
  outage: "1-855-939-3840",
  hours: "Monday to Friday, 8 a.m. to 5 p.m.",
} as const;

export const FPL = {
  phone: "1-888-988-8249",
  outage: "1-800-468-8243",
  outageWord: "1-800-4-OUTAGE",
  hours: "Monday to Friday, 8 a.m. to 7 p.m., and Saturday, 9 a.m. to 5 p.m.",
} as const;

/** Typical home bills for 1,000 kWh, checked January 1, 2027. Clay Electric's figure is from its May 2026 notice. */
export const POWER_BILLS =
  "For 1,000 kilowatt-hours a month, FPL puts a typical home bill at $141.87 from January 1, 2027, before local taxes and fees. Clay Electric’s last notice, in May 2026, put the same use at about $155.";

export const FPL_RATES_URL = "https://www.fpl.com/rates.html";
export const CLAY_BILL_NOTICE_URL =
  "https://www.clayelectric.com/power-cost-adjustment-increase-beginning-june-bills";

export const OUTAGE_LINES = `Clay Electric outages: ${CLAY.outage}. FPL: ${FPL.outageWord}.`;

export const CLAY_OFFICE_URL = "https://www.clayelectric.com/contact-us-palatka-district-map";
export const CLAY_OUTAGE_URL = "https://www.clayelectric.com/how-report-outage";
export const FPL_CONTACT_URL = "https://www.fpl.com/support/contact.html";
export const PSC_MAP_URL = "https://www.floridapsc.com/find-utility-service";

export const UTILITY_SOURCES = [
  { label: "Clay Electric: Palatka office", url: CLAY_OFFICE_URL },
  { label: "Clay Electric: report an outage", url: CLAY_OUTAGE_URL },
  { label: "Clay Electric: new service questions", url: "https://www.clayelectric.com/faqs" },
  { label: "Clay Electric: May 2026 bill notice", url: CLAY_BILL_NOTICE_URL },
  { label: "FPL: contact page", url: FPL_CONTACT_URL },
  { label: "FPL: 2027 rates", url: FPL_RATES_URL },
  {
    label: "FPL: walk-in payment locations",
    url: "https://www.fpl.com/account/bill/pay-agents.html",
  },
  {
    label: "FPL: communities served (PDF)",
    url: "https://www.fpl.com/content/dam/fplgp/us/en/rates/pdf/electric-tariff-section7.pdf",
  },
  { label: "Florida PSC: utility territory map", url: PSC_MAP_URL },
] as const;

export const UTILITY_FAQS = [
  {
    question: "Where is the Clay Electric office in Palatka, FL?",
    answer: `Clay Electric Cooperative’s Palatka district office is at ${CLAY.office}. It is on the west side of SR 19, about half a mile north of SR 20. Hours are ${CLAY.hours} The office phone is ${CLAY.phone}.`,
  },
  {
    question: "Who do I call for a power outage in Palatka?",
    answer: `Call the company that bills you. Clay Electric’s outage line is ${CLAY.outage}, open 24 hours a day. FPL’s is ${FPL.outage} (${FPL.outageWord}). If a power line is down, stay away from it. Call 911 if anyone is in danger.`,
  },
  {
    question: "Does FPL have a service center in Palatka?",
    answer: `FPL’s contact page does not list a walk-in office in Palatka. Call ${FPL.phone}, ${FPL.hours} To pay an FPL bill in person with cash, FPL says you can use most Publix, Walgreens and Walmart stores. Some locations charge a $1.50 fee.`,
  },
  {
    question: "Is my Palatka address on Clay Electric or FPL?",
    answer:
      "It depends on the street, not the town name. Both companies serve Putnam County, and FPL’s own list includes Palatka and East Palatka. The quickest check is a recent electric bill for the address. If you don’t have one, call either company with the exact street address before you book a move-in date.",
  },
  {
    question: "How much is a power bill in Palatka?",
    answer: `${POWER_BILLS} Clay Electric’s power cost adjustment can change that total, so ask for the current one. Summer bills run higher. Ask the seller for a year of bills on the exact home.`,
  },
  {
    question: "How do I start Clay Electric service at a Palatka home?",
    answer: `If the home already has electric service, you can ask for it online, by phone at ${CLAY.phone}, or at the Palatka office. For a new home that has never had power, call or visit the office and speak with the New Services representative. Clay Electric is a member-owned co-op with a $5 membership fee, and it may ask for a deposit.`,
  },
] as const;
