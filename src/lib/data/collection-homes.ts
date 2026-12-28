/**
 * Builder snapshot for The Collection at Palatka, shared by every page that quotes it.
 * After each builder-page check, update the date, the homes and the summary here.
 */
export const COLLECTION_CHECKED = "December 27, 2026";

const LOTS_URL =
  "https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/lots";

export const COLLECTION_HOMES = [
  {
    address: "256 Mango Dr",
    price: "$266,990",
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
    address: "1208 S 12th St",
    price: "$285,990",
    plan: "Berkshire",
    size: "4 bed, 2.5 bath, 1,965 sq ft",
    moveIn: "March",
    url: `${LOTS_URL}/0020-1208-s-12th-st/`,
  },
] as const;

export const COLLECTION_NOW =
  "Century Complete lists The Collection at Palatka as selling (directions address 2706 Cecille Ave). On December 27, 2026 the builder page showed three quick move-in homes: 256 Mango Dr ($266,990), 264 Mango Dr ($270,990) and 1208 S 12th St ($285,990). Floor plans start at $214,990.";

export const COLLECTION_SUMMARY =
  "The Collection at Palatka by Century Complete is listed as selling. The builder page, rechecked Dec 27, 2026, shows three quick move-in homes. 256 Mango Dr (Lot 0017) is $266,990 and 264 Mango Dr (Lot 0018) is $270,990, both Cabot plans with an estimated February move-in. 1208 S 12th St (Lot 0020) is $285,990, a Berkshire plan with an estimated March move-in; it was not on the page on Dec 24. Floor plans start at $214,990 (Lanier II), $229,990 (Briscoe) and $239,990 (Abernathy). 1408 Carr St is marked Sold. The directions address is 2706 Cecille Ave. Prices and lots change on the builder site.";

export const COLLECTION_BRIEF =
  "Three quick move-in homes from $266,990 to $285,990. Floor plans start at $214,990.";

/** Search copy for /palatka-new-construction. It quotes Collection prices, so it lives here. */
export const NEW_HOMES_SEO = {
  title: "New homes for sale in Palatka, FL: what’s selling now",
  description:
    "The Collection has three move-in homes from $266,990 and plans from $214,990. See each new community selling around Palatka, FL and what’s coming next.",
};

export const COLLECTION_UNITS_NOTE =
  "The builder lists three one-story floor plans of about 1,114–1,290 sq ft. The quick move-in homes are larger plans that are not on that list: Cabot (1,684 sq ft) and Berkshire (1,965 sq ft).";
