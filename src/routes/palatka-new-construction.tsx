import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { StatusBadge, ConfidenceBadge } from "@/components/projects/status-badge";
import { JsonLd } from "@/components/json-ld";
import { fetchProjects } from "@/lib/data/api";
import {
  buildFreshnessReport,
  formatFreshnessLine,
  summarizeFreshness,
} from "@/lib/data/freshness";
import { formatDateShort, shortCardBlurb } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd, itemListJsonLd, seo } from "@/lib/seo";

const SELLING_SLUGS = new Set(["collection-at-palatka", "nobles-crossing", "beverlys-crossing"]);

const PAGE_FAQS = [
  {
    question: "Which Palatka new-construction communities are listed as selling?",
    answer:
      "Century Complete lists The Collection at Palatka as selling (directions address 2706 Cecille Ave; plan asks from about $214,990 as of a Dec 23, 2026 builder-page check; community header Starting from $266,990; available quick move-in homes at 256 and 264 Mango Dr; 1408 Carr St now marked Sold). Nobles Crossing still publishes plans but showed a sold-out / new-releases banner on that check — confirm inventory live. Beverly's Crossing is custom new construction listed separately.",
  },
  {
    question: "Is Alford Farms selling in Palatka?",
    answer:
      "No. Alford Farms is an East Palatka PUD file (PUD24-000004) with an issued SJRWMD ERP — not a recorded plat and not a public sales opening. Use the East Palatka developments page for pipeline files.",
  },
  {
    question: "Could a city water pause affect new Palatka connections?",
    answer:
      "On December 10, 2026 the City Commission approved Ordinance 2026-47 on first reading. Staff recommended a second reading and public hearing on January 14, 2027, and it takes effect only if adopted then. It would pause new City water commitments, new connections and meters, and larger meters for new demand until work at the R.C. Willis plant is finished (staff estimate: about September 2027), with a 12-month limit unless extended. Projects that already hold a valid written City water commitment are exempt; a plat, zoning approval or County permit alone is not enough. Sewer-only connections are not affected.",
  },
] as const;

export const Route = createFileRoute("/palatka-new-construction")({
  loader: () => fetchProjects(),
  head: () =>
    seo({
      title: "Palatka new construction homes currently selling",
      description:
        "Date-stamped builder availability for Palatka new construction — The Collection from about $214,990, Nobles inventory caveats, and how they differ from East Palatka pipeline files.",
      path: "/palatka-new-construction",
    }),
  component: PalatkaNewConstructionPage,
});

function PalatkaNewConstructionPage() {
  const projects = Route.useLoaderData();
  const selling = projects.filter((p) => SELLING_SLUGS.has(p.slug) || p.status === "selling");
  const freshness = summarizeFreshness(buildFreshnessReport(selling));
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Palatka new construction", path: "/palatka-new-construction" },
          ]),
          itemListJsonLd(
            "Palatka new construction homes currently selling",
            selling.map((p) => ({
              name: p.name,
              path: `/developments/${p.slug}`,
              description: shortCardBlurb(p.latestSummary, 160),
            })),
          ),
          faqJsonLd([...PAGE_FAQS]),
        ]}
      />
      <Kicker>Selling now</Kicker>
      <h1 className="mt-2 font-display text-4xl font-semibold">
        Palatka new construction homes currently selling
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted">
        Builder-listed inventory in Palatka city — not East Palatka pipeline files. Prices and
        availability change; every figure below is a dated advertised snapshot, not a quote.
      </p>
      <p className="mt-3 text-sm text-subtle" role="status">
        {formatFreshnessLine(freshness)}
      </p>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <Link to="/decide" className="font-medium text-primary underline-offset-4 hover:underline">
          Now or wait decision guide
        </Link>
        <Link to="/faq" className="font-medium text-primary underline-offset-4 hover:underline">
          Housing FAQ
        </Link>
        <Link
          to="/whats-new"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Latest verified updates
        </Link>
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
            {p.officialLinks?.[0]?.url ? (
              <p className="mt-2 text-sm">
                <a
                  href={p.officialLinks[0].url}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.officialLinks[0].label || "Primary source"}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      <section className="mt-12 border-t border-border pt-8" aria-labelledby="selling-faq">
        <h2 id="selling-faq" className="font-display text-2xl font-semibold">
          Quick answers
        </h2>
        <dl className="mt-4 space-y-5">
          {PAGE_FAQS.map((f) => (
            <div key={f.question}>
              <dt className="font-medium">{f.question}</dt>
              <dd className="mt-1 text-base leading-relaxed text-muted">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
      <p className="mt-10 text-base text-muted">
        Looking at East Palatka entitlements instead? See{" "}
        <Link
          to="/east-palatka-developments"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          East Palatka developments
        </Link>
        , the{" "}
        <Link
          to="/putnam-county-development-tracker"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Putnam FL case tracker
        </Link>
        , or the full{" "}
        <Link to="/developments" className="font-medium text-primary underline-offset-4 hover:underline">
          development directory
        </Link>
        .
      </p>
    </main>
  );
}
