/** The three homes the City of Palatka built with state grant HL209. Update after each vote or sale. */
export const CITY_HOMES_QUESTION = "Are the three new City-built homes in Palatka for sale?";

export const CITY_HOMES_ANSWER =
  "Not yet. The City built three homes with a state affordable housing grant, at 1310 and 1312 Washington St and 700 N 17th St. City records call them 3-bedroom, 2-bath homes, but the Palatka Daily News reported that a commissioner found only two bedrooms in each Washington Street house. They received certificates of occupancy on June 30, 2026, and county records checked December 27 still show the City as owner. A November 12 City report said the Palatka Housing Authority was interested in them. If it does not buy, staff may sell through a broker to buyers within the grant’s income limit, 80 percent of the area median. The report gave no sale prices or date. On December 10 commissioners told the city manager to seek a forensic audit of the grant. Under that resolution, the last $478,534 of grant money stays on hold until they review the findings.";

export const CITY_HOMES_SOURCES = [
  {
    label: "November 12 City report (packet pages 17–18)",
    url: "https://palatkafl.portal.civicclerk.com/event/1484/files",
  },
  {
    label: "December 10 City packet, pages 718–722 (Resolution 2026-R-205)",
    url: "https://palatkafl.portal.civicclerk.com/event/1488/files",
  },
  {
    label: "Citizen Portal record of the December 10 vote",
    url: "https://citizenportal.ai/articles/12936627/florida/putnam-county/palatka/palatka-commission-directs-pursuit-of-forensic-audit-on-housing-grant",
  },
  {
    label: "Palatka Daily News, November 17, 2026",
    url: "https://www.palatkadailynews.com/articles/local-news/city-calls-for-forensic-audit-to-solve-housing-grant-mystery/",
  },
] as const;
