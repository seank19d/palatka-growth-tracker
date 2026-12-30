import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPinned } from "lucide-react";
import { Kicker } from "@/components/brand/kicker";
import { PageHead } from "@/components/layout/page";
import { SiteLocator } from "@/components/maps/site-locator";
import { CountyMap } from "@/components/projects/county-map";
import { ProjectCard } from "@/components/projects/project-card";
import { ConfidenceBadge, StatusBadge } from "@/components/projects/status-badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { isPipelineProject, STATUS_META } from "@/lib/constants";
import { formatNumber } from "@/lib/format";
import { fetchProjects } from "@/lib/data/api";
import { ProjectFocusProvider } from "@/lib/project-focus";
import { COLLECTION_NOW } from "@/lib/data/collection-homes";
import { PAGE_SEO } from "@/lib/data/page-seo";
import { breadcrumbJsonLd, faqJsonLd, seo } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";

const HUB_FAQS = [
  {
    question: "Is Alford Farms selling?",
    answer:
      "No. Alford Farms is a Putnam County PUD file on SR 207 in East Palatka (PUD24-000004). SJRWMD issued environmental resource permit IND-107-224892-1 on November 25, 2025, approved transfer 224892-3 on September 15, 2026, and issued amenity-center permit 224892-2 on September 23, 2026. There is still no recorded plat and it is not selling. See the Alford Farms project page for the public-record status.",
  },
  {
    question: "Which communities are listed as selling?",
    answer: `${COLLECTION_NOW} Nobles Crossing still publishes plans but showed a sold-out / new-releases banner on that check — confirm inventory live. Beverly's Crossing is custom new construction listed separately. Silver Bay is a 55+ community selling manufactured homes on rented lots. Fairway Estates has a recorded plat only — not listed as selling here.`,
  },
  {
    question: "What else is planned in East Palatka besides Alford Farms?",
    answer:
      "Two rezoning requests, and neither has homes for sale. D.R. Horton’s plan near Putnam County Boulevard and East River Road (PUD26-000006) has a Planning Commission recommendation for up to 160 homes. County commissioners continued their hearing to January 22, 2027. The Fullwood Wright plan covers about 175 acres on East River Road (PUD26-000003). The Planning Commission recommended denial on December 9, and county commissioners make the final decision.",
  },
] as const;

export const Route = createFileRoute("/developments/")({
  loader: () => fetchProjects(),
  head: () => seo({ ...PAGE_SEO.developments, path: "/developments", siteName: false }),
  component: DevelopmentsPage,
});

const FILTERS = [
  { id: "all", label: "All" },
  { id: "pipeline", label: "Pipeline" },
  { id: "East Palatka", label: "East Palatka" },
  { id: "Palatka", label: "Palatka" },
  { id: "watch", label: "Watch list" },
] as const;

function pinAlfordFirst<T extends { slug: string }>(list: T[]): T[] {
  return [...list].sort((a, b) => {
    if (a.slug === "alford-farms") return -1;
    if (b.slug === "alford-farms") return 1;
    return 0;
  });
}

function DevelopmentsPage() {
  const projects = Route.useLoaderData();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const alford = useMemo(() => projects.find((p) => p.slug === "alford-farms") ?? null, [projects]);
  const filtered = useMemo(() => {
    const list = projects.filter((p) => {
      if (filter === "all") return true;
      if (filter === "pipeline") return isPipelineProject(p);
      if (filter === "watch") return p.confidence === "watch";
      return p.area === filter;
    });
    return filter === "all" ? pinAlfordFirst(list) : list;
  }, [projects, filter]);
  const counts = useMemo(() => {
    const tally: Record<string, number> = {};
    for (const f of FILTERS) {
      tally[f.id] = projects.filter((p) => {
        if (f.id === "all") return true;
        if (f.id === "pipeline") return isPipelineProject(p);
        if (f.id === "watch") return p.confidence === "watch";
        return p.area === f.id;
      }).length;
    }
    return tally;
  }, [projects]);
  const visibleSlugs = filtered.map((p) => p.slug);

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Developments", path: "/developments" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Palatka and East Palatka housing developments",
            numberOfItems: projects.length,
            itemListElement: projects.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              url: `https://www.palatkahomesreport.com/developments/${p.slug}`,
            })),
          },
          faqJsonLd([...HUB_FAQS]),
        ]}
      />
      <PageHead>
        <div className="file-head">
          <div>
            <Kicker>Developments</Kicker>
            <h1>Alford Farms and Palatka subdivisions</h1>
            <p className="lede">
              Looking for{" "}
              <Link
                to="/developments/$slug"
                params={{ slug: "alford-farms" }}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Alford Farms
              </Link>
              ? Start on the East Palatka PUD file on SR 207 — rezoning approved, ERP issued, still
              in the county file. Also watch{" "}
              <Link
                to="/developments/$slug"
                params={{ slug: "b-and-r-east-palatka-pud" }}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                PUD26-000006
              </Link>{" "}
              and{" "}
              <Link
                to="/developments/$slug"
                params={{ slug: "fulwood-wright-east-river" }}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                PUD26-000003
              </Link>{" "}
              on East River Road. Need keys this year? Collection is listed as selling; re-check
              Nobles inventory on the builder page (recent sold-out / new-releases banner).
            </p>
            <p className="lede">
              Every project currently published. Pipeline is still in the county file. Watch-list
              items are unconfirmed. Selling means the builder lists homes for sale.
            </p>
            <p className="mt-4 max-w-2xl text-muted">
              <strong className="font-medium text-fg">How to read a status:</strong> Concept is an
              idea. Rezoning is a county case. Selling means homes are listed for sale. Built-out is
              a finished community.
            </p>
          </div>
          {alford ? (
            <aside className="feature">
              <SiteLocator project={alford} span={300} />
              <div className="feature-body">
                <p className="kicker">Featured · East Palatka pipeline</p>
                <h2>{alford.name}</h2>
                <p className="text-muted">{alford.locationLabel}</p>
                <div className="record-badges mt-3">
                  <StatusBadge status={alford.status} />
                  <ConfidenceBadge confidence={alford.confidence} />
                </div>
                <p className="mt-3">
                  PUD24-000004 · SJRWMD ERP IND-107-224892-1 issued Nov 25, 2025 · no recorded plat
                  · not selling.
                </p>
                <dl className="project-card-facts">
                  <div>
                    <dt>Stage</dt>
                    <dd>{STATUS_META[alford.status].label}</dd>
                  </div>
                  <div>
                    <dt>Lots</dt>
                    <dd>{formatNumber(alford.lotsCurrent)}</dd>
                  </div>
                </dl>
                <Link
                  to="/developments/$slug"
                  params={{ slug: "alford-farms" }}
                  className="more-link mt-2"
                >
                  Full Alford Farms record
                  <ArrowRight aria-hidden />
                </Link>
              </div>
            </aside>
          ) : null}
        </div>
      </PageHead>
      <div className="wrap directory">
        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filter developments">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="chip"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
                <span>{counts[f.id]}</span>
              </button>
            ))}
          </div>
          <a href="#project-map" className="more-link">
            <MapPinned aria-hidden />
            Jump to the map
          </a>
        </div>
        <ProjectFocusProvider visibleSlugs={visibleSlugs}>
          <div className="card-grid">
            {filtered.length === 0 ? (
              <p className="empty">No projects in this filter.</p>
            ) : (
              filtered.map((p) => <ProjectCard key={p.slug} project={p} />)
            )}
          </div>
          <div id="project-map" className="mt-10 scroll-mt-24">
            <CountyMap projects={filtered.length ? filtered : projects} />
          </div>
        </ProjectFocusProvider>
        <section className="mt-14 max-w-3xl">
          <h2 className="section-title">Common questions</h2>
          <Accordion type="single" collapsible className="mt-4">
            {HUB_FAQS.map((f) => (
              <AccordionItem key={f.question} value={f.question}>
                <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
                <AccordionContent className="leading-relaxed">
                  {f.question === "Is Alford Farms selling?" ? (
                    <>
                      No. Alford Farms is a Putnam County PUD file on SR 207 in East Palatka
                      (PUD24-000004). SJRWMD issued environmental resource permit IND-107-224892-1
                      on November 25, 2025. There is still no recorded plat and it is not selling.
                      See the{" "}
                      <Link
                        to="/developments/$slug"
                        params={{ slug: "alford-farms" }}
                        className="font-medium text-primary underline-offset-4 hover:underline"
                      >
                        Alford Farms project page
                      </Link>{" "}
                      for the public-record status.
                    </>
                  ) : (
                    f.answer
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
    </main>
  );
}
