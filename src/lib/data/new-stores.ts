/** Stores and restaurants planned for State Road 19 in Palatka, used by the shopping guide. */
export const NEW_STORES_CHECKED = "January 2, 2027";

const NEWS = "https://www.palatkadailynews.com/articles";
const PERMIT = (id: string, seq: number) =>
  `https://permitting.sjrwmd.com/ep/#/prmtInfo?offclId=${id}&seqNo=${seq}`;

export const NEW_STORES = [
  "Aldi, 901 S. State Road 19: going into the old Winn-Dixie. No opening date has been announced.",
  "Chipotle, 625 S. State Road 19: the company says it will open in 2027. The site’s stormwater permit was issued June 8, 2026.",
  "Chick-fil-A, 415 S. State Road 19: early plans only. In June 2026 the water district said the site needs a permit change, and we found no application for one. The Palatka Daily News reported that the company had not announced the restaurant.",
  "Dutch Bros and Ameris Bank: very early. Engineers met with the water district about a Palatka site for each in August and September 2026. We found no permit application for either one.",
] as const;

export const SHOPPING_FAQS = [
  {
    question: "Is Chick-fil-A coming to Palatka?",
    answer: `It is not confirmed. An engineering firm sent the water district plans in June 2026 for a 4,620 sq ft Chick-fil-A at 415 S. State Road 19. The district said the site needs a permit change first. As of ${NEW_STORES_CHECKED} we found no application for it.`,
  },
  {
    question: "When does Aldi open in Palatka?",
    answer: `There is no announced date. Winn-Dixie said its stores in Palatka and Crescent City would both become Aldi stores. Aldi’s grand openings page listed neither one on ${NEW_STORES_CHECKED}.`,
  },
  {
    question: "When does Chipotle open in Palatka?",
    answer:
      "Sometime in 2027. A company representative told the Palatka Daily News that in March 2026 and did not give an exact date. The address is 625 S. State Road 19.",
  },
  {
    question: "Where can I buy groceries in East Palatka?",
    answer:
      "Hitchcock’s Market is at 9 Eastgate Square in East Palatka. The Putnam County Chamber of Commerce lists its hours as 7 a.m. to 9 p.m. every day. Publix and Walmart are across the river in Palatka.",
  },
] as const;

export const SHOPPING_SOURCES = [
  {
    label: "Palatka Daily News, March 14, 2026: Aldi and the Winn-Dixie closings",
    url: `${NEWS}/featured-stories/grand-closing-grand-opening/`,
  },
  {
    label: "Palatka Daily News, March 21, 2026: Chipotle to open in 2027",
    url: `${NEWS}/featured-stories/tex-mex-eatery-to-add-palatka-location-in-2027/`,
  },
  {
    label: "Palatka Daily News, June 10, 2026: Chick-fil-A plans",
    url: `${NEWS}/featured-stories/chick-fil-a-eyeing-palatka-location-along-state-road-19/`,
  },
  { label: "Water district file 28198-5: Chipotle", url: PERMIT("28198", 5) },
  { label: "Water district file 107502-2: Chick-fil-A", url: PERMIT("107502", 2) },
  { label: "Water district file 254430-1: Dutch Bros", url: PERMIT("254430", 1) },
  { label: "Water district file 256702-1: Ameris Bank", url: PERMIT("256702", 1) },
  { label: "Aldi: grand openings", url: "https://www.aldi.us/grand-openings" },
  {
    label: "Palatka Daily News, October 2, 2026: Crescent City’s Winn-Dixie",
    url: `${NEWS}/around-putnam/dunkin-the-latest-of-new-crescent-city-businesses/`,
  },
  {
    label: "Palatka Daily News, December 31, 2026: top stories of 2026",
    url: `${NEWS}/local-news-b/putnams-top-stories-of-2026/`,
  },
  {
    label: "Putnam County Chamber of Commerce: Hitchcock’s Market",
    url: "https://business.putnamcountychamber.com/list/member/hitchcock-s-markets-east-palatka-2159",
  },
] as const;
