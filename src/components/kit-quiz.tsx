import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { PackCta } from "@/components/guide/pack-cta";
import { QuizResult, QuizStep } from "@/components/quiz";
import { ProductBlock } from "@/components/guide/product-block";
import { pickTitles, type KitDef } from "@/lib/kits";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import type { AffiliateProduct } from "@/lib/types";

export function KitQuiz({ kit, products }: { kit: KitDef; products: AffiliateProduct[] }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const current = kit.questions[step];
  const complete = step >= kit.questions.length;
  const read = complete ? kit.score(answers) : null;
  const items = useMemo(
    () => (complete ? pickTitles(products, kit.titles(answers)) : []),
    [complete, products, kit, answers],
  );
  const starterItems = useMemo(
    () => (kit.starterTitles?.length ? pickTitles(products, kit.starterTitles) : []),
    [products, kit],
  );
  const packItems = useMemo(
    () => (kit.packCta ? pickTitles(products, kit.packCta.titles) : []),
    [products, kit],
  );

  function pick(value: string) {
    setAnswers((prev) => ({ ...prev, [current.key]: value }));
    setStep((s) => Math.min(s + 1, kit.questions.length));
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
            { name: "The house", path: "/house" },
            { name: kit.breadcrumb, path: kit.path },
          ]),
          faqJsonLd(kit.faqs),
        ]}
      />
      <PageHead>
        <Kicker>{kit.kicker}</Kicker>
        <h1>{kit.title}</h1>
        <p className="lede">{kit.lede}</p>
      </PageHead>
      <PageBody>
        {kit.packCta && packItems.length ? (
          <div className="mt-10">
            <PackCta heading={kit.packCta.heading} note={kit.packCta.note} products={packItems} />
          </div>
        ) : null}

        {!complete ? (
          <>
            {starterItems.length && !packItems.length ? (
              <div className="mt-10">
                <ProductBlock
                  products={starterItems}
                  heading={kit.starterHeading ?? "Starter picks"}
                />
                {kit.starterNote ? (
                  <p className="mt-3 text-base leading-relaxed text-muted">{kit.starterNote}</p>
                ) : null}
              </div>
            ) : null}
            <section className="mt-10">
              <h2 className="mb-4 font-display text-2xl font-semibold">
                Want a list matched to your home?
              </h2>
              <p className="mb-5 text-muted">
                The questions are optional. You can shop the essentials above at any time.
              </p>
              <QuizStep
                step={step}
                total={kit.questions.length}
                prompt={current.prompt}
                hint={current.hint}
                options={current.options}
                value={answers[current.key]}
                onPick={(value) => pick(value)}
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
            />

            {items.length ? <ProductBlock products={items} heading={kit.listHeading} /> : null}

            <p className="text-base text-muted">
              {kit.related.map((r, i) => (
                <span key={r.to}>
                  {i > 0 ? " · " : null}
                  <Link
                    to={r.to}
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {r.label}
                  </Link>
                </span>
              ))}
            </p>
            {kit.endNote ? (
              <p className="text-base leading-relaxed text-muted">
                {kit.endNote.before}
                {kit.endNote.links.map((l, i) => (
                  <span key={l.href}>
                    {i === 0 ? null : i === kit.endNote!.links.length - 1 ? " or " : ", "}
                    <Link
                      to={l.href}
                      className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                      {l.label}
                    </Link>
                  </span>
                ))}
                {kit.endNote.after}
              </p>
            ) : null}
            <Button type="button" variant="outline" onClick={reset}>
              <RotateCcw className="size-4" />
              Start over
            </Button>
          </section>
        ) : null}

        <section className="mt-16 border-t border-border pt-10">
          <h2 className="font-display text-2xl font-semibold">A few things people ask</h2>
          <dl className="answers mt-6">
            {kit.faqs.map((f) => (
              <div key={f.question}>
                <dt>{f.question}</dt>
                <dd>{f.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-base">
            <Link to="/house" className="inline-flex items-center gap-1 font-medium text-primary">
              All the house lists
              <ArrowRight className="size-4" />
            </Link>
          </p>
        </section>
      </PageBody>
    </main>
  );
}
