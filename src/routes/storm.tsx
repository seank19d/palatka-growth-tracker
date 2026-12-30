import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CloudLightning, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { PackCta } from "@/components/guide/pack-cta";
import { QuizResult, QuizStep } from "@/components/quiz";
import { ProductBlock } from "@/components/guide/product-block";
import { fetchStorm } from "@/lib/data/api";
import { pickTitles } from "@/lib/kits";
import {
  STORM_FAQS,
  STORM_PACK_CTA,
  STORM_QUESTIONS,
  buildStormKit,
  buildStormStarterKit,
  scoreStorm,
  type StormAnswers,
} from "@/lib/storm";
import { breadcrumbJsonLd, faqJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/storm")({
  loader: () => fetchStorm(),
  head: () =>
    seo({
      title: "What to have in a Palatka house for storm season",
      description:
        "Hurricane season in Putnam is June through November. Answer a few questions about the house you’re in and get a list — water, lights, well vs city, and who to call. Amazon links; we may earn a commission.",
      path: "/storm",
    }),
  component: StormPage,
});

function StormPage() {
  const { products } = Route.useLoaderData();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<StormAnswers>>({});

  const current = STORM_QUESTIONS[step];
  const complete = step >= STORM_QUESTIONS.length;
  const read = complete ? scoreStorm(answers as StormAnswers) : null;
  const kitItems = useMemo(
    () => (complete ? buildStormKit(products, answers as StormAnswers) : []),
    [products, answers, complete],
  );
  const starterItems = useMemo(() => buildStormStarterKit(products), [products]);
  const packItems = useMemo(() => pickTitles(products, [...STORM_PACK_CTA.titles]), [products]);

  function pick<K extends keyof StormAnswers>(key: K, value: StormAnswers[K]) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStep((s) => Math.min(s + 1, STORM_QUESTIONS.length));
  }

  function reset() {
    setAnswers({});
    setStep(0);
  }

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Storm list", path: "/storm" },
          ]),
          faqJsonLd(STORM_FAQS),
        ]}
      />
      <PageHead>
        <Kicker>Storm season</Kicker>
        <h1>What to have in the house for storm season</h1>
        <p className="lede">
          Hurricane season here is June through November. Palatka isn’t on the ocean, but we still
          lose power and the river comes up. Answer a few questions about the house you’re in and
          we’ll put together a list.
        </p>
      </PageHead>
      <PageBody>
        {packItems.length ? (
          <div className="mt-10">
            <PackCta
              heading={STORM_PACK_CTA.heading}
              note={STORM_PACK_CTA.note}
              products={packItems}
            />
          </div>
        ) : null}

        {!complete ? (
          <>
            <div className="mt-10">
              <ProductBlock products={starterItems} heading="Starter storm picks" />
              <p className="mt-3 text-base leading-relaxed text-muted">
                Answer the questions below for a list tuned to your house. Or grab the basics now —
                stores empty out once a named storm is on the map.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Already shop Home Depot? Optional spare{" "}
                <a
                  href="https://www.homedepot.com/p/RYOBI-ONE-18V-Lithium-6-0-Ah-Battery-PBP007/315039437"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  RYOBI ONE+ 18V 6.0 Ah battery
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>{" "}
                for cordless lights and tools when power is out. We may earn a commission.
              </p>
            </div>
            <section className="mt-10">
              <QuizStep
                step={step}
                total={STORM_QUESTIONS.length}
                prompt={current.prompt}
                hint={current.hint}
                options={current.options}
                value={answers[current.key]}
                onPick={(value) => pick(current.key, value as never)}
                onBack={() => setStep((s) => Math.max(0, s - 1))}
              />
            </section>
          </>
        ) : read ? (
          <section className="mt-10 space-y-10">
            <QuizResult
              kicker={read.kicker}
              headline={read.headline}
              body={read.body}
              points={read.points}
              icon={<CloudLightning aria-hidden />}
            />

            <ProductBlock products={kitItems} heading="What to pick up" />

            <p className="text-base text-muted">
              This isn’t an official emergency list — Putnam County Emergency Management handles
              that. If you have a street, you can{" "}
              <Link
                to="/address"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                check whether it’s city or well
              </Link>
              . If you’re still between Collection and Alford, start with{" "}
              <Link
                to="/decide"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                buy now or wait
              </Link>
              .
            </p>
            <Button type="button" variant="outline" onClick={reset}>
              <RotateCcw className="size-4" />
              Start over
            </Button>
          </section>
        ) : null}

        <section className="mt-16 border-t border-border pt-10">
          <h2 className="font-display text-2xl font-semibold">Who to call</h2>
          <dl className="answers mt-6">
            {STORM_FAQS.map((f) => (
              <div key={f.question}>
                <dt>{f.question}</dt>
                <dd>{f.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-base">
            <Link
              to="/guide/$slug"
              params={{ slug: "utilities" }}
              className="inline-flex items-center gap-1 font-medium text-primary"
            >
              Utilities and who to call
              <ArrowRight className="size-4" />
            </Link>
          </p>
        </section>
      </PageBody>
    </main>
  );
}
