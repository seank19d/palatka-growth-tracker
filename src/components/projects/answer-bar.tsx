import { EXISTING_MARKET_SLUGS, RENTAL_SLUGS, STATUS_META, statusHint } from "@/lib/constants";
import { formatDateShort, formatNumber } from "@/lib/format";
import type { Project } from "@/lib/types";

function sellingAnswer({ slug, status }: Project): { label: string; detail: string } {
  if (RENTAL_SLUGS.has(slug))
    return { label: "No, for rent", detail: "Rental homes, not sold individually" };
  if (status === "selling")
    return { label: "Yes", detail: "Listed for sale / on the builder site" };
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
    <section aria-label="File at a glance" className="glance">
      <dl>
        {cells.map((c) => (
          <div key={c.label}>
            <dt>{c.label}</dt>
            <dd>
              {c.value}
              {c.hint ? <span>{c.hint}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
