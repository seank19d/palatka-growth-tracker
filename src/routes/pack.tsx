import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { FileAlertForm } from "@/components/leads/file-alert-form";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/pack")({
  head: () =>
    seo({
      title: "Moving to Putnam pack",
      description:
        "Collection vs Alford Farms, insurance and flood, utilities, commute, and schools — the notes a listing skips when you move to Palatka or East Palatka.",
      path: "/pack",
    }),
  component: PackPage,
});

function PackPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Moving to Putnam pack", path: "/pack" },
        ])}
      />
      <PageHead>
        <Kicker>Moving here</Kicker>
        <h1>Moving to Putnam pack</h1>
        <p className="lede">
          Three pages most out-of-town buyers need, plus an email alert for the communities that are
          not selling yet.
        </p>
      </PageHead>
      <PageBody>
        <ol className="steps">
          <li>
            <h2 className="font-display text-2xl font-semibold">Buy now or wait</h2>
            <p className="mt-2 text-base text-muted">
              The Collection at Palatka is listed as selling. Nobles Crossing still publishes plans
              but recently showed a sold-out / new-releases banner — confirm inventory live. Alford
              Farms is a Putnam PUD with an issued SJRWMD ERP and no recorded plat.
            </p>
            <Link
              to="/decide"
              className="mt-3 inline-block font-medium text-primary underline-offset-4 hover:underline"
            >
              Compare buying now and waiting
            </Link>
          </li>
          <li>
            <h2 className="font-display text-2xl font-semibold">Cost of living and insurance</h2>
            <p className="mt-2 text-base text-muted">
              Putnam is cheaper than St. Johns. The fine print is insurance, flood maps, wells,
              septic, and SR 207.
            </p>
            <Link
              to="/guide/$slug"
              params={{ slug: "cost-of-living" }}
              className="mt-3 inline-block font-medium text-primary underline-offset-4 hover:underline"
            >
              Read the cost-of-living guide
            </Link>
          </li>
          <li>
            <h2 className="font-display text-2xl font-semibold">Lists for the house</h2>
            <p className="mt-2 text-base text-muted">
              Storm season, first summer, well lots, and closing week.
            </p>
            <Link
              to="/house"
              className="mt-3 inline-block font-medium text-primary underline-offset-4 hover:underline"
            >
              See the house lists
            </Link>
          </li>
        </ol>
        <div className="mt-10">
          <FileAlertForm
            projectSlug="pack"
            sourcePath="/pack"
            heading="Send me the pack and file changes"
            lede="A note when Alford Farms or another pipeline file actually moves. Not a weekly digest."
          />
        </div>
      </PageBody>
    </main>
  );
}
