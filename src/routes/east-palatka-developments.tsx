import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { StatusBadge, ConfidenceBadge } from "@/components/projects/status-badge";
import { JsonLd } from "@/components/json-ld";
import { fetchProjects } from "@/lib/data/api";
import { formatDateShort, formatNumber, shortCardBlurb } from "@/lib/format";
import { breadcrumbJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/east-palatka-developments")({
  loader: () => fetchProjects(),
  head: () =>
    seo({
      title: "East Palatka subdivisions and planned housing",
      description:
        "East Palatka pipeline: Alford Farms PUD24-000004 (ERP issued/transferred), reported PUD26-000006, and unconfirmed East River Road — entitlements, not homes for sale.",
      path: "/east-palatka-developments",
    }),
  component: EastPalatkaDevelopmentsPage,
});

function EastPalatkaDevelopmentsPage() {
  const projects = Route.useLoaderData();
  const east = projects.filter((p) => p.area === "East Palatka");
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "East Palatka developments", path: "/east-palatka-developments" },
        ])}
      />
      <Kicker>East Palatka</Kicker>
      <h1 className="mt-2 font-display text-4xl font-semibold">
        East Palatka subdivisions and planned housing
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted">
        Entitled and reported files on the St. Augustine side of the river. A PUD case or SJRWMD
        permit is not a recorded plat and not a sales opening.
      </p>
      <ul className="mt-8 space-y-6">
        {east.map((p) => (
          <li key={p.slug} className="border-t border-border pt-6">
            <div className="flex flex-wrap gap-2">
              <StatusBadge status={p.status} />
              <ConfidenceBadge confidence={p.confidence} />
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold">
              <Link
                to="/developments/$slug"
                params={{ slug: p.slug }}
                className="text-primary underline-offset-4 hover:underline"
              >
                {p.name}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-muted">
              {p.locationLabel}
              {p.countyCase ? ` · ${p.countyCase}` : ""}
              {p.lotsCurrent != null ? ` · ${formatNumber(p.lotsCurrent)} lots (layout)` : ""}
              {p.lotsRezoning != null ? ` · up to ${formatNumber(p.lotsRezoning)} at rezoning` : ""}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {shortCardBlurb(p.latestSummary, 280)}
            </p>
            {p.latestSummaryAt ? (
              <p className="mt-2 text-sm text-subtle">
                Source check{" "}
                <time dateTime={p.latestSummaryAt}>{formatDateShort(p.latestSummaryAt)}</time>
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="mt-10 text-base text-muted">
        Want builder-listed inventory in Palatka city? See{" "}
        <Link
          to="/palatka-new-construction"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Palatka new construction
        </Link>
        . For case IDs and Florida jurisdiction notes, open the{" "}
        <Link
          to="/putnam-county-development-tracker"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Putnam County FL development tracker
        </Link>
        .
      </p>
    </main>
  );
}
