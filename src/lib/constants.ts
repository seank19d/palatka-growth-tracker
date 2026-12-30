import type { ProjectStatus } from "./types";

export const APP_NAME = "Palatka Homes Report";
export const APP_TAGLINE = "What's being built in Palatka — and what it's like to live here.";
export const APP_DESCRIPTION =
  "Independent report on new construction, subdivisions, and living in Palatka, East Palatka, and Putnam County, Florida. Status from public records, not renderings.";

export const STATUS_META: Record<
  ProjectStatus,
  { label: string; step: number; hint: string }
> = {
  concept: {
    label: "Concept",
    step: 0,
    hint: "Discussed or marketed. No county entitlement yet.",
  },
  rezoning: {
    label: "Rezoning",
    step: 1,
    hint: "A land-use change — often to a planned unit development (PUD), the county term for a master-planned neighborhood — is in front of planning staff or the commission.",
  },
  engineering: {
    label: "Engineering",
    step: 2,
    hint: "Site plans, grading, and construction documents are in motion.",
  },
  permitting: {
    label: "Permitting",
    step: 3,
    hint: "Environmental, stormwater, or building permits are under review.",
  },
  plat_recorded: {
    label: "Plat recorded",
    step: 4,
    hint: "Lots exist on the official plat. That is not the same as homes for sale.",
  },
  under_construction: {
    label: "Under construction",
    step: 5,
    hint: "Dirt is moving, or buildings are going up.",
  },
  selling: {
    label: "Selling",
    step: 6,
    hint: "A builder lists homes or lots for sale.",
  },
  built_out: {
    label: "Built-out",
    step: 7,
    hint: "The community is largely complete. Remaining activity is infill.",
  },
};

export const STATUS_ORDER = Object.keys(STATUS_META) as ProjectStatus[];

export const AREAS = ["East Palatka", "Palatka", "Putnam County"] as const;

/** One short line under commerce modules (ProductBlock, PackCta). Not per product row. */
export const SHORT_AFFILIATE_DISCLOSURE =
  "As an Amazon Associate we earn from qualifying purchases.";

/**
 * Fuller affiliate + independent / not-a-brokerage note — footer (and About) only.
 * Do not re-stack this under every product module.
 */
export const DISCLOSURE =
  "Some links on this site are affiliate links, including Amazon Associates. If you buy through them, we may earn a commission at no extra cost to you. We are not a real-estate brokerage, not affiliated with Putnam County, and not a builder. Always verify status with county records and licensed professionals.";

/** Alias for the fuller footer note. Prefer this name for new footer wiring. */
export const FOOTER_DISCLOSURE = DISCLOSURE;

/** Dirt still moving through a county file — not open sales, not built-out. */
const PIPELINE_STATUSES: ProjectStatus[] = [
  "concept",
  "rezoning",
  "engineering",
  "permitting",
  "plat_recorded",
  "under_construction",
];

/** Existing neighborhoods and catch-alls — not new-construction inventory. */
export const EXISTING_MARKET_SLUGS = new Set([
  "interlachen-lakes",
  "american-gardens",
  "palatka-riverfront-infill",
]);

/** An older neighborhood's recorded plat is not a project moving through the county file. */
export function isPipelineProject(p: { slug: string; status: ProjectStatus }): boolean {
  if (p.status === "plat_recorded" && EXISTING_MARKET_SLUGS.has(p.slug)) return false;
  return PIPELINE_STATUSES.includes(p.status);
}

/** Rental communities. Their homes are leased, so they never count as selling. */
export const RENTAL_SLUGS = new Set(["st-johns-cottages"]);

/** Pages that index several filings need their own line, not the hint for a single project. */
export function statusHint(p: { slug: string; status: ProjectStatus }): string {
  if (p.slug === "east-river-road")
    return "Corridor index for published East River Road filings — not a separate entitlement.";
  if (p.slug === "palatka-riverfront-infill")
    return "Area file covering several small City filings, not one project.";
  if (p.slug === "silver-bay") return "Homes are for sale. Buyers rent the lot.";
  if (p.slug === "st-johns-cottages")
    return "Leasing now. The City’s October 2026 list still shows it under construction.";
  if (p.slug === "alford-farms" && p.status === "permitting")
    return "Zoning and a stormwater permit are in place. No plat is recorded and no homes are for sale.";
  if (p.slug === "stella-oaks")
    return "The lot layout is nearly finished. Utility lines are not funded, and a stormwater permit is still needed.";
  return STATUS_META[p.status].hint;
}
