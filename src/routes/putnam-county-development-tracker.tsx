import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { StatusBadge, ConfidenceBadge } from "@/components/projects/status-badge";
import { JsonLd } from "@/components/json-ld";
import { EXISTING_MARKET_SLUGS, isPipelineProject } from "@/lib/constants";
import { fetchProjects } from "@/lib/data/api";
import { formatDateShort, shortCardBlurb, isoDay } from "@/lib/format";
import {
  buildFreshnessReport,
  formatFreshnessLine,
  summarizeFreshness,
} from "@/lib/data/freshness";
import { WATER_PAUSE_ANSWER } from "@/lib/data/water-pause";
import { CALENDAR_CHECKED } from "@/lib/data/county-calendar";
import { splitHearings } from "@/lib/hearings";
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
      "No. Planning Commission recommended a 160-unit cap on November 4, 2026. At the December 8, 2026 BOCC meeting (Meeting 1 of 2 under draft Ordinance 2026-022), commissioners continued the East River Estates / BNR–Horton case to January 22, 2027. The county calendar lists no January 22 meeting, only regular meetings on January 12 and January 26, so confirm the date before you go. No ordinance was adopted and there is no recorded plat or sales opening.",
  },
  {
    question: "What is PUD26-000003 on East River Road?",
    answer:
      "A Fullwood Wright Properties, LLC filing for about 175 acres along East River Road / Fulwood Road (old River Bend Estates area). On December 9, 2026 the Planning Commission unanimously recommended denial; the Board of County Commissioners makes the final decision. Staff draft maxima around 512–540 units were filing numbers only — not homes for sale.",
  },
  {
    question: "Is the City of Palatka pausing new water connections?",
    answer: WATER_PAUSE_ANSWER,
  },
] as const;

const HEARINGS: {
  date: string;
  /** Set when another board already has a row on the same date. */
  place?: string;
  title: ReactNode;
  hasOutcome?: boolean;
  body: ReactNode;
}[] = [
  {
    date: "2026-12-08",
    title: "Putnam BOCC — San Mateo rezoning approved; PUD26-000006 continued",
    hasOutcome: true,
    body: (
      <>
        <p className="mt-1 text-muted">
          Commissioners approved REZ26-000015, rezoning 3.83 acres on Kyte Road in San Mateo to R-1.
          The owners plan to replat three parcels into six lots, which needs separate approval. They
          continued{" "}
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
      </>
    ),
  },
  {
    date: "2026-12-09",
    title: "Putnam Planning — PUD26-000003 recommended denial",
    hasOutcome: true,
    body: (
      <>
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
      </>
    ),
  },
  {
    date: "2026-12-10",
    title: "City Commission — Ord. 2026-47 first reading approved",
    hasOutcome: true,
    body: (
      <>
        <p className="mt-1 text-muted">
          Commission advanced the temporary potable-water capacity / connection pause on first
          reading. Staff recommended a second reading and public hearing on Jan 14, 2027; it is not
          final unless adopted then. Dec 10 minutes were still unposted as of {CALENDAR_CHECKED}.{" "}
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
        <p className="mt-2 text-muted">
          Commissioners also told the city manager to pursue a forensic audit of the City’s housing
          grant.{" "}
          <Link
            to="/palatka-new-construction"
            hash="city-homes"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            What that means for the three City-built homes
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    date: "2026-12-22",
    title: (
      <>
        Putnam BOCC — <span className="text-destructive">cancelled (no meeting / no action)</span>
      </>
    ),
    hasOutcome: true,
    body: (
      <>
        <p className="mt-1 text-muted">
          The regular Dec 22 BOCC slot did not meet. County calendar title remains
          “Meeting-Cancelled”; no substitute Dec 22 housing hearing was posted. The Jan 22, 2027
          PUD26-000006 return from the Dec 8 continuance is a separate watch item and was not
          affected by this cancellation.{" "}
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
      </>
    ),
  },
  {
    date: "2027-01-04",
    title: "7:30 p.m. · City of Palatka — new mayor and commissioners sworn in",
    body: (
      <>
        <p className="mt-1 text-muted">
          Mayor-Elect Karl N. Flagg and Commissioners-Elect Justin Campbell and James Norwood take
          their oaths at the Florida School of the Arts theater, 5001 St. Johns Ave, Palatka. No
          agenda is posted yet.{" "}
          <a
            href="https://palatkafl.portal.civicclerk.com/event/1488/files"
            className="font-medium text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            City Dec 10 packet
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          (page 740) ·{" "}
          <a
            href="https://palatkafl.portal.civicclerk.com/event/1500/overview"
            className="font-medium text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            CivicClerk event 1500
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </>
    ),
  },
  {
    date: "2027-01-12",
    title: "9:00 a.m. · Putnam BOCC — regular meeting",
    body: (
      <>
        <p className="mt-1 text-muted">
          No agenda posted as of {CALENDAR_CHECKED}.{" "}
          <a
            href="https://www.putnam-fl.gov/event/port-authority-bocc-meeting/2027-01-12/"
            className="font-medium text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            County calendar entry
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </>
    ),
  },
  {
    date: "2027-01-13",
    title: "4:00 p.m. · Putnam Planning — agenda packet posted",
    body: (
      <>
        <p className="mt-1 text-muted">
          Staff recommends approval of every case below. The commission has not voted, and its vote
          is a recommendation to BOCC. PUD26-000003 is not in this packet.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
          <li>
            CPA26-000006, River Villas, Satsuma: an existing age-restricted manufactured-home
            community on 30 acres, with 95 of 124 approved homes built. The county proposes changing
            its land-use map category.
          </li>
          <li>
            CPA26-000007, Pilothouse, Palatka: an existing rental community on 8.67 acres, with 9 of
            10 allowed units built. Also a county-proposed map change.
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
      </>
    ),
  },
  {
    date: "2027-01-14",
    title: "City Commission — Ord. 2026-47 second-reading watch",
    body: (
      <>
        <p className="mt-1 text-muted">
          Staff recommended this date for the second reading and public hearing on the City water
          pause. If adopted, it takes effect immediately. CivicClerk event 1499 had no agenda files
          as of {CALENDAR_CHECKED}.{" "}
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
      </>
    ),
  },
  {
    date: "2027-01-14",
    place: "Crescent City",
    title: "6:00 p.m. · Crescent City Commission — downtown homes, next regular meeting",
    body: (
      <>
        <p className="mt-1 text-muted">
          Ordinance 2026-18 would allow homes on the ground floor or above in the downtown Central
          Business district, with a conditional-use permit. It got first approval on Dec 10 and
          needs a final vote. No agenda was posted as of {CALENDAR_CHECKED}, so that vote may come
          later. The meeting is at 3 N Summit St.{" "}
          <a
            href="https://crescentcity-fl.com/2026/12/18/city-commission-regular-cra-meeting-january-14-2027-600-pm/"
            className="font-medium text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Crescent City meeting notice
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          ·{" "}
          <a
            href="https://crescentcity-fl.com/wp-content/uploads/2026/12/Revised-PACKET-December-10-2026-City-Commission.pdf"
            className="font-medium text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dec 10 packet
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </>
    ),
  },
  {
    date: "2027-01-22",
    title: "Putnam BOCC — PUD26-000006 return (reported date, not on county calendar)",
    body: (
      <>
        <p className="mt-1 text-muted">
          Dec 8 BOCC continued{" "}
          <Link
            to="/developments/$slug"
            params={{ slug: "b-and-r-east-palatka-pud" }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            PUD26-000006
          </Link>{" "}
          / draft Ordinance 2026-022 (BNR / Horton East River Estates) to this date after the first
          of two public hearings, according to news reports. An AI-generated record of the meeting
          gives a 9 a.m. start. As of {CALENDAR_CHECKED} the county calendar lists no Jan 22 meeting, only
          regular meetings on Jan 12 and Jan 26. Confirm with the county before you go.{" "}
          <a
            href="https://citizenportal.ai/source/12882175/putnam-county-fl-board-of-county-commission-meeting-12-8-26"
            className="font-medium text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Citizen Portal meeting record
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .{" "}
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
      </>
    ),
  },
  {
    date: "2027-01-26",
    title: "9:00 a.m. · Putnam BOCC — regular meeting",
    body: (
      <>
        <p className="mt-1 text-muted">
          No agenda posted as of {CALENDAR_CHECKED}. Check it for{" "}
          <Link
            to="/developments/$slug"
            params={{ slug: "b-and-r-east-palatka-pud" }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            PUD26-000006
          </Link>{" "}
          too, because the reported Jan 22 date is not on the county calendar.{" "}
          <a
            href="https://www.putnam-fl.gov/event/board-of-county-commissioners-meeting/2027-01-26/"
            className="font-medium text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            County calendar entry
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </>
    ),
  },
];

export const Route = createFileRoute("/putnam-county-development-tracker")({
  loader: async () => ({ projects: await fetchProjects(), today: isoDay(new Date()) ?? "" }),
  head: () =>
    seo({
      title: "Putnam County FL subdivision approvals, rezoning & permits",
      description:
        "Florida-only Putnam County housing tracker: case IDs, ERP permits, rezoning status, and verification dates — auto-news from other Putnam Counties is quarantined.",
      path: "/putnam-county-development-tracker",
    }),
  component: PutnamCountyTrackerPage,
});

function HearingList({ hearings, today }: { hearings: typeof HEARINGS; today: string }) {
  return (
    <ul className="mt-4 space-y-4 text-base leading-relaxed">
      {hearings.map((h) => (
        <li key={`${h.date} ${h.place ?? ""}`} className="border-t border-border pt-4">
          <p className="font-medium">
            <time dateTime={h.date}>{formatDateShort(h.date)}</time> · {h.title}
          </p>
          {h.date < today && !h.hasOutcome ? (
            <p className="mt-1 font-medium">
              This date has passed. The outcome has not been added here yet.
            </p>
          ) : null}
          {h.body}
        </li>
      ))}
    </ul>
  );
}

function PutnamCountyTrackerPage() {
  const { projects, today } = Route.useLoaderData();
  const { upcoming, past } = splitHearings(HEARINGS, today);
  const pipeline = projects.filter(
    (p) => isPipelineProject(p) || p.confidence === "watch",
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
        <Link
          to="/whats-new"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          News &amp; corrections
        </Link>
      </p>

      <section className="mt-10" aria-labelledby="hearing-calendar">
        <h2 id="hearing-calendar" className="font-display text-2xl font-semibold">
          Hearing calendar (next dates &amp; outcomes)
        </h2>
        <p className="mt-2 text-base text-muted">
          Next dates first, then past outcomes. Agenda postings are not final votes. Rechecked{" "}
          {CALENDAR_CHECKED}.
        </p>
        <h3 className="mt-6 font-display text-xl font-semibold">Upcoming dates</h3>
        {upcoming.length ? (
          <HearingList hearings={upcoming} today={today} />
        ) : (
          <p className="mt-2 text-base text-muted">
            No upcoming housing dates are listed right now.
          </p>
        )}
        <h3 className="mt-8 font-display text-xl font-semibold">Past outcomes</h3>
        <HearingList hearings={past} today={today} />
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
                  <time dateTime={isoDay(p.latestSummaryAt)}>
                    {formatDateShort(p.latestSummaryAt)}
                  </time>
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
