/**
 * Builder snapshot for The Collection at Palatka, shared by every page that quotes it.
 * After each builder-page check, update the date, the homes and the summary here.
 */
export const COLLECTION_CHECKED = "January 2, 2027";
const CHECKED_SHORT = COLLECTION_CHECKED.replace(/^([A-Z][a-z]{2})[a-z]*/, "$1");

const LOTS_URL =
  "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/lots";

export const COLLECTION_HOMES: readonly {
  address: string;
  price: string;
  /** Set when the price changed since the check before. */
  priceNote?: string;
  plan: string;
  size: string;
  moveIn: string;
  url: string;
}[] = [
  {
    address: "256 Mango Dr",
    price: "$252,888",
    priceNote: "Down from $266,990 on December 27",
    plan: "Cabot",
    size: "4 bed, 2 bath, 1,684 sq ft",
    moveIn: "February",
    url: `${LOTS_URL}/0017-256-mango-dr/`,
  },
  {
    address: "264 Mango Dr",
    price: "$270,990",
    plan: "Cabot",
    size: "4 bed, 2 bath, 1,684 sq ft",
    moveIn: "February",
    url: `${LOTS_URL}/0018-264-mango-dr/`,
  },
  {
    address: "1202 S 12th St",
    price: "$281,990",
    plan: "Berkshire",
    size: "4 bed, 2.5 bath, 1,965 sq ft",
    moveIn: "April",
    url: `${LOTS_URL}/0019-1202-s-12th-st/`,
  },
  {
    address: "1208 S 12th St",
    price: "$285,990",
    plan: "Berkshire",
    size: "4 bed, 2.5 bath, 1,965 sq ft",
    moveIn: "March",
    url: `${LOTS_URL}/0020-1208-s-12th-st/`,
  },
];

export const COLLECTION_NOW =
  `Century Complete lists The Collection at Palatka as selling (directions address 2706 Cecille Ave). On ${COLLECTION_CHECKED} the builder page showed four quick move-in homes: 256 Mango Dr ($252,888), 264 Mango Dr ($270,990), 1202 S 12th St ($281,990) and 1208 S 12th St ($285,990). Floor plans start at $214,990.`;

export const COLLECTION_SUMMARY =
  `The Collection at Palatka by Century Complete is listed as selling. The builder page, rechecked ${CHECKED_SHORT}, shows four quick move-in homes. 256 Mango Dr (Lot 0017) is $252,888, down from $266,990 on Dec 27, and 264 Mango Dr (Lot 0018) is $270,990, both Cabot plans with an estimated February move-in. 1202 S 12th St (Lot 0019) is $281,990 with an estimated April move-in, and 1208 S 12th St (Lot 0020) is $285,990 with an estimated March move-in, both Berkshire plans. Floor plans start at $214,990 (Lanier II), $229,990 (Briscoe) and $239,990 (Abernathy). 1408 Carr St is marked Sold. The directions address is 2706 Cecille Ave. Prices and lots change on the builder site.`;

export const COLLECTION_BRIEF =
  "Four quick move-in homes from $252,888 to $285,990. Floor plans start at $214,990.";

/** Search copy for /palatka-new-construction. It quotes Collection prices, so it lives here. */
export const NEW_HOMES_SEO = {
  title: "New homes for sale in Palatka, FL: what’s selling now",
  description:
    "The Collection has four move-in homes from $252,888 and plans from $214,990. See each new community selling around Palatka, FL and what’s coming next.",
};

export const COLLECTION_SEO = {
  title: "The Collection at Palatka: new homes from $252,888",
  description:
    `Four quick move-in homes at The Collection at Palatka were listed from $252,888 on ${CHECKED_SHORT}. Floor plans start at $214,990. See each home and price.`,
};

export const COLLECTION_UNITS_NOTE =
  "The builder lists three one-story floor plans of about 1,114–1,290 sq ft. The quick move-in homes are larger plans that are not on that list: Cabot (1,684 sq ft) and Berkshire (1,965 sq ft).";
