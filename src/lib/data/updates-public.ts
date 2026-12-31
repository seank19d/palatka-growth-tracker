/** Label used by the tracker cron for LLM digests. */
export const AUTOMATED_DIGEST_LABEL = "Automated digest";

/**
 * Public What's New / homepage must not link to quarantined watch-* pages
 * (those slugs 404 in developments/$slug) or unpublished projects.
 */
export function publicUpdateProjectFields(
  projectSlug: string | null | undefined,
  projectName: string | null | undefined,
  published: boolean | null | undefined,
): { projectSlug: string | null; projectName: string | null } {
  if (
    !projectSlug ||
    projectSlug.startsWith("watch-") ||
    published === false
  ) {
    return { projectSlug: null, projectName: null };
  }
  return {
    projectSlug,
    projectName: projectName ?? null,
  };
}

/**
 * Hide automated digests that only rehash quarantined watch pages or
 * headlines already logged in curated What's New (e.g. Dec 11 Daily News).
 */
export function shouldHideAutomatedUpdate(opts: {
  sourceLabel: string | null | undefined;
  title: string;
  projectSlug: string | null | undefined;
  body?: string | null;
}): boolean {
  if (opts.sourceLabel !== AUTOMATED_DIGEST_LABEL) return false;
  // A bare list of headlines, saved when no summary could be written. It tells a reader nothing.
  if (/^Public sources were checked on /.test(opts.body ?? "")) return true;
  if (opts.projectSlug?.startsWith("watch-")) return true;
  if (/board seeks changes before 2nd hearing/i.test(opts.title)) return true;
  return false;
}

/** Drop later copies of the same dated note about the same project. */
export function withoutRepeats<
  T extends { title: string; project_slug: string | null; created_at: string | Date },
>(rows: T[]): T[] {
  const seen = new Set<string>();
  return rows.filter((r) => {
    const key = [r.title.trim(), r.project_slug ?? "", new Date(r.created_at).getTime()].join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function normalizeHeadline(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

/** True when a source headline is already quoted in curated What's New copy. */
export function headlineAlreadyInCurated(
  headline: string,
  curated: Array<{ title: string; body: string }>,
): boolean {
  const needle = normalizeHeadline(headline);
  if (needle.length < 24) return false;
  const short = needle.slice(0, 48);
  return curated.some((row) => {
    const hay = normalizeHeadline(`${row.title} ${row.body}`);
    return hay.includes(short) || hay.includes(needle);
  });
}
