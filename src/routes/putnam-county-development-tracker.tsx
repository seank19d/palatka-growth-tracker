import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { StatusBadge, ConfidenceBadge } from "@/components/projects/status-badge";
import { JsonLd } from "@/components/json-ld";
import { EXISTING_MARKET_SLUGS, PIPELINE_STATUSES } from "@/lib/constants";
import { fetchProjects } from "@/lib/data/api";
import { formatDateShort, shortCardBlurb } from "@/lib/format";
import {
  buildFreshnessReport,
  formatFreshnessLine,
  summarizeFreshness,
} from "@/lib/data/freshness";
import { breadcrumbJsonLd, faqJsonLd, itemListJsonLd, seo } from "@/lib/seo";

const PAGE_FAQS = [
  {
    question: "Why do some Putnam County headlines never appear here?",
    answer:
      "This tracker publishes only Putnam County, Florida housing files. Headlines that only say “Putnam County” without a Florida place and housing scope — including Tennessee and West Virginia projects — stay quarantined.",
  },
  {
    question: "Has PUD26-000006 been approved by the Board of County Commissioners?",
    answer:
      "Not as a final ordinance in sources confirmed here. Planning Commission recommended a 160-unit cap on November 4, 2026. The December 8, 2026 BOCC agenda listed Meeting 1 of 2 under draft Ordinance 2026-022 for BNR Palatka LLC / D.R. Horton — first reading material, not a recorded plat or sales opening.",
  },
  {
    question: "What is PUD26-000003 on East River Road?",
    answer:
      "A separate Dec 9, 2026 Planning Commission agenda item for Fullwood Wright Properties, LLC — about 175 acres along East River Road / Fulwood Road (old River Bend Estates area). Staff draft figures discuss maxima around 512–540 units; those are filing numbers only and are not homes for sale.",
  },
  {
    question: "Is the City of Palatka pausing new water connections?",
    answer:
      "The December 10, 2026 City Commission agenda lists first reading of Ordinance 2026-47 — a temporary moratorium on new potable water capacity commitments and new or upsized connections pending R.C. Willis plant improvements, with exemptions and a 12-month sunset. CivicClerk re-posted the agenda/packet again on December 7, 2026 (files 2522/2523); the meeting still had not occurred at that evening check, so the ordinance was not treated as adopted here.",
  },
] as const;

export const Route = createFileRoute("/putnam-county-development-tracker")({
  loader: () => fetchProjects(),
  head: () =>
    seo({
      title: "Putnam County FL subdivision approvals, rezoning & permits",
      description:
        "Florida-only Putnam County housing tracker: case IDs, ERP permits, rezoning status, and verification dates — auto-news from other Putnam Counties is quarantined.",
      path: "/putnam-county-development-tracker",
    }),
  component: PutnamCountyTrackerPage,
});

function PutnamCountyTrackerPage() {
  const projects = Route.useLoaderData();
  const pipeline = projects.filter(
    (p) => PIPELINE_STATUSES.includes(p.status) || p.confidence === "watch",
  );
  const selling = projects.filter(
    (p) => p.status === "selling" && !EXISTING_MARKET_SLUGS.has(p.slug),
  );
  const freshness = summarizeFreshness(buildFreshnessReport(projects));
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            {
              name: "Putnam County FL development tracker",
              path: "/putnam-county-development-tracker",
            },
          ]),
          itemListJsonLd(
            "Putnam County FL development files",
            [...pipeline, ...selling].map((p) => ({
              name: p.name,
              path: `/developments/${p.slug}`,
              description: shortCardBlurb(p.latestSummary, 140),
            })),
          ),
          faqJsonLd([...PAGE_FAQS]),
        ]}
      />
      <Kicker>Putnam County, Florida</Kicker>
      <h1 className="mt-2 font-display text-4xl font-semibold">
        Putnam County FL subdivision approvals, rezoning &amp; permits
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted">
        Only projects confirmed as Putnam County, <em>Florida</em> housing appear publicly. Bare
        “Putnam County” headlines from Tennessee or West Virginia are quarantined. Case numbers and
        district permit IDs beat marketing names.
      </p>
      <p className="mt-3 text-sm text-subtle" role="status">
        {formatFreshnessLine(freshness)}
      </p>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <Link
          to="/palatka-new-construction"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Selling now
        </Link>
        <Link
          to="/east-palatka-developments"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          East Palatka pipeline
        </Link>
        <Link to="/whats-new" className="font-medium text-primary underline-offset-4 hover:underline">
          News &amp; corrections
        </Link>
      </p>

      <section className="mt-10" aria-labelledby="hearing-calendar">
        <h2 id="hearing-calendar" className="font-display text-2xl font-semibold">
          Hearing calendar (posted agendas)
        </h2>
        <p className="mt-2 text-base text-muted">
          Agenda postings are not votes. Evening Dec 7, 2026 recheck (6:06 p.m. ET pass): these
          meetings had not yet occurred — do not treat them as adopted ordinances. Open the posted
          packets below.
        </p>
        <ul className="mt-4 space-y-4 text-base leading-relaxed">
          <li className="border-t border-border pt-4">
            <p className="font-medium">Dec 8, 2026 · 9:00 a.m. · Putnam BOCC / Port Authority</p>
            <p className="mt-1 text-muted">
              Agenda includes{" "}
              <Link
                to="/developments/$slug"
                params={{ slug: "b-and-r-east-palatka-pud" }}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                PUD26-000006
              </Link>{" "}
              Meeting 1 of 2 (draft Ordinance 2026-022) and Gilbert Road WWTP items CPA26-000004 /
              REZ26-000013.{" "}
              <a
                href="https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?action=view&id=6401"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Dec 8 BOCC agenda packet
              </a>{" "}
              (file viewer ID 6401).
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <p className="font-medium">Dec 9, 2026 · 4:00 p.m. · Putnam Planning Commission</p>
            <p className="mt-1 text-muted">
              Agenda includes{" "}
              <Link
                to="/developments/$slug"
                params={{ slug: "fulwood-wright-east-river" }}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                PUD26-000003
              </Link>{" "}
              (Fullwood Wright / East River Road) plus CPA26-000006 (River Villas) and CPA26-000007
              (Pilothouse).{" "}
              <a
                href="https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?action=view&id=6399"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Dec 9 Planning agenda packet
              </a>{" "}
              (file viewer ID 6399). Public-hearing notice also on{" "}
              <a
                href="https://www.noticeregistry.com/case/CPA26-000006%3B%20CPA26-000007%3B%20PUD26-000003"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                NoticeRegistry
              </a>
              .
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <p className="font-medium">Dec 10, 2026 · 6:00 p.m. · City of Palatka Commission</p>
            <p className="mt-1 text-muted">
              Agenda lists first reading of Ordinance 2026-47 (temporary potable-water capacity /
              connection pause).{" "}
              <a
                href="https://palatkafl.portal.civicclerk.com/event/1488/files"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                CivicClerk event 1488 files
              </a>{" "}
              — agenda/packet re-posted Dec 7 evening (2522/2523); no minutes yet.
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <p className="font-medium">Dec 22, 2026 · 9:00 a.m. · Putnam BOCC (calendar)</p>
            <p className="mt-1 text-muted">
              Regular meeting is on the{" "}
              <a
                href="https://www.putnam-fl.gov/event/board-of-county-commissioners-meeting/2026-12-22/"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                county calendar
              </a>
              . No Dec 22 agenda packet was posted at the Dec 7 evening recheck — do not assume
              PUD26-000006 appears there.
            </p>
          </li>
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="pipeline-heading">
        <h2 id="pipeline-heading" className="font-display text-2xl font-semibold">
          Pipeline &amp; watch files
        </h2>
        <ul className="mt-4 space-y-5">
          {pipeline.map((p) => (
            <li key={p.slug} className="border-t border-border pt-5">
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
                {[p.countyCase, p.sjrwmdFile, p.ordinance].filter(Boolean).join(" · ") || p.area}
              </p>
              <p className="mt-2 text-base leading-relaxed text-muted">
                {shortCardBlurb(p.latestSummary, 240)}
              </p>
              {p.latestSummaryAt ? (
                <p className="mt-1 text-sm text-subtle">
                  Verified{" "}
                  <time dateTime={p.latestSummaryAt}>{formatDateShort(p.latestSummaryAt)}</time>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="selling-heading">
        <h2 id="selling-heading" className="font-display text-2xl font-semibold">
          Builder-listed selling communities
        </h2>
        <ul className="mt-4 space-y-5">
          {selling.map((p) => (
            <li key={p.slug} className="border-t border-border pt-5">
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
              <p className="mt-2 text-base leading-relaxed text-muted">
                {shortCardBlurb(p.latestSummary, 240)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-t border-border pt-8" aria-labelledby="putnam-faq">
        <h2 id="putnam-faq" className="font-display text-2xl font-semibold">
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
        Primary sources:{" "}
        <a
          href="https://www.putnam-fl.gov/departments/development-services/planning-and-zoning/boards-commissions-and-committees/"
          className="font-medium text-primary underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Putnam Planning
        </a>
        ,{" "}
        <a
          href="https://permitting.sjrwmd.com/ep/"
          className="font-medium text-primary underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          SJRWMD ePermitting
        </a>
        ,{" "}
        <a
          href="https://palatkafl.portal.civicclerk.com/"
          className="font-medium text-primary underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          City of Palatka agendas
        </a>
        ,{" "}
        <a
          href="https://palatkafl.portal.civicclerk.com/event/1488/files"
          className="font-medium text-primary underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dec 10 CivicClerk packet (incl. Nov 12 minutes)
        </a>
        . Corrections:{" "}
        <Link to="/about" className="font-medium text-primary underline-offset-4 hover:underline">
          about page
        </Link>
        .
      </p>
    </main>
  );
}
