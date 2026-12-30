import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { FileAlertForm } from "@/components/leads/file-alert-form";
import { JsonLd } from "@/components/json-ld";
import { fetchFaqs } from "@/lib/data/api";
import { slugId } from "@/lib/format";
import { seo } from "@/lib/seo";

const PUD_FAQ = {
  id: -1,
  question: "What is a PUD?",
  answer:
    "PUD means planned unit development. It is a county land-use category for a master-planned neighborhood — roads, lots, open space, and sometimes commercial — approved as one package instead of lot-by-lot zoning. Alford Farms is a PUD (case PUD24-000004). A PUD approval is not a recorded plat and not homes for sale.",
  sortOrder: 0,
  generated: false,
};

export const Route = createFileRoute("/faq")({
  loader: () => fetchFaqs(),
  head: () =>
    seo({
      title: "Palatka housing FAQ: Alford Farms, flood, schools",
      description:
        "Is Alford Farms selling? What a PUD is, 700 vs 559 lots, D.R. Horton, East Palatka vs Palatka, Clay Electric vs FPL, flood maps, and schools.",
      path: "/faq",
    }),
  component: FaqPage,
});

function FaqPage() {
  const faqs = Route.useLoaderData();
  const all = [PUD_FAQ, ...faqs.filter((f) => f.question !== PUD_FAQ.question)];
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: all.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
      <PageHead>
        <Kicker>FAQ</Kicker>
        <h1>Palatka housing FAQ</h1>
        <p className="lede">Answers follow the public file, not builder talking points.</p>
      </PageHead>
      <PageBody toc={all.map((f) => ({ id: slugId(f.question), label: f.question }))}>
        <dl className="answers">
          {all.map((f) => (
            <div key={String(f.id)}>
              <dt id={slugId(f.question)}>{f.question}</dt>
              <dd>
                {f.question === "Clay Electric or FPL?" ? (
                  <>
                    {f.answer} See the{" "}
                    <Link
                      to="/guide/$slug"
                      params={{ slug: "utilities" }}
                      className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                      Clay Electric vs FPL utilities guide
                    </Link>
                    .
                  </>
                ) : (
                  f.answer
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-base text-muted">
          Moving here this year?{" "}
          <Link to="/pack" className="font-medium text-primary underline-offset-4 hover:underline">
            Moving to Putnam pack
          </Link>
          . Need the street-level utility picture?{" "}
          <Link
            to="/guide/$slug"
            params={{ slug: "utilities" }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Clay Electric vs FPL
          </Link>
          .
        </p>
        <div className="mt-8">
          <FileAlertForm sourcePath="/faq" />
        </div>
      </PageBody>
    </main>
  );
}
