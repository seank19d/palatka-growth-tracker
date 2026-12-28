import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { StatusBadge, ConfidenceBadge } from "@/components/projects/status-badge";
import { JsonLd } from "@/components/json-ld";
import { fetchProjects } from "@/lib/data/api";
import { PAGE_SEO } from "@/lib/data/page-seo";
import {
  buildFreshnessReport,
  formatFreshnessLine,
  summarizeFreshness,
} from "@/lib/data/freshness";
import { formatDateShort, formatNumber, shortCardBlurb, isoDay } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd, itemListJsonLd, seo } from "@/lib/seo";

const PAGE_FAQS = [
  {
    question: "Is anything in East Palatka selling new homes yet?",
    answer:
      "The large named pipeline files on this page — Alford Farms, PUD26-000006 (BNR / Horton), and PUD26-000003 (Fullwood Wright) — are not listed as selling here. For builder-listed inventory, see Palatka new construction in the city.",
  },
  {
    question: "What is the difference between Alford Farms and PUD26-000006?",
    answer:
      "Alford Farms is PUD24-000004 on SR 207 / Alford Road with an issued SJRWMD ERP. PUD26-000006 is a separate BNR / D.R. Horton case at Putnam County Blvd / East River Road (PC recommended 160 units; Dec 8 BOCC continued to Jan 22, 2027). PUD26-000003 (Fullwood Wright) is another East River Road filing — Dec 9 Planning recommended denial; BOCC decides later.",
  },
] as const;

export const Route = createFileRoute("/east-palatka-developments")({
  loader: () => fetchProjects(),
  head: () =>
    seo({ ...PAGE_SEO.eastPalatka, path: "/east-palatka-developments", siteName: false }),
  component: EastPalatkaDevelopmentsPage,
});

function EastPalatkaDevelopmentsPage() {
  const projects = Route.useLoaderData();
  const east = projects.filter((p) => p.area === "East Palatka");
  const freshness = summarizeFreshness(buildFreshnessReport(east));
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "East Palatka developments", path: "/east-palatka-developments" },
          ]),
          itemListJsonLd(
            "New homes and subdivisions in East Palatka, FL",
            east.map((p) => ({
              name: p.name,
              path: `/developments/${p.slug}`,
              description: shortCardBlurb(p.latestSummary, 160),
            })),
          ),
          faqJsonLd([...PAGE_FAQS]),
        ]}
      />
      <Kicker>East Palatka</Kicker>
      <h1 className="mt-2 font-display text-4xl font-semibold">
        New homes and subdivisions in East Palatka, FL
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted">
        None of the large planned subdivisions in East Palatka is selling homes yet. If you need a
        house now, see{" "}
        <Link
          to="/palatka-new-construction"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          new homes for sale in Palatka
        </Link>
        , across the river.
      </p>
      <h2 className="mt-8 font-display text-2xl font-semibold">Where each one stands</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-lg leading-relaxed">
        <li>
          <Link
            to="/developments/$slug"
            params={{ slug: "alford-farms" }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Alford Farms
          </Link>{" "}
          on SR 207 has a 559-lot plan and a state stormwater permit. Lots are not recorded and no
          homes are for sale.
        </li>
        <li>
          <Link
            to="/developments/$slug"
            params={{ slug: "b-and-r-east-palatka-pud" }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            BNR / D.R. Horton on East River Road
          </Link>{" "}
          is asking for up to 165 homes. Planners recommended 160. The county hearing was continued to
          January 22, 2027, but confirm the date because the county calendar does not list it.
        </li>
        <li>
          <Link
            to="/developments/$slug"
            params={{ slug: "fulwood-wright-east-river" }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Fullwood Wright on East River Road
          </Link>{" "}
          covers about 175 acres. On December 9, 2026 the Planning Commission recommended denial. County
          commissioners make the final decision.
        </li>
        <li>
          <Link
            to="/developments/$slug"
            params={{ slug: "american-gardens" }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            American Gardens
          </Link>{" "}
          is an existing neighborhood of large lots, with a median of 2.35 acres. Expect resale homes
          and vacant land, not a builder’s sales office.
        </li>
      </ul>
      <p className="mt-3 text-sm text-subtle" role="status">
        {formatFreshnessLine(freshness)}
      </p>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <Link to="/whats-new" className="font-medium text-primary underline-offset-4 hover:underline">
          Latest updates
        </Link>
      </p>
      <h2 className="mt-10 font-display text-2xl font-semibold">Details and sources</h2>
      <ul className="mt-4 space-y-6">
        {east.map((p) => (
          <li key={p.slug} className="border-t border-border pt-6">
            <div className="flex flex-wrap gap-2">
              <StatusBadge status={p.status} />
              <ConfidenceBadge confidence={p.confidence} />
            </div>
            <h3 className="mt-2 font-display text-xl font-semibold">
              <Link
                to="/developments/$slug"
                params={{ slug: p.slug }}
                className="text-primary underline-offset-4 hover:underline"
              >
                {p.name}
              </Link>
            </h3>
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
                <time dateTime={isoDay(p.latestSummaryAt)}>{formatDateShort(p.latestSummaryAt)}</time>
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
      <section className="mt-12 border-t border-border pt-8" aria-labelledby="east-faq">
        <h2 id="east-faq" className="font-display text-2xl font-semibold">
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
