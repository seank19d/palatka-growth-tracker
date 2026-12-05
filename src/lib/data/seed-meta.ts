export const SEED_UPDATES: {
  projectSlug: string | null;
  title: string;
  body: string;
  kind: string;
  sourceLabel: string;
  createdAt: string;
}[] = [
  {
    projectSlug: "alford-farms",
    title: "SJRWMD ERP IND-107-224892-1 issued for Alford Farms",
    body: "St. Johns River Water Management District issued environmental resource permit IND-107-224892-1 on November 25, 2025 for Alford Farms (applicant DR Horton Inc–Jacksonville; owner Charles E. Alford Jr.). The cover letter authorizes a stormwater management system for a 167.51-acre project. That closes the February 20, 2025 RAI on this file. A recorded ERP notice followed in January 2026. This is not a recorded plat or a sales opening.",
    kind: "whats_new",
    sourceLabel: "SJRWMD IND-107-224892-1 cover letter",
    createdAt: "2025-11-25T18:00:00.000Z",
  },
  {
    projectSlug: "east-river-road",
    title: "Second Horton site remains unconfirmed in county ordinances",
    body: "The 189-home East River Road report is still on the watch list. We have not matched it to a published PUD case number. That is the whole update: absence of a filing is itself information. Separately, PUD26-000006 (B & R / D.R. Horton, up to 160 homes) is a different East Palatka case that did reach Planning Commission in November 2026.",
    kind: "whats_new",
    sourceLabel: "Tracker review",
    createdAt: "2026-01-20T12:00:00.000Z",
  },
  {
    projectSlug: "gilbert-road-tract",
    title: "Gilbert Road assemblage is not a housing approval",
    body: "Large-tract marketing and data-center chatter are not a residential PUD. Status stays Concept until a county application lands.",
    kind: "whats_new",
    sourceLabel: "Local reporting",
    createdAt: "2026-05-01T12:00:00.000Z",
  },
  {
    projectSlug: "collection-at-palatka",
    title: "In-town new construction is already selling",
    body: "The Collection at Palatka by Century Complete is listed as selling near downtown, with advertised prices in the low $200,000s. That is a separate product from Alford Farms on SR 207, which is still in the county file.",
    kind: "whats_new",
    sourceLabel: "Builder listing / public marketing",
    createdAt: "2026-08-19T12:00:00.000Z",
  },
  {
    projectSlug: "alford-farms",
    title: "Amenity-center permit 224892-2 issued; still no plat",
    body: "On September 23, 2026 SJRWMD issued permit 224892-2 for a 2.25-acre Alford Farms Amenity Center surface-water system (applicant CRE-JDG Alford Farms Owner, LLC; receiving water Dog Branch). A newspaper notice of that District decision ran about October 10, 2026. The main residential ERP (IND-107-224892-1) was already issued November 25, 2025. No subdivision plat is recorded and no model home is open. Status stays in the county file — not selling.",
    kind: "whats_new",
    sourceLabel: "SJRWMD notice of agency action",
    createdAt: "2026-10-10T16:00:00.000Z",
  },
  {
    projectSlug: "b-and-r-east-palatka-pud",
    title: "Planning Commission recommends PUD26-000006 (up to 160 homes)",
    body: "On November 4, 2026 the Putnam County Planning Commission recommended approval of PUD26-000006 for B and R Properties / D.R. Horton — a single-family subdivision of up to 160 homes on about 55.5 acres in East Palatka, converting a proposed manufactured-home park plan. Reported conditions include 5,000 sq ft / 50-foot minimum lots, a 160-unit cap, and turn lanes with Phase 1 infrastructure. BOCC makes the final call; this site has not confirmed an ordinance number yet.",
    kind: "whats_new",
    sourceLabel: "Planning Commission meeting coverage",
    createdAt: "2026-11-05T12:00:00.000Z",
  },
  {
    projectSlug: "alford-farms",
    title: "December 2026 file check: ERP issued, amenity permit issued, still not selling",
    body: "A December 5, 2026 pass over public sources reconfirmed SJRWMD IND-107-224892-1 (issued Nov 25, 2025) and amenity-center permit 224892-2 (issued Sep 23, 2026). No recorded plat and no public home-sale opening. The older “still waiting on the Feb 2025 RAI” homepage copy was stale — that RAI closed when the ERP issued.",
    kind: "whats_new",
    sourceLabel: "Public records compilation",
    createdAt: "2026-12-05T18:00:00.000Z",
  },
  {
    projectSlug: "collection-at-palatka",
    title: "Collection builder page: Cecille Ave sales address, prices from ~$199k",
    body: "Century Complete’s Collection at Palatka page (checked Dec 5, 2026) lists the sales address as 2706 Cecille Ave and still shows the community as selling, with advertised starting prices from about $198,888 on a move-in-ready home and plan asks roughly $215k–$240k. Inventory addresses have included Carr Street. Verify live.",
    kind: "whats_new",
    sourceLabel: "Century Complete community page",
    createdAt: "2026-12-05T18:05:00.000Z",
  },
  {
    projectSlug: "nobles-crossing",
    title: "Nobles Crossing still selling; plans from about $305k",
    body: "Century Complete still lists Nobles Crossing on Newcastle Road as selling (checked Dec 5, 2026), with three single-story plans advertised from about $304,990. Separate from The Collection.",
    kind: "whats_new",
    sourceLabel: "Century Complete community page",
    createdAt: "2026-12-05T18:10:00.000Z",
  },
];

export const SEED_SOURCES: { name: string; url: string; kind: string }[] = [
  {
    // One Google News query covers Alford / Collection / Mattamy / SJRWMD keywords.
    // Fewer news.google.com hits → fewer 429s; host throttle spaces remaining calls.
    // Scoped with Florida / Palatka terms to reduce out-of-state Putnam County noise.
    name: "Google News — Palatka housing & permits",
    url: "https://news.google.com/rss/search?q=(Palatka+OR+%22East+Palatka%22+OR+%22Putnam+County%22+Florida)+(housing+OR+subdivision+OR+rezoning+OR+%22Alford+Farms%22+OR+%22Collection+at+Palatka%22+OR+Mattamy+OR+%22Century+Complete%22+OR+SJRWMD+OR+ERP+OR+stormwater)+-West+Virginia+-Tennessee+-WSAZ+-WCHS&hl=en-US&gl=US&ceid=US:en",
    kind: "rss",
  },
  {
    name: "Palatka Daily News feed",
    url: "https://www.palatkadailynews.com/feed",
    kind: "rss",
  },
  {
    name: "Putnam County Planning & Zoning",
    url: "https://www.putnam-fl.gov/departments/development-services/planning-and-zoning/",
    kind: "html",
  },
  {
    name: "City of Palatka Planning",
    url: "https://palatka-fl.gov/131/Planning-Department",
    kind: "html",
  },
  {
    // Real district portal (not a Google News proxy). HTML scrape; keep last good on failure.
    name: "SJRWMD Permitting Portal",
    url: "https://permitting.sjrwmd.com/",
    kind: "html",
  },
];

export const SEED_MARKET = {
  capturedOn: "2026-06-30",
  medianSaleLow: 220000,
  medianSaleHigh: 310000,
  medianNote:
    "Public dashboards for mid-2026 do not agree on a single Putnam median. Typical-value products print near $220,000. Some Palatka listing medians sit closer to $300,000. Redfin’s short-window county median around June 2026 came in near $309,000. Waterfront and newer homes pull the number up; inland stock pulls it down. Read it as a range, not an asking price.",
  daysOnMarket: 60,
  sourceNote:
    "Compiled from public market dashboards (Zillow, Redfin, Realtor.com, and local MLS recaps) as of June–July 2026. Not an appraisal.",
};
