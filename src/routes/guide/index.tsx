import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideGlyph } from "@/components/brand/guide-glyph";
import { Kicker } from "@/components/brand/kicker";
import { PageHead } from "@/components/layout/page";
import { StatusBadge } from "@/components/projects/status-badge";
import { fetchGuideHub } from "@/lib/data/api";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/guide/")({
  loader: () => fetchGuideHub(),
  head: () =>
    seo({
      title: "Moving to Palatka, FL: living guide",
      description:
        "Moving to Palatka or East Palatka: utilities, flood maps, schools, cost of living, and what a pipeline PUD like Alford Farms actually means for a move date.",
      path: "/guide",
    }),
  component: GuideHub,
});

function GuideHub() {
  const { guides, pipeline } = Route.useLoaderData();
  return (
    <main>
      <PageHead>
        <Kicker>Moving here</Kicker>
        <h1>A practical guide to Palatka & East Palatka</h1>
        <p className="lede">
          Utilities, flood maps, schools, and the county file — written for people who already
          decided on Putnam.
        </p>
      </PageHead>
      <div className="wrap directory">
        <div className="guide-grid">
          {guides.map((g) => (
            <Link key={g.slug} to="/guide/$slug" params={{ slug: g.slug }} className="guide-card">
              <GuideGlyph slug={g.slug} className="guide-glyph" />
              <h2>{g.navLabel}</h2>
              <p>{g.excerpt}</p>
            </Link>
          ))}
        </div>

        <section className="mt-14">
          <h2 className="section-title">Current pipeline communities</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {pipeline.map((p) => (
              <li key={p.slug}>
                <Link to="/developments/$slug" params={{ slug: p.slug }} className="file-link">
                  <span>
                    <span className="block font-semibold">{p.name}</span>
                    <span className="mt-0.5 block text-sm text-muted">{p.locationLabel}</span>
                  </span>
                  <StatusBadge status={p.status} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
