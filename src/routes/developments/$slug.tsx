import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, MapPin } from "lucide-react";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { ProjectAnswerBar } from "@/components/projects/answer-bar";
import { MapEmbed } from "@/components/projects/map-embed";
import { ProductBlock } from "@/components/guide/product-block";
import { OfficialSources } from "@/components/projects/official-sources";
import { StatusPipeline } from "@/components/projects/status-pipeline";
import { Timeline } from "@/components/projects/timeline";
import { ConfidenceBadge, StatusBadge } from "@/components/projects/status-badge";
import { JsonLd } from "@/components/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { statusHint } from "@/lib/constants";
import { CITY_PROJECT_SEO } from "@/lib/data/city-projects";
import { STELLA_OAKS_SEO } from "@/lib/data/stella-oaks";
import { COLLECTION_CHECKED, COLLECTION_HOMES, COLLECTION_SEO } from "@/lib/data/collection-homes";
import { NOBLES_CHECKED } from "@/lib/data/nobles-crossing";
import { PROJECT_SEO } from "@/lib/data/page-seo";
import { PROJECT_FAQS } from "@/lib/data/project-faqs";
import { formatDateShort, formatNumber, isoDay } from "@/lib/format";
import { fetchProjectPage } from "@/lib/data/api";
import { breadcrumbJsonLd, faqJsonLd, seo, truncateMetaDescription } from "@/lib/seo";

/** Legacy Collection slug aliases → canonical project slug (301). */
const COLLECTION_SLUG_ALIASES: Record<string, string> = {
  "the-collection-at-17th-street": "collection-at-palatka",
  "collection-at-17th-street": "collection-at-palatka",
  "the-collection-at-palatka": "collection-at-palatka",
};

export const Route = createFileRoute("/developments/$slug")({
  beforeLoad: ({ params }) => {
    const canonical = COLLECTION_SLUG_ALIASES[params.slug];
    if (canonical) {
      throw redirect({
        to: "/developments/$slug",
        params: { slug: canonical },
        statusCode: 301,
      });
    }
  },
  loader: async ({ params }) => {
    // Auto watch-* pages are unpublished; 404 rather than serving wrong-state records.
    if (params.slug.startsWith("watch-")) throw notFound();
    const page = await fetchProjectPage({ data: params.slug });
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    if (!p) return seo({ title: "Development", path: "/developments" });
    const custom =
      PROJECT_SEO[p.slug] ??
      CITY_PROJECT_SEO[p.slug] ??
      (p.slug === "stella-oaks"
        ? STELLA_OAKS_SEO
        : p.slug === "collection-at-palatka"
          ? COLLECTION_SEO
          : p.slug === "nobles-crossing"
            ? {
                title: "Nobles Crossing Palatka: Century Complete homes",
                description: `Nobles Crossing at 157 Newcastle Road in Palatka: plans from about $304,990, but the builder page said sold out on ${NOBLES_CHECKED}. Check before you go.`,
              }
            : p.slug === "b-and-r-east-palatka-pud"
              ? {
                  title: "D.R. Horton plan on East River Road, East Palatka",
                  description:
                    "A D.R. Horton plan for up to 160 homes at Putnam County Blvd and East River Road (PUD26-000006). County hearing continued to Jan 22, 2027. Not for sale.",
                }
              : p.slug === "fulwood-wright-east-river"
                ? {
                    title: "Fullwood Wright plan on East River Road",
                    description:
                      "A housing plan for about 175 acres on East River Road (PUD26-000003). Planners recommended denial on Dec 9, 2026. County commissioners decide. Not for sale.",
                  }
                : p.slug === "east-river-road"
                  ? {
                      title: "East River Road, East Palatka: two housing plans",
                      description:
                        "Two rezoning requests are pending on East River Road in East Palatka, FL: a D.R. Horton plan and Fullwood Wright. See where each stands. No homes for sale.",
                    }
                  : p.slug === "fairway-estates"
                    ? {
                        title: "Fairway Estates Palatka: six-lot recorded plat",
                        description:
                          "Fairway Estates at Moseley Ave, Palatka: six single-family lots, Plat Book 7 / Page 17 (Res 2025-R-32). No homes on record or for sale as of Dec 26, 2026.",
                      }
                    : p.slug === "davis-park"
                      ? {
                          title: "Davis Park Palatka: 55-home subdivision permit",
                          description:
                            "Davis Park off Davis Lake Road, Palatka: SJRWMD permit 207005-2 issued Nov 2, 2026 for 55 single-family lots on 13.39 acres. No homes listed for sale yet.",
                        }
                      : p.slug === "cypress-landing"
                        ? {
                            title: "Cypress Landing Palatka: townhomes proposed",
                            description:
                              "Cypress Landing at St. Johns Ave and Zeagler Dr, Palatka: 64 to 68 townhomes proposed. City zoning approved in 2025, stormwater permit pending. Not for sale.",
                          }
                        : p.slug === "american-gardens"
                          ? {
                              title: "American Gardens, East Palatka: homes and lots",
                              description:
                                "American Gardens in East Palatka: 194 county parcels, median 2.35 acres. 91 are classed as mobile homes, 36 as single-family, 37 as vacant. Checked Dec 27, 2026.",
                            }
                          : p.slug === "interlachen-lakes"
                            ? {
                                title: "Interlachen Lakes Estates, FL: lots on record",
                                description:
                                  "Interlachen Lakes Estates in Putnam County, Florida: 17,990 parcels, 13,818 of them classed as vacant. What to ask before buying a lot. Checked Dec 27, 2026.",
                              }
                            : p.slug === "palatka-riverfront-infill"
                              ? {
                                  title: "Downtown Palatka housing and riverfront filings",
                                  description:
                                    "Downtown Palatka: a hotel and restaurant plan approved June 11, 2026 and one new home design approved Nov 5. No large housing project found on file.",
                                }
                              : {
                                  title: `${p.name} in ${p.area}, FL — status and public record`,
                                  description: truncateMetaDescription(
                                    p.latestSummary ??
                                      `${p.name} in ${p.area}, Putnam County, Florida.`,
                                  ),
                                });
    return seo({
      ...custom,
      path: `/developments/${p.slug}`,
      siteName: !(p.slug in PROJECT_SEO) && custom !== COLLECTION_SEO,
    });
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project, milestones, updates, products, keysProducts } = Route.useLoaderData();
  const faqs = PROJECT_FAQS[project.slug] ?? [];
  const facts = [
    { label: "Area", value: project.area },
    { label: "Location", value: project.locationLabel },
    { label: "Acres", value: project.acres != null ? formatNumber(project.acres) : null },
    {
      label: "Lots (best known)",
      value: project.lotsCurrent != null ? formatNumber(project.lotsCurrent) : null,
    },
    {
      label: "Lots at rezoning",
      value: project.lotsRezoning != null ? formatNumber(project.lotsRezoning) : null,
    },
    {
      label: "Commercial sq ft",
      value: project.commercialSqft ? formatNumber(project.commercialSqft) : null,
    },
    { label: "Builder / agent", value: project.builder },
    { label: "Applicant / developer", value: project.developer },
    { label: "County case", value: project.countyCase },
    { label: "Ordinance", value: project.ordinance },
    { label: "SJRWMD file", value: project.sjrwmdFile },
  ].filter((f) => f.value);
  const toc = [
    { id: "summary", label: "Latest summary" },
    ...(project.slug === "collection-at-palatka"
      ? [{ id: "homes-listed", label: "Quick move-in homes" }]
      : []),
    { id: "file-facts", label: "File facts" },
    { id: "verify", label: "Verify yourself" },
    { id: "timeline", label: "Timeline" },
    { id: "updates", label: "Updates" },
    ...(faqs.length ? [{ id: "questions", label: "Common questions" }] : []),
  ];

  return (
    <main>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Place",
            name: project.name,
            url: `https://www.palatkahomesreport.com/developments/${project.slug}`,
            description: project.latestSummary,
            address: {
              "@type": "PostalAddress",
              addressLocality: project.area,
              addressRegion: "FL",
              addressCountry: "US",
            },
            geo:
              project.lat != null && project.lng != null
                ? { "@type": "GeoCoordinates", latitude: project.lat, longitude: project.lng }
                : undefined,
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Developments", path: "/developments" },
            { name: project.name, path: `/developments/${project.slug}` },
          ]),
          ...(faqs.length ? [faqJsonLd(faqs)] : []),
        ]}
      />
      <PageHead>
        <div className="file-head">
          <div>
            <Link to="/developments" className="file-back">
              <ArrowLeft aria-hidden />
              All developments
            </Link>
            <Kicker className="mt-3">Project file</Kicker>
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusBadge status={project.status} />
              <ConfidenceBadge confidence={project.confidence} />
            </div>
            <h1>{project.name}</h1>
            <p className="mt-2 inline-flex items-center gap-1.5 text-muted">
              <MapPin className="size-4 text-primary" strokeWidth={1.75} />
              {project.locationLabel}
            </p>
            {project.slug === "alford-farms" ? (
              <>
                <p className="lede">
                  East Palatka PUD on SR 207 at Alford Road — Putnam case PUD24-000004. SJRWMD ERP
                  IND-107-224892-1 issued Nov 25, 2025; transfer 224892-3 approved Sep 15, 2026;
                  amenity-center permit 224892-2 issued Sep 23, 2026. Open the file below; no
                  recorded plat and not listed as selling yet. D.R. Horton is named as an agent in
                  the county file, not a public model-home community.
                </p>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                  Flood-map note: FIRM 12107C0212C.
                </p>
              </>
            ) : project.slug === "nobles-crossing" ? (
              <p className="lede">
                Century Complete community at 157 Newcastle Road in Palatka. Plans are listed from
                about $304,990, but the builder page still said “Sold Out / New Releases Coming
                Soon” on {NOBLES_CHECKED}, so call before you visit. Separate from The Collection at
                Palatka.
              </p>
            ) : project.slug === "b-and-r-east-palatka-pud" ? (
              <>
                <p className="lede">
                  Putnam case PUD26-000006 — BNR Palatka LLC with D.R. Horton as agent at Putnam
                  County Blvd / East River Road. Planning Commission recommended a 160-unit cap (Nov
                  4, 2026); Dec 8 BOCC continued first reading under draft Ordinance 2026-022 to Jan
                  22, 2027. The county calendar lists no Jan 22 meeting, so confirm the date before
                  you go. At the Dec 8 hearing Horton asked for up to 165 homes / 4,500 sq ft lots;
                  staff materials also discuss up to 189 — those figures are not stored as lot
                  counts here. Separate from Alford Farms and from PUD26-000003. Not selling.
                </p>
                <p className="mt-2 text-base text-muted">
                  Related:{" "}
                  <Link
                    to="/developments/$slug"
                    params={{ slug: "fulwood-wright-east-river" }}
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    PUD26-000003 Fullwood Wright
                  </Link>
                  {" · "}
                  <Link
                    to="/developments/$slug"
                    params={{ slug: "east-river-road" }}
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    East River Road index
                  </Link>
                  {" · "}
                  <Link
                    to="/putnam-county-development-tracker"
                    hash="hearing-calendar"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Hearing calendar
                  </Link>
                </p>
              </>
            ) : project.slug === "fulwood-wright-east-river" ? (
              <>
                <p className="lede">
                  Putnam case PUD26-000003 — Fullwood Wright Properties on about 175 acres along
                  East River Road / Fulwood Road (old River Bend Estates area). Dec 9, 2026 Planning
                  Commission unanimously recommended denial — advisory only; BOCC decides later.
                  Staff draft unit maxima are filing figures only — lot fields stay blank until
                  final action. Not a recorded plat and not selling.
                </p>
                <p className="mt-2 text-base text-muted">
                  Related:{" "}
                  <Link
                    to="/developments/$slug"
                    params={{ slug: "b-and-r-east-palatka-pud" }}
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    PUD26-000006 BNR / Horton
                  </Link>
                  {" · "}
                  <Link
                    to="/developments/$slug"
                    params={{ slug: "east-river-road" }}
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    East River Road index
                  </Link>
                </p>
              </>
            ) : project.slug === "east-river-road" ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                Open the published East River Road cases:{" "}
                <Link
                  to="/developments/$slug"
                  params={{ slug: "b-and-r-east-palatka-pud" }}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  PUD26-000006 (BNR / Horton)
                </Link>
                {" and "}
                <Link
                  to="/developments/$slug"
                  params={{ slug: "fulwood-wright-east-river" }}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  PUD26-000003 (Fullwood Wright)
                </Link>
                .
              </p>
            ) : null}
          </div>
          {project.lat != null && project.lng != null ? (
            <MapEmbed lat={project.lat} lng={project.lng} label={project.name} />
          ) : null}
        </div>
      </PageHead>
      <div className="wrap file-top">
        <ProjectAnswerBar project={project} />

        <div className="mt-8">
          <StatusPipeline current={project.status} />
          <p className="pipeline-hint">{statusHint(project)}</p>
        </div>
      </div>
      <PageBody toc={toc}>
        <section aria-labelledby="summary">
          <h2 id="summary" className="section-title">
            Latest summary
          </h2>
          <p className="mt-1 text-sm text-subtle">
            <time dateTime={isoDay(project.latestSummaryAt)}>
              {formatDateShort(project.latestSummaryAt)}
            </time>
          </p>
          <p className="mt-3 max-w-prose text-lg leading-relaxed">{project.latestSummary}</p>
          {project.unitsNote ? (
            <p className="mt-4 max-w-prose leading-relaxed text-muted">{project.unitsNote}</p>
          ) : null}
        </section>

        {project.slug === "collection-at-palatka" ? (
          <section className="mt-12" aria-labelledby="homes-listed">
            <h2 id="homes-listed" className="section-title">
              Quick move-in homes
            </h2>
            <p className="mt-1 text-base text-muted">
              From the builder page on {COLLECTION_CHECKED}. Move-in months are the builder’s
              estimates.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {COLLECTION_HOMES.map((home) => (
                <li key={home.address} className="home-card">
                  <p className="home-price">{home.price}</p>
                  <p className="font-semibold">{home.address}</p>
                  {home.priceNote ? (
                    <p className="text-base font-medium text-primary">{home.priceNote}</p>
                  ) : null}
                  <p className="mt-1 text-base text-muted">
                    {home.plan} plan: {home.size}
                  </p>
                  <p className="text-base text-muted">Move-in: {home.moveIn}</p>
                  <a
                    href={home.url}
                    className="mt-2 inline-block font-medium text-primary underline-offset-4 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Builder listing
                    <span className="sr-only"> for {home.address} (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.slug === "collection-at-palatka" || project.slug === "nobles-crossing" ? (
          <aside className="callout mt-6" role="note">
            <p>Builder inventory changes without notice</p>
            <p className="mt-1">
              Dollar figures and move-in addresses on this page are dated snapshots from the builder
              site. Confirm live pricing and availability there before you plan a closing or tour.
            </p>
          </aside>
        ) : null}

        <section className="mt-12" aria-labelledby="file-facts">
          <h2 id="file-facts" className="section-title">
            File facts
          </h2>
          <p className="mt-1 text-base text-muted">Numbers from the public file.</p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="border border-border bg-card px-4 py-3 rounded-lg">
                <dt className="text-xs text-subtle">{f.label}</dt>
                <dd className="mt-1 font-semibold leading-snug break-words">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <OfficialSources project={project} />

        {keysProducts?.length &&
        (project.slug === "collection-at-palatka" || project.slug === "nobles-crossing") ? (
          <div className="mt-10">
            <ProductBlock products={keysProducts} heading="Closing soon essentials" />
            <p className="mt-3 text-base leading-relaxed text-muted">
              Closing soon on Collection or Nobles? Take a real kit to the walkthrough — tester,
              caulk, and a basic tool kit beat arguing after the sofa’s in.{" "}
              <Link
                to="/punch"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Closing-week list
              </Link>
              .
            </p>
          </div>
        ) : null}

        <section className="mt-12" aria-labelledby="timeline">
          <h2 id="timeline" className="section-title">
            Timeline
          </h2>
          <div className="mt-6">
            <Timeline milestones={milestones} />
          </div>
        </section>

        <section className="mt-12" aria-labelledby="updates">
          <h2 id="updates" className="section-title">
            Updates
          </h2>
          {updates.length === 0 ? (
            <p className="mt-3 text-muted">No dated updates beyond the milestone file.</p>
          ) : (
            <ul className="mt-2">
              {updates.map((u) => (
                <li key={u.id} className="border-b border-border py-5">
                  <time dateTime={isoDay(u.createdAt)} className="text-sm text-subtle">
                    {formatDateShort(u.createdAt)}
                  </time>
                  <h3 className="mt-1 font-display text-lg font-semibold leading-snug">
                    {u.title}
                  </h3>
                  <p className="mt-1 text-muted">{u.body}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        {project.slug === "alford-farms" ||
        project.slug === "collection-at-palatka" ||
        project.slug === "nobles-crossing" ||
        project.slug === "beverlys-crossing" ? (
          <section className="mt-12">
            <h2 className="section-title">Lists for the move</h2>
            <p className="mt-2 max-w-prose text-base leading-relaxed text-muted">
              Short practical lists on this site — storm season, the truck, closing week, first
              summer, well lots, the desk, and the yard. No brokerage pitch.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-base">
              <li>
                <Link
                  to="/storm"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Storm list
                </Link>
              </li>
              <li>
                <Link
                  to="/move"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Moving list
                </Link>
              </li>
              <li>
                <Link
                  to="/punch"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Closing-week list
                </Link>
              </li>
              <li>
                <Link
                  to="/summer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  First summer
                </Link>
              </li>
              <li>
                <Link
                  to="/well"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Well lot list
                </Link>
              </li>
              <li>
                <Link
                  to="/office"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Work-from-home list
                </Link>
              </li>
              <li>
                <Link
                  to="/yard"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Yard and porch list
                </Link>
              </li>
              <li>
                <Link
                  to="/guide/$slug"
                  params={{ slug: "cost-of-living" }}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Cost of living
                </Link>
              </li>
              <li>
                <Link
                  to="/guide/$slug"
                  params={{ slug: "utilities" }}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Utilities
                </Link>
              </li>
            </ul>
          </section>
        ) : null}

        {faqs.length ? (
          <section className="mt-12" aria-labelledby="questions">
            <h2 id="questions" className="section-title">
              {project.slug === "alford-farms"
                ? "Is Alford Farms approved, selling, or still a county file?"
                : "Common questions"}
            </h2>
            <Accordion type="single" collapsible className="mt-4">
              {faqs.map((f) => (
                <AccordionItem key={f.question} value={f.question}>
                  <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
                  <AccordionContent className="leading-relaxed">{f.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ) : null}

        {products?.length ? (
          <div className="mt-12">
            <ProductBlock products={products} heading="For the move-in week" />
            {project.slug === "collection-at-palatka" ||
            project.slug === "nobles-crossing" ||
            project.slug === "beverlys-crossing" ? (
              <p className="mt-4 text-base text-muted">
                Closing this month?{" "}
                <Link
                  to="/punch"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  First-week list
                </Link>
                . Truck booked?{" "}
                <Link
                  to="/move"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Moving list
                </Link>
                . First summer?{" "}
                <Link
                  to="/summer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Humidity and west glass
                </Link>
                . Storm season?{" "}
                <Link
                  to="/storm"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Storm list
                </Link>
                . Well lot?{" "}
                <Link
                  to="/well"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Well list
                </Link>
                . Working from the house?{" "}
                <Link
                  to="/office"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Office list
                </Link>
                . Yard and porch?{" "}
                <Link
                  to="/yard"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Yard list
                </Link>
                .
              </p>
            ) : null}
          </div>
        ) : null}
      </PageBody>
    </main>
  );
}
