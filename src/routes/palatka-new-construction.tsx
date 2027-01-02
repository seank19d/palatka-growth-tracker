import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { ProjectRecord } from "@/components/projects/project-record";
import { JsonLd } from "@/components/json-ld";
import { fetchProjects } from "@/lib/data/api";
import {
  buildFreshnessReport,
  formatFreshnessLine,
  summarizeFreshness,
} from "@/lib/data/freshness";
import { CITY_LIST, CITY_LIST_SOURCE } from "@/lib/data/city-projects";
import { CITY_HOMES_ANSWER, CITY_HOMES_QUESTION, CITY_HOMES_SOURCES } from "@/lib/data/city-homes";
import {
  COLLECTION_BRIEF,
  COLLECTION_CHECKED,
  COLLECTION_NOW,
  NEW_HOMES_SEO,
} from "@/lib/data/collection-homes";
import { IMPACT_FEES_SHORT } from "@/lib/data/impact-fees";
import { WATER_PAUSE_ANSWER } from "@/lib/data/water-pause";
import { shortCardBlurb } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd, itemListJsonLd, seo } from "@/lib/seo";

const SELLING_SLUGS = new Set(["collection-at-palatka", "nobles-crossing", "beverlys-crossing"]);

const PAGE_FAQS = [
  {
    question: "Which Palatka new-construction communities are listed as selling?",
    answer: `${COLLECTION_NOW} Nobles Crossing still publishes plans but showed a sold-out / new-releases banner on that check — confirm inventory live. Beverly's Crossing is custom new construction listed separately. Silver Bay is a 55+ community selling manufactured homes on rented lots.`,
  },
  {
    question: "Is Alford Farms selling in Palatka?",
    answer:
      "No. Alford Farms is an East Palatka PUD file (PUD24-000004) with an issued SJRWMD ERP — not a recorded plat and not a public sales opening. Use the East Palatka developments page for pipeline files.",
  },
  {
    question: "Could a city water pause affect new Palatka connections?",
    answer: WATER_PAUSE_ANSWER,
  },
] as const;

const TOC = [
  { id: "buy-now", label: "What you can buy now" },
  { id: "planned", label: "Approved or planned" },
  { id: "property-taxes", label: "Property taxes" },
  { id: "details", label: "Details and sources" },
  { id: "city-homes", label: "City-built homes" },
  { id: "city-list", label: "What else is being built" },
  { id: "selling-faq", label: "Quick answers" },
];

export const Route = createFileRoute("/palatka-new-construction")({
  loader: () => fetchProjects(),
  head: () => seo({ ...NEW_HOMES_SEO, path: "/palatka-new-construction", siteName: false }),
  component: PalatkaNewConstructionPage,
});

function PalatkaNewConstructionPage() {
  const projects = Route.useLoaderData();
  const selling = projects.filter((p) => SELLING_SLUGS.has(p.slug) || p.status === "selling");
  const freshness = summarizeFreshness(buildFreshnessReport(selling));
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Palatka new construction", path: "/palatka-new-construction" },
          ]),
          itemListJsonLd(
            "New home communities in and around Palatka, FL",
            selling.map((p) => ({
              name: p.name,
              path: `/developments/${p.slug}`,
              description: shortCardBlurb(p.latestSummary, 160),
            })),
          ),
          faqJsonLd([{ question: CITY_HOMES_QUESTION, answer: CITY_HOMES_ANSWER }, ...PAGE_FAQS]),
        ]}
      />
      <PageHead>
        <Kicker>Selling now</Kicker>
        <h1>New homes for sale in Palatka, FL</h1>
        <p className="lede">
          The Collection and Silver Bay are selling new homes in Palatka now, and Beverly’s Crossing
          sells custom builds just outside the city. Prices are what the seller advertised on the
          date shown, so confirm before you visit.
        </p>
      </PageHead>
      <PageBody toc={TOC}>
        <h2 id="buy-now" className="section-title">
          What you can buy now
        </h2>
        <ul className="entries">
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "collection-at-palatka" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              The Collection at Palatka
            </Link>{" "}
            by Century Complete. {COLLECTION_BRIEF} Checked {COLLECTION_CHECKED}.
          </li>
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "silver-bay" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Silver Bay
            </Link>{" "}
            for buyers 55 and over. Manufactured homes at about $225,000 to $250,000, plus lot rent
            of $550 to $650 a month, from an April 2026 post on its website.
          </li>
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "beverlys-crossing" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Beverly’s Crossing
            </Link>{" "}
            on Peniel Church Road. Two custom builds listed from $385,000 on December 26, 2026.
          </li>
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "nobles-crossing" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Nobles Crossing
            </Link>{" "}
            is worth a call first. Plans are listed from about $304,990, but the builder page says
            “Sold Out / New Releases Coming Soon.”
          </li>
        </ul>
        <h2 id="planned" className="section-title">
          Approved or planned, not for sale yet
        </h2>
        <ul className="entries">
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "mclaury-cove" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              McLaury Cove
            </Link>
            : 100 townhome lots in the first phase off St. Johns Avenue.
          </li>
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "sherwood-landing" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Sherwood Landing
            </Link>
            : up to 78 lots approved on Moody Road.
          </li>
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "davis-park" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Davis Park
            </Link>
            : a stormwater permit for 55 single-family lots.
          </li>
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "cypress-landing" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Cypress Landing
            </Link>
            : 64 to 68 townhomes proposed, with a stormwater permit pending.
          </li>
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "alford-farms" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Alford Farms
            </Link>
            : a 559-lot plan across the river in East Palatka.
          </li>
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "stella-oaks" }}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Stella Oaks
            </Link>
            : about 13 homes planned in Crescent City, waiting on utility funding and a permit.
          </li>
        </ul>
        <h2 id="property-taxes" className="section-title">
          Before you budget: property taxes
        </h2>
        <p className="mt-3 text-lg leading-relaxed">
          Florida’s homestead exemption is bigger for 2027, and you have to apply for it. It goes by
          where you lived on January 1, so if you move in later in 2027, your first year is 2028.{" "}
          <Link
            to="/guide/$slug"
            params={{ slug: "homestead-exemption" }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            See how much it covers and how to file
          </Link>
          .
        </p>
        <h2 id="building-fees" className="section-title">
          Building on your own lot?
        </h2>
        <p className="mt-3 text-lg leading-relaxed">
          {IMPACT_FEES_SHORT}{" "}
          <Link
            to="/guide/$slug"
            params={{ slug: "impact-fees" }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            See every fee, plus well, septic and permit costs
          </Link>
          .
        </p>
        <p className="mt-3 text-sm text-subtle" role="status">
          {formatFreshnessLine(freshness)}
        </p>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link
            to="/decide"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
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
        <h2 id="details" className="section-title">
          Details and sources
        </h2>
        <ul className="records">
          {selling.map((p) => (
            <ProjectRecord
              key={p.slug}
              project={p}
              meta={p.locationLabel}
              blurbLength={280}
              dateLabel="Source check"
              showSource
            />
          ))}
        </ul>
        <section className="mt-12 border-t border-border pt-8" aria-labelledby="city-homes">
          <h2 id="city-homes" className="font-display text-2xl font-semibold">
            {CITY_HOMES_QUESTION}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">{CITY_HOMES_ANSWER}</p>
          <ul className="mt-3 space-y-1 text-sm">
            {CITY_HOMES_SOURCES.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12 border-t border-border pt-8" aria-labelledby="city-list">
          <h2 id="city-list" className="font-display text-2xl font-semibold">
            What else is being built in the City of Palatka?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            These are the five housing projects on the City’s October 2026 list of major
            developments. The counts and years are the City’s. Our project pages note where other
            records disagree. St. Johns Cottages is for rent, and Silver Bay is already selling
            homes. Cypress Landing was listed for 2026, but its water district permit was still
            pending on January 2, 2027.
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {CITY_LIST.map((p) => (
              <li key={p.slug} className="py-3">
                <Link
                  to="/developments/$slug"
                  params={{ slug: p.slug }}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  {p.name}
                </Link>
                <p className="mt-0.5 text-base text-muted">
                  {p.units} units. {p.status}, completion listed as {p.completion}.
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            <a
              href={CITY_LIST_SOURCE.url}
              className="font-medium text-primary underline-offset-4 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {CITY_LIST_SOURCE.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </section>
        <section className="mt-12 border-t border-border pt-8" aria-labelledby="selling-faq">
          <h2 id="selling-faq" className="font-display text-2xl font-semibold">
            Quick answers
          </h2>
          <dl className="answers mt-4">
            {PAGE_FAQS.map((f) => (
              <div key={f.question}>
                <dt>{f.question}</dt>
                <dd>{f.answer}</dd>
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
          <Link
            to="/developments"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            development directory
          </Link>
          .
        </p>
      </PageBody>
    </main>
  );
}
