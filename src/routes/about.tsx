import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { TipForm } from "@/components/leads/tip-form";
import { FileAlertForm } from "@/components/leads/file-alert-form";
import { DISCLOSURE } from "@/lib/constants";
import { FRESHNESS_STALE_DAYS } from "@/lib/data/freshness";
import { seo } from "@/lib/seo";

const TOC = [
  { id: "facts", label: "Where the facts come from" },
  { id: "current", label: "How the site stays current" },
  { id: "corrections", label: "Corrections and tips" },
  { id: "local-resources", label: "Local resources" },
  { id: "affiliate-links", label: "Affiliate links" },
];

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: "About & sources",
      description:
        "How Palatka Homes Report is compiled from Putnam County FL, SJRWMD, and public news — Florida-only housing files, freshness grades, and primary-source links.",
      path: "/about",
    }),
  component: AboutPage,
});

const SOURCES = [
  "Putnam County planning, zoning, and Board of County Commissioners materials",
  "St. Johns River Water Management District permit files",
  "City of Palatka notices when they affect housing",
  "Local news RSS and public web pages, fetched on a schedule",
  "Published market dashboards for the cost-of-living snapshot (always labeled as a band)",
];

function AboutPage() {
  return (
    <main>
      <PageHead>
        <Kicker>Method</Kicker>
        <h1>About this report</h1>
      </PageHead>
      <PageBody toc={TOC}>
        <div className="mt-6 space-y-4 text-lg leading-relaxed">
          <p>
            Palatka Homes Report is an independent public website. It is not Putnam County, the City
            of Palatka, a builder, a lender, or a real-estate brokerage. Nothing here is an offer to
            sell real property.
          </p>
          <p>
            A Putnam County resident compiles the files. Alford Farms is the lead record because it
            is the large East Palatka PUD. The living guide is for people moving to Putnam County,
            not a listing brochure.
          </p>
          <h2 id="facts" className="pt-6 font-display text-2xl font-semibold">
            Where the facts come from
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {SOURCES.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <p>
            Each project carries a confidence mark: <strong>public record</strong> (tied to a case
            or ordinance), <strong>reported</strong> (local reporting, no case number in our file
            yet), or <strong>watch</strong> (picked up from news or county copy, not yet confirmed).
          </p>
          <h2 id="current" className="pt-6 font-display text-2xl font-semibold">
            How the site stays current
          </h2>
          <p>
            Sources are checked on a schedule: county pages, water-management notices, and local
            news. New items are matched to projects by name and case number. If a source is down,
            the last good file stays up. Only Putnam County, <em>Florida</em> housing signals are
            published — bare “Putnam County” headlines from other states stay quarantined until a
            Florida place and housing scope are confirmed.
          </p>
          <p>
            Each published project carries a source-check date. We grade freshness as fresh (≤14
            days), aging (≤{FRESHNESS_STALE_DAYS} days), or stale (&gt;{FRESHNESS_STALE_DAYS} days).
            The{" "}
            <Link
              to="/putnam-county-development-tracker"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Putnam FL development tracker
            </Link>
            ,{" "}
            <Link
              to="/palatka-new-construction"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              new construction
            </Link>
            , and{" "}
            <Link
              to="/east-palatka-developments"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              East Palatka
            </Link>{" "}
            landings each show a live freshness summary for the files on that page. City utility
            agendas (for example a proposed potable-water capacity pause) are logged only when the
            CivicClerk packet is public — agenda items are not treated as adopted votes.
          </p>
          <h2 id="corrections" className="pt-6 font-display text-2xl font-semibold">
            Corrections and tips
          </h2>
          <p>
            Prefer county PDFs over social posts. If a primary document contradicts this site, the
            county file wins. Use the form for a document we missed, a sign on a fence, or a hearing
            that is not in the log yet.
          </p>
        </div>
        <div className="mt-8 space-y-6">
          <TipForm
            kind="tip"
            heading="Send a correction or a tip"
            lede="A case number, a recorded plat, or a builder page beats a rumor. Anonymous is fine."
          />
          <FileAlertForm sourcePath="/about" />
        </div>
        <div className="mt-10 space-y-4 text-lg leading-relaxed">
          <h2 id="local-resources" className="pt-6 font-display text-2xl font-semibold">
            Local resources
          </h2>
          <p>
            Inspectors, independent insurance, well and septic, movers, and lenders ask about a
            labeled slot on this site. We do not sell listings and we do not endorse a brokerage.
            Read the{" "}
            <Link
              to="/resources"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              local resource page
            </Link>{" "}
            if that is you.
          </p>
          <h2 id="affiliate-links" className="pt-6 font-display text-2xl font-semibold">
            Affiliate links
          </h2>
          <p>{DISCLOSURE}</p>
        </div>
      </PageBody>
    </main>
  );
}
