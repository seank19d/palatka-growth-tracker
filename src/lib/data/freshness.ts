import type { Project } from "@/lib/types";

/** Days after which a published project's source check is considered stale. */
export const FRESHNESS_STALE_DAYS = 45;

export type FreshnessGrade = "fresh" | "aging" | "stale" | "unknown";

export type FreshnessReport = {
  slug: string;
  name: string;
  latestSummaryAt: string | null;
  ageDays: number | null;
  grade: FreshnessGrade;
};

function ageDays(iso: string | null | undefined, now = Date.now()): number | null {
  if (!iso) return null;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  return Math.floor((now - t) / (24 * 60 * 60 * 1000));
}

export function gradeFreshness(age: number | null, staleDays = FRESHNESS_STALE_DAYS): FreshnessGrade {
  if (age == null) return "unknown";
  if (age <= 14) return "fresh";
  if (age <= staleDays) return "aging";
  return "stale";
}

/** Rank featured / selling / pipeline files first for freshness review. */
export function projectFreshnessPriority(p: Project): number {
  if (p.featured) return 0;
  if (p.status === "selling") return 1;
  if (p.status === "permitting" || p.status === "rezoning" || p.status === "engineering") return 2;
  if (p.confidence === "watch") return 4;
  return 3;
}

export function buildFreshnessReport(
  projects: Array<Pick<Project, "slug" | "name" | "latestSummaryAt" | "featured" | "status" | "confidence">>,
  now = Date.now(),
  staleDays = FRESHNESS_STALE_DAYS,
): FreshnessReport[] {
  return [...projects]
    .sort((a, b) => projectFreshnessPriority(a as Project) - projectFreshnessPriority(b as Project) || a.name.localeCompare(b.name))
    .map((p) => {
      const age = ageDays(p.latestSummaryAt, now);
      return {
        slug: p.slug,
        name: p.name,
        latestSummaryAt: p.latestSummaryAt,
        ageDays: age,
        grade: gradeFreshness(age, staleDays),
      };
    });
}

export function summarizeFreshness(reports: FreshnessReport[]) {
  const counts = { fresh: 0, aging: 0, stale: 0, unknown: 0 };
  for (const r of reports) counts[r.grade] += 1;
  return {
    total: reports.length,
    ...counts,
    staleNames: reports.filter((r) => r.grade === "stale").map((r) => r.name),
  };
}

/** One-line status for landing pages (screen readers + scanners). */
export function formatFreshnessLine(
  summary: ReturnType<typeof summarizeFreshness>,
  stalePreview = 4,
): string {
  const parts = [
    `in the last 14 days: ${summary.fresh}`,
    `15–${FRESHNESS_STALE_DAYS} days ago: ${summary.aging}`,
    `longer ago: ${summary.stale}`,
  ];
  if (summary.unknown) parts.push(`no date: ${summary.unknown}`);
  const line = `Project files checked ${parts.join(" · ")}.`;
  if (!summary.staleNames.length) return line;
  const shown = summary.staleNames.slice(0, stalePreview).join(", ");
  const more = summary.staleNames.length - stalePreview;
  return `${line} Due for a recheck: ${shown}${more > 0 ? ` and ${more} more` : ""}.`;
}
