import { EXISTING_MARKET_SLUGS, RENTAL_SLUGS, STATUS_META, statusHint } from "@/lib/constants";
import { formatDateShort, formatNumber } from "@/lib/format";
import type { Project } from "@/lib/types";

function sellingAnswer({ slug, status }: Project): { label: string; detail: string } {
  if (RENTAL_SLUGS.has(slug)) return { label: "No, for rent", detail: "Rental homes, not sold individually" };
  if (status === "selling") return { label: "Yes", detail: "Listed for sale / on the builder site" };
  if (status === "built_out") return { label: "Built-out", detail: "Community largely complete" };
  if (status === "plat_recorded" && EXISTING_MARKET_SLUGS.has(slug))
    return { label: "Resale only", detail: "Older homes and lots, not one builder’s community" };
  if (status === "under_construction")
    return { label: "Not yet", detail: "Dirt or buildings moving; not confirmed open sales" };
  return { label: "No", detail: "No confirmed home sales in the public file" };
}

export function ProjectAnswerBar({ project }: { project: Project }) {
  const selling = sellingAnswer(project);
  const lots = project.lotsCurrent ?? project.lotsRezoning;
  const cells = [
    {
      label: "Status",
      value: STATUS_META[project.status].label,
      hint: statusHint(project),
    },
    {
      label: "Selling homes?",
      value: selling.label,
      hint: selling.detail,
    },
    {
      label: "Builder",
      value: project.builder ?? "",
      hint:
        project.developer && project.developer !== project.builder ? project.developer : undefined,
    },
    {
      label: "Lots",
      value: lots != null ? formatNumber(lots) : "",
      hint:
        project.lotsRezoning != null &&
        project.lotsCurrent != null &&
        project.lotsRezoning !== project.lotsCurrent
          ? `Rezoning materials cited ${formatNumber(project.lotsRezoning)}`
          : project.slug === "b-and-r-east-palatka-pud"
            ? "Planning Commission recommended maximum (not final ordinance)"
            : undefined,
    },
    {
      label: "County case",
      value: project.countyCase ?? "",
      hint: project.ordinance ? `Ordinance ${project.ordinance}` : undefined,
    },
    {
      label: "Last checked",
      value: formatDateShort(project.latestSummaryAt ?? project.updatedAt),
      hint: "From latest public-file summary on this site",
    },
  ].filter((c) => c.value && c.value !== "—");

  return (
    <section aria-label="Quick facts" className="mt-6 overflow-hidden border border-border bg-card">
      <div className="border-b border-border bg-secondary/40 px-4 py-2">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
          File at a glance
        </p>
      </div>
      <dl className="grid sm:grid-cols-2 lg:grid-cols-3">
        {cells.map((c) => (
          <div
            key={c.label}
            className="border-b border-border px-4 py-3 last:border-b-0 sm:border-r sm:odd:border-r lg:[&:nth-child(3n)]:border-r-0"
          >
            <dt className="text-xs uppercase tracking-[0.12em] text-subtle">{c.label}</dt>
            <dd className="mt-1 text-base font-semibold leading-snug text-fg">{c.value}</dd>
            {c.hint ? <p className="mt-1 text-xs leading-snug text-muted">{c.hint}</p> : null}
          </div>
        ))}
      </dl>
    </section>
  );
}
