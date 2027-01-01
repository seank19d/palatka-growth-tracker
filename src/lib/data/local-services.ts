/**
 * Trash, gas, school and town contacts, shared by every page that prints them.
 * Checked against the pages in GUIDE_SOURCES on December 30, 2026.
 */
export const COUNTY_TRASH =
  "Outside the towns, Waste Pro collects household trash for Putnam County. Its number is (386) 328-5445.";
export const CITY_TRASH =
  "Inside Palatka, the City’s Public Works department collects it, at (386) 329-0107.";

export const SCHOOL_DISTRICT = {
  phone: "(386) 329-0538",
  zonesUrl: "https://www.putnamschools.org/page/zoning-maps/",
} as const;

export const PRIMARY_SCHOOL_SHORT =
  "The new Palatka Primary School is due to open in August 2027. James A. Long and William D. Moseley will then close, and their kindergarten to 2nd grade students will move there.";

type Source = { label: string; url: string };

const REDFIN: Source = {
  label: "Redfin: Putnam County housing market",
  url: "https://www.redfin.com/county/490/FL/Putnam-County/housing-market",
};
const NEFAR: Source = {
  label: "Northeast Florida Association of Realtors: November 2026 report",
  url: "https://nefar.realtor/news/2026/12/14/media-releases/northeast-florida-housing-market-shows-shifting-trends-heading-into-year-end/",
};
const COUNTY_SANITATION: Source = {
  label: "Putnam County: sanitation services",
  url: "https://www.putnam-fl.gov/departments/sanitation-services/",
};
const CITY_SANITATION: Source = {
  label: "City of Palatka: garbage collection",
  url: "https://www.palatka-fl.gov/309/Sanitation-Garbage-Collection",
};
const SCHOOL_ZONES: Source = {
  label: "Putnam County School District: zoning maps",
  url: SCHOOL_DISTRICT.zonesUrl,
};

export const MARKET_SOURCES: readonly Source[] = [NEFAR, REDFIN];

/** Printed at the end of guides that have no source list of their own. */
export const GUIDE_SOURCES: Record<string, readonly Source[]> = {
  "moving-checklist": [
    { label: "Florida DHSMV: new residents", url: "https://www.flhsmv.gov/new-resident/" },
    COUNTY_SANITATION,
    CITY_SANITATION,
    SCHOOL_ZONES,
  ],
  utilities: [
    COUNTY_SANITATION,
    {
      label: "Waste Pro: Putnam County office",
      url: "https://www.wasteprousa.com/office/putnam/",
    },
    CITY_SANITATION,
    {
      label: "Palatka Gas Authority: service area",
      url: "https://www.palatkagasauthority.com/9/About-PGA",
    },
  ],
  schools: [
    SCHOOL_ZONES,
    {
      label: "Putnam County School District: school times",
      url: "https://www.putnamschools.org/page/school-times",
    },
    {
      label: "Putnam County School District: Palatka Primary School",
      url: "https://www.putnamschools.org/article/2717991",
    },
    {
      label: "First Coast News, December 16, 2025: school consolidation plan",
      url: "https://www.firstcoastnews.com/article/news/local/schools-consolidation-plans-new-principals-putnam-county/77-2c221fc3-6ce6-4020-b963-946622805730",
    },
  ],
  healthcare: [
    {
      label: "UF Health: Flagler Hospital joins UF Health",
      url: "https://ufhealth.org/news/2023/uf-health-officially-welcomes-flagler-health-to-the-family",
    },
  ],
  "cost-of-living": [
    ...MARKET_SOURCES,
    { label: "FPL: 2027 rates", url: "https://www.fpl.com/rates.html" },
    {
      label: "Clay Electric: May 2026 bill notice",
      url: "https://www.clayelectric.com/power-cost-adjustment-increase-beginning-june-bills",
    },
    {
      label: "Putnam County: impact fee notice",
      url: "https://www.putnam-fl.gov/2025/09/18/impact-fee-notice/",
    },
    {
      label: "VISIT FLORIDA: distances from Palatka",
      url: "https://www.visitflorida.com/places-to-go/northeast/palatka/",
    },
  ],
  shopping: [
    {
      label: "Palatka Daily News, December 31, 2026: top stories of 2026",
      url: "https://www.palatkadailynews.com/articles/local-news-b/putnams-top-stories-of-2026/",
    },
  ],
  outdoors: [
    {
      label: "Putnam Blueways & Trails: paddle routes",
      url: "https://www.putnambluewaysandtrails.org/page-1847609",
    },
  ],
};
