type PageSeo = { title: string; description: string };

/**
 * Search titles and descriptions for the pages that get the most Google impressions.
 * These titles go out without the site-name suffix, so keep each under 60 characters.
 */
export const PAGE_SEO = {
  home: {
    title: "Palatka, FL new homes & developments | Palatka Homes Report",
    description:
      "See which homes are for sale, approved or only proposed in Palatka, East Palatka and Putnam County, FL. Checked against public records and builder pages.",
  },
  eastPalatka: {
    title: "New homes in East Palatka, FL: Alford Farms and what’s next",
    description:
      "Alford Farms is not selling yet. See where its 559-lot plan and two East River Road proposals stand, and where homes are for sale nearby in Palatka, FL.",
  },
  whatsNew: {
    title: "Palatka development news: new homes, permits, hearings",
    description:
      "The latest on new homes, permits and public hearings in Palatka, East Palatka and Putnam County, Florida. Each update is dated and names its source.",
  },
  developments: {
    title: "Palatka & East Palatka new construction and subdivisions",
    description:
      "See which Palatka and East Palatka communities are selling, planned or already built. Each page gives the status, the source and the date it was checked.",
  },
} satisfies Record<string, PageSeo>;

export const GUIDE_SEO: Record<string, PageSeo> = {
  utilities: {
    title: "Clay Electric Palatka, FL: office, phone, outages and FPL",
    description:
      "Clay Electric’s Palatka office is at 300 N. State Road 19. Get its hours, phone and outage line, FPL’s numbers, and how to tell which serves your street.",
  },
  "homestead-exemption": {
    title: "Putnam County, FL homestead exemption: 2027 changes",
    description:
      "File for homestead in Putnam County, FL by March 1. See the bigger 2027 exemption, what changes for people new to Florida, and where to apply in Palatka.",
  },
};

export const PROJECT_SEO: Record<string, PageSeo> = {
  "alford-farms": {
    title: "Alford Farms, East Palatka FL: is it selling yet?",
    description:
      "Not yet. Alford Farms on SR 207 has county zoning and a stormwater permit, but no recorded plat. See the 559-lot plan and what has to happen next.",
  },
  "beverlys-crossing": {
    title: "Beverly’s Crossing, Palatka FL: custom homes from $385,000",
    description:
      "Beverly’s Crossing is a 16-lot subdivision on Peniel Church Road. Two custom builds were listed at $385,000 on Dec 26, 2026. See lot sizes and the HOA fee.",
  },
  "gilbert-road-tract": {
    title: "Is a data center planned on Gilbert Road, East Palatka?",
    description:
      "No data center is approved on Gilbert Road. The county’s pending request is for a bigger wastewater plant on 221 acres, and no housing request is on file.",
  },
};
