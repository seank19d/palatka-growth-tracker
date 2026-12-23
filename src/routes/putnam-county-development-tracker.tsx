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
      "No. Planning Commission recommended a 160-unit cap on November 4, 2026. At the December 8, 2026 BOCC meeting (Meeting 1 of 2 under draft Ordinance 2026-022), commissioners continued the East River Estates / BNR–Horton case to January 22, 2027. No ordinance was adopted and there is no recorded plat or sales opening.",
  },
  {
    question: "What is PUD26-000003 on East River Road?",
    answer:
      "A Fullwood Wright Properties, LLC filing for about 175 acres along East River Road / Fulwood Road (old River Bend Estates area). On December 9, 2026 the Planning Commission unanimously recommended denial; the Board of County Commissioners makes the final decision. Staff draft maxima around 512–540 units were filing numbers only — not homes for sale.",
  },
  {
    question: "Is the City of Palatka pausing new water connections?",
    answer:
      "On December 10, 2026 the City Commission approved Ordinance 2026-47 on first reading. Staff recommended a second reading and public hearing on January 14, 2027, and it takes effect only if adopted then. It would pause new City water commitments, new connections and meters, and larger meters for new demand until work at the R.C. Willis plant is finished (staff estimate: about September 2027), with a 12-month limit unless extended. Projects that already hold a valid written City water commitment are exempt; a plat, zoning approval or County permit alone is not enough. Sewer-only connections are not affected.",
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
          Hearing calendar (outcomes &amp; next dates)
        </h2>
        <p className="mt-2 text-base text-muted">
          Past outcomes first, then upcoming dates. Agenda postings are not final votes. Rechecked
          Dec 23, 2026.
        </p>
        <ul className="mt-4 space-y-4 text-base leading-relaxed">
          <li className="border-t border-border pt-4">
            <p className="font-medium">
              Dec 8, 2026 · Putnam BOCC — San Mateo rezoning approved; PUD26-000006 continued
            </p>
            <p className="mt-1 text-muted">
              Commissioners approved REZ26-000015, rezoning 3.83 acres on Kyte Road in San Mateo to
              R-1. The owners plan to replat three parcels into six lots, which needs separate
              approval. They continued{" "}
              <Link
                to="/developments/$slug"
                params={{ slug: "b-and-r-east-palatka-pud" }}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                PUD26-000006
              </Link>{" "}
              to Jan 22, 2027.{" "}
              <a
                href="https://citizenportal.ai/articles/12882622/florida/school-districts/putnam/putnam-county-approves-rezoning-for-three-san-mateo-parcels"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Citizen Portal: San Mateo vote
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <p className="font-medium">
              Dec 9, 2026 · Putnam Planning — PUD26-000003 recommended denial
            </p>
            <p className="mt-1 text-muted">
              The commission unanimously recommended denial of{" "}
              <Link
                to="/developments/$slug"
                params={{ slug: "fulwood-wright-east-river" }}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                PUD26-000003
              </Link>{" "}
              (Fullwood Wright). The recommendation is advisory; BOCC decides. River Villas and
              Pilothouse were deferred to Jan 13.{" "}
              <a
                href="https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?request=SEARCHUPLOADS&step=search&year=2026&DocumentType=1&MeetingType=25&page=1"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Planning 2026 agendas
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              (open the 12-09-2026 packet).
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <p className="font-medium">
              Dec 10, 2026 · City Commission — Ord. 2026-47 first reading approved
            </p>
            <p className="mt-1 text-muted">
              Commission advanced the temporary potable-water capacity / connection pause on first
              reading. Staff recommended a second reading and public hearing on Jan 14, 2027; it is not
              final unless adopted then. Dec 10 minutes were still unposted as of Dec 23, 2026.{" "}
              <a
                href="https://palatkafl.portal.civicclerk.com/event/1488/files"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                CivicClerk event 1488 files
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              (agenda/packet 2530/2531; minutes not yet).
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <p className="font-medium">
              Dec 22, 2026 · Putnam BOCC —{" "}
              <span className="text-destructive">cancelled (no meeting / no action)</span>
            </p>
            <p className="mt-1 text-muted">
              The regular Dec 22 BOCC slot did not meet. County calendar title remains
              “Meeting-Cancelled”; no substitute Dec 22 housing hearing was posted. The Jan 22,
              2027 PUD26-000006 return from the Dec 8 continuance is a separate watch item and was
              not affected by this cancellation.{" "}
              <a
                href="https://www.putnam-fl.gov/event/board-of-county-commissioners-meeting-3/"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Putnam County calendar entry
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <p className="font-medium">
              Jan 13, 2027 · 4:00 p.m. · Putnam Planning — agenda packet posted
            </p>
            <p className="mt-1 text-muted">
              Staff recommends approval of every case below. The commission has not voted, and its
              vote is a recommendation to BOCC. PUD26-000003 is not in this packet.
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              <li>
                CPA26-000006, River Villas, Satsuma: an existing age-restricted manufactured-home
                community on 30 acres, with 95 of 124 approved homes built. The county proposes
                changing its land-use map category.
              </li>
              <li>
                CPA26-000007, Pilothouse, Palatka: an existing rental community on 8.67 acres, with 9
                of 10 allowed units built. Also a county-proposed map change.
              </li>
              <li>
                CPA26-000009 / REZ26-000017, 2053 SR 20 near Hawthorne: the existing West Oaks
                manufactured-home park, 13 homes on 15.98 acres. Staff puts the limit at 15 homes on
                well and septic.
              </li>
              <li>
                PUD26-000008, River Bend Road, Welaka: an RV park with 7 RV sites and 8 cabins, for
                stays of up to 90 days.
              </li>
              <li>
                CPA26-000008 / REZ26-000016, Palatka: a waste solidification site on 99.1 acres. Not
                housing.
              </li>
            </ul>
            <p className="mt-2 text-muted">
              <a
                href="https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?request=SEARCHUPLOADS&step=search&year=2027&DocumentType=1&MeetingType=25&page=1"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Planning 2027 agendas
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              (open the 01-13-2027 packet) ·{" "}
              <a
                href="https://www.putnam-fl.gov/event/planning-commission/2027-01-13/"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                County calendar entry
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <p className="font-medium">
              Jan 14, 2027 · City Commission — Ord. 2026-47 second-reading watch
            </p>
            <p className="mt-1 text-muted">
              Staff recommended this date for the second reading and public hearing on the City water
              pause. If adopted, it takes effect immediately. CivicClerk event 1499 had no agenda files
              as of Dec 23, 2026.{" "}
              <a
                href="https://palatkafl.portal.civicclerk.com/event/1499"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                CivicClerk event 1499
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </li>
          <li className="border-t border-border pt-4">
            <p className="font-medium">
              Jan 22, 2027 · 9:00 a.m. · Putnam BOCC — PUD26-000006 return (not yet on calendar)
            </p>
            <p className="mt-1 text-muted">
              Dec 8 BOCC continued{" "}
              <Link
                to="/developments/$slug"
                params={{ slug: "b-and-r-east-palatka-pud" }}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                PUD26-000006
              </Link>{" "}
              / draft Ordinance 2026-022 (BNR / Horton East River Estates) to this date after the
              first of two public hearings. The county’s January month view still shows no Jan 22
              event — confirm via the file viewer before traveling.{" "}
              <a
                href="https://www.palatkadailynews.com/articles/local-news/board-seeks-changes-before-2nd-hearing-about-east-palatka-subdivision/"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Palatka Daily News coverage
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .{" "}
              <a
                href="https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?request=SEARCHUPLOADS&step=search&year=2026&DocumentType=1&MeetingType=1&page=1"
                className="font-medium text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOCC 2026 agendas
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              (open the 12/8/2026 packet).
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
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        ,{" "}
        <a
          href="https://permitting.sjrwmd.com/ep/"
          className="font-medium text-primary underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          SJRWMD ePermitting
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        ,{" "}
        <a
          href="https://palatkafl.portal.civicclerk.com/"
          className="font-medium text-primary underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          City of Palatka agendas
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        ,{" "}
        <a
          href="https://palatkafl.portal.civicclerk.com/event/1488/files"
          className="font-medium text-primary underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dec 10 CivicClerk packet (incl. Nov 12 minutes)
          <span className="sr-only"> (opens in a new tab)</span>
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
