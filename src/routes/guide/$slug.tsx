import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { GuideGlyph } from "@/components/brand/guide-glyph";
import { PageBody, PageHead } from "@/components/layout/page";
import { GuideProse } from "@/components/guide/prose";
import { ProductBlock } from "@/components/guide/product-block";
import { JsonLd } from "@/components/json-ld";
import { formatDateShort, slugId } from "@/lib/format";
import { External, GuideAnswers, LINK } from "@/components/guide/answers";
import { HomesteadFiling } from "@/components/guide/homestead-answers";
import { ImpactFeeTables } from "@/components/guide/impact-fee-tables";
import { UtilityContacts, UtilityFaq } from "@/components/guide/utility-answers";
import { fetchGuidePage } from "@/lib/data/api";
import { HOMESTEAD_FAQS, HOMESTEAD_SOURCES } from "@/lib/data/homestead";
import { IMPACT_FEE_FAQS, IMPACT_FEE_SOURCES } from "@/lib/data/impact-fees";
import { GUIDE_SOURCES } from "@/lib/data/local-services";
import { SHOPPING_FAQS, SHOPPING_SOURCES } from "@/lib/data/new-stores";
import { GUIDE_SEO } from "@/lib/data/page-seo";
import { UTILITY_FAQS } from "@/lib/data/utility-contacts";
import { breadcrumbJsonLd, faqJsonLd, seo } from "@/lib/seo";
import type { GuideSection } from "@/lib/types";

const SCHOOLS_CALLOUT: GuideSection = {
  callout: {
    title: "Do not trust marketing maps",
    body: "A new PUD will eventually get a school assignment. Until Putnam County School District says so in writing, assume nothing. Call the district with the parcel number.",
  },
};

function withSchoolsCallout(slug: string, sections: GuideSection[]): GuideSection[] {
  if (slug !== "schools") return sections;
  const has = sections.some((s) => s.callout?.title?.toLowerCase().includes("marketing maps"));
  if (has) {
    return sections.map((s) =>
      s.callout?.title?.toLowerCase().includes("marketing maps") ? SCHOOLS_CALLOUT : s,
    );
  }
  return [...sections, SCHOOLS_CALLOUT];
}

export const Route = createFileRoute("/guide/$slug")({
  loader: async ({ params }) => {
    const page = await fetchGuidePage({ data: params.slug });
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) =>
    seo({
      title: loaderData?.page.title ?? "Guide",
      description: loaderData?.page.excerpt ?? "",
      path: loaderData ? `/guide/${loaderData.page.slug}` : "/guide",
      siteName: !(loaderData && loaderData.page.slug in GUIDE_SEO),
      ...(loaderData ? GUIDE_SEO[loaderData.page.slug] : undefined),
    }),
  component: GuidePage,
});

function GuidePage() {
  const { page, nav, products } = Route.useLoaderData();
  const sections = withSchoolsCallout(page.slug, page.sections);
  const sources = GUIDE_SOURCES[page.slug];
  const toc = [
    ...(page.slug === "utilities"
      ? [{ id: "utility-contacts", label: "Phone numbers and office hours" }]
      : []),
    ...(page.slug === "impact-fees"
      ? [
          { id: "county-impact-fees", label: "What the county charges" },
          { id: "city-impact-fees", label: "What the City of Palatka charges" },
        ]
      : []),
    ...sections.flatMap((s) => (s.heading ? [{ id: slugId(s.heading), label: s.heading }] : [])),
    ...(page.slug === "utilities" ? [{ id: "utility-faq", label: "Common questions" }] : []),
    ...(page.slug === "homestead-exemption"
      ? [
          { id: "homestead-filing", label: "Where to file" },
          { id: "homestead-faq", label: "Common questions" },
        ]
      : []),
    ...(page.slug === "impact-fees" ? [{ id: "impact-fees-faq", label: "Common questions" }] : []),
    ...(page.slug === "shopping" ? [{ id: "shopping-faq", label: "Common questions" }] : []),
  ];
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Living guide", path: "/guide" },
            { name: page.navLabel, path: `/guide/${page.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: page.title,
            description: page.excerpt,
            dateModified: page.lastRefreshedAt,
            about: {
              "@type": "Place",
              name: "Palatka, East Palatka, and Putnam County, Florida",
            },
          },
          ...(page.slug === "utilities" ? [faqJsonLd([...UTILITY_FAQS])] : []),
          ...(page.slug === "homestead-exemption" ? [faqJsonLd([...HOMESTEAD_FAQS])] : []),
          ...(page.slug === "impact-fees" ? [faqJsonLd([...IMPACT_FEE_FAQS])] : []),
          ...(page.slug === "shopping" ? [faqJsonLd([...SHOPPING_FAQS])] : []),
        ]}
      />
      <PageHead>
        <Link to="/guide" className="file-back">
          <ArrowLeft aria-hidden />
          Living guide
        </Link>
        <div className="guide-title">
          <GuideGlyph slug={page.slug} className="guide-glyph" />
          <h1>{page.title}</h1>
        </div>
        <p className="lede">{page.excerpt}</p>
        <p className="mt-3 text-sm text-subtle">
          Last updated {formatDateShort(page.lastRefreshedAt)}
        </p>
      </PageHead>
      <PageBody
        toc={toc}
        explore={false}
        aside={
          <nav aria-label="All guides" className="guide-switch">
            <p className="aside-title">More guides</p>
            {nav.map((g) => (
              <Link key={g.slug} to="/guide/$slug" params={{ slug: g.slug }}>
                <GuideGlyph slug={g.slug} />
                {g.navLabel}
              </Link>
            ))}
          </nav>
        }
      >
        {page.slug === "utilities" ? <UtilityContacts /> : null}
        {page.slug === "impact-fees" ? <ImpactFeeTables /> : null}
        <div
          className={page.slug === "utilities" || page.slug === "impact-fees" ? "mt-12" : undefined}
        >
          <GuideProse sections={sections} />
        </div>
        {sources ? (
          <section className="mt-8" aria-labelledby="guide-sources">
            <h2 id="guide-sources" className="text-base font-medium">
              Sources
            </h2>
            <ul className="mt-2 space-y-1 text-base">
              {sources.map((s) => (
                <li key={s.url}>
                  <External href={s.url}>{s.label}</External>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {page.slug === "utilities" ? <UtilityFaq /> : null}
        {page.slug === "homestead-exemption" ? (
          <>
            <HomesteadFiling />
            <GuideAnswers id="homestead-faq" faqs={HOMESTEAD_FAQS} sources={HOMESTEAD_SOURCES} />
          </>
        ) : null}
        {page.slug === "impact-fees" ? (
          <GuideAnswers id="impact-fees-faq" faqs={IMPACT_FEE_FAQS} sources={IMPACT_FEE_SOURCES} />
        ) : null}
        {page.slug === "shopping" ? (
          <GuideAnswers id="shopping-faq" faqs={SHOPPING_FAQS} sources={SHOPPING_SOURCES} />
        ) : null}
        <div className="mt-12">
          <ProductBlock products={products} />
        </div>
        {page.slug === "home-setup" ||
        page.slug === "utilities" ||
        page.slug === "moving-checklist" ||
        page.slug === "outdoors" ||
        page.slug === "shopping" ||
        page.slug === "cost-of-living" ||
        page.slug === "local-tips" ? (
          <p className="mt-6 text-base text-muted">
            {page.slug === "utilities" ? (
              <>
                On a well?{" "}
                <Link
                  to="/well"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Well-lot list
                </Link>
                . Storm season?{" "}
                <Link
                  to="/storm"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Storm list
                </Link>
                . Working from the house?{" "}
                <Link
                  to="/office"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Office list
                </Link>
                .
              </>
            ) : page.slug === "moving-checklist" ? (
              <>
                Bought your home?{" "}
                <Link to="/guide/$slug" params={{ slug: "homestead-exemption" }} className={LINK}>
                  File for homestead by March 1
                </Link>
                . Truck booked?{" "}
                <Link
                  to="/move"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  What to pack and have waiting
                </Link>
                . Closing week?{" "}
                <Link
                  to="/punch"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Walkthrough kit
                </Link>
                .
              </>
            ) : page.slug === "outdoors" ? (
              <>
                Yard and porch gear?{" "}
                <Link
                  to="/yard"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Yard list
                </Link>
                . First summer humidity?{" "}
                <Link
                  to="/summer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Summer list
                </Link>
                .
              </>
            ) : page.slug === "cost-of-living" ? (
              <>
                Buying a main home?{" "}
                <Link to="/guide/$slug" params={{ slug: "homestead-exemption" }} className={LINK}>
                  Homestead exemption guide
                </Link>
                . Building on your own lot?{" "}
                <Link to="/guide/$slug" params={{ slug: "impact-fees" }} className={LINK}>
                  Building fees guide
                </Link>
                . Street-level electric and water?{" "}
                <Link
                  to="/guide/$slug"
                  params={{ slug: "utilities" }}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Clay Electric vs FPL utilities guide
                </Link>
                . Figuring the truck and whether to buy now?{" "}
                <Link
                  to="/move"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Moving list
                </Link>{" "}
                and{" "}
                <Link
                  to="/decide"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  buy now or wait
                </Link>{" "}
                are here. Alford Farms still a PUD file? Status is on the{" "}
                <Link
                  to="/developments/$slug"
                  params={{ slug: "alford-farms" }}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  project page
                </Link>
                .
              </>
            ) : page.slug === "local-tips" ? (
              <>
                Storm, summer, well, walkthrough — the house kits are in{" "}
                <Link
                  to="/house"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  one place
                </Link>
                .
              </>
            ) : page.slug === "shopping" ? (
              <>
                More house lists with starter picks?{" "}
                <Link
                  to="/house"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Lists for the house
                </Link>
                .
              </>
            ) : (
              <>
                First summer?{" "}
                <Link
                  to="/summer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Summer list
                </Link>
                . Storm season?{" "}
                <Link
                  to="/storm"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Storm list
                </Link>
                . Working from home?{" "}
                <Link
                  to="/office"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Office list
                </Link>
                .
              </>
            )}
          </p>
        ) : null}
      </PageBody>
    </main>
  );
}
