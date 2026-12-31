/**
 * Florida homestead exemption facts for Putnam County buyers, shared by every page that prints them.
 * Checked against HOMESTEAD_SOURCES on HOMESTEAD_CHECKED.
 */
export const HOMESTEAD_CHECKED = "December 31, 2026";

export const HOMESTEAD_BULLETIN_URL =
  "https://floridarevenue.com/property/Documents/PTO_BUL_26-21.pdf";
export const APPRAISER_EXEMPTIONS_URL = "https://pa.putnam-fl.gov/exemptions";

export const APPRAISER = {
  office: "312 Oak Street, Palatka",
  phone: "(386) 329-0286",
} as const;

export const SATELLITE_OFFICES = [
  { town: "Crescent City", address: "115 N. Summit Street", days: "Mondays and Wednesdays", phone: "(386) 698-4284" },
  { town: "Interlachen", address: "Hitchcock’s Plaza, SR 20", days: "Tuesdays and Thursdays", phone: "(386) 684-3383" },
] as const;

export const HOMESTEAD_SHORT =
  "If you own the home and live in it as your main home on January 1, file for the homestead exemption with the Putnam County Property Appraiser by March 1.";

export const HOMESTEAD_SOURCES = [
  { label: "Florida Department of Revenue bulletin on Amendment 3 (PDF)", url: HOMESTEAD_BULLETIN_URL },
  { label: "Putnam County Property Appraiser: exemptions", url: APPRAISER_EXEMPTIONS_URL },
  {
    label: "State homestead application, Form DR-501, December 2026 provisional version (PDF)",
    url: "https://floridarevenue.com/property/Documents/dr501.pdf",
  },
  {
    label: "Full text of Amendment 3 (PDF)",
    url: "https://www.flsenate.gov/Session/Bill/2026F/1F/BillText/er/PDF",
  },
] as const;

export const HOMESTEAD_FAQS = [
  {
    question: "I’m buying a home in Putnam County in 2027. When does the exemption start?",
    answer:
      "It depends on January 1. If you owned the home and lived in it on January 1, 2027, file by March 1, 2027 for the 2027 tax year. If you move in later in 2027, your first year is 2028, and the deadline is March 1, 2028.",
  },
  {
    question: "What if I move to Florida after December 31, 2026?",
    answer:
      "You can still get a homestead exemption, but it starts smaller: up to $50,000 for non-school taxes and $25,000 for school taxes. You can qualify for the larger amount beginning with your fifth year of exemption. December 31 is the date for living in Florida, not for buying a home.",
  },
  {
    question: "I already have a homestead exemption. Do I need to file again?",
    answer: `The county says an approved exemption renews on its own each year. We found no county notice asking current homeowners to refile because of Amendment 3. Tell the Property Appraiser if you move out, rent the home or change who owns it. Questions go to ${APPRAISER.phone}.`,
  },
  {
    question: "Does it cover the whole tax bill?",
    answer:
      "No. School taxes keep the $25,000 exemption, and homestead does not reduce special assessments. Any value above the exemption is still taxed.",
  },
  {
    question: "What about a rental, a second home or a vacant lot?",
    answer:
      "Those don’t get the homestead exemption. Amendment 3 does lower the yearly cap on how fast their assessed value can rise, from 10% to 5%, for non-school taxes. A sale can reset the value.",
  },
] as const;
