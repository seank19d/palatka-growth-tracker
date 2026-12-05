import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { StatusBadge, ConfidenceBadge } from "@/components/projects/status-badge";
import { JsonLd } from "@/components/json-ld";
import { fetchProjects } from "@/lib/data/api";
import { formatDateShort, shortCardBlurb } from "@/lib/format";
import { breadcrumbJsonLd, seo } from "@/lib/seo";

const SELLING_SLUGS = new Set(["collection-at-palatka", "nobles-crossing", "beverlys-crossing"]);

export const Route = createFileRoute("/palatka-new-construction")({
  loader: () => fetchProjects(),
  head: () =>
    seo({
      title: "Palatka new construction homes currently selling",
      description:
        "Date-stamped builder availability for Palatka new construction — The Collection from $198,888, Nobles inventory caveats, and how they differ from East Palatka pipeline files.",
      path: "/palatka-new-construction",
    }),
  component: PalatkaNewConstructionPage,
});

function PalatkaNewConstructionPage() {
  const projects = Route.useLoaderData();
  const selling = projects.filter((p) => SELLING_SLUGS.has(p.slug) || p.status === "selling");
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Palatka new construction", path: "/palatka-new-construction" },
        ])}
      />
      <Kicker>Selling now</Kicker>
      <h1 className="mt-2 font-display text-4xl font-semibold">
        Palatka new construction homes currently selling
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted">
        Builder-listed inventory in Palatka city — not East Palatka pipeline files. Prices and
        availability change; every figure below is a dated advertised snapshot, not a quote.
      </p>
      <ul className="mt-8 space-y-6">
        {selling.map((p) => (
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
            <p className="mt-1 text-sm text-muted">{p.locationLabel}</p>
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
        Looking at East Palatka entitlements instead? See{" "}
        <Link
          to="/east-palatka-developments"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          East Palatka developments
        </Link>{" "}
        or the full{" "}
        <Link to="/developments" className="font-medium text-primary underline-offset-4 hover:underline">
          development directory
        </Link>
        .
      </p>
    </main>
  );
}
