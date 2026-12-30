import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { QuizResult, QuizStep } from "@/components/quiz";
import { ProductBlock } from "@/components/guide/product-block";
import { StatusBadge } from "@/components/projects/status-badge";
import { fetchDecide } from "@/lib/data/api";
import {
  buildKit,
  DECIDE_FAQS,
  DEFAULT_KIT,
  QUESTIONS,
  scoreDecide,
  type DecideAnswers,
  type KitPrefs,
  type Verdict,
} from "@/lib/decide";
import { breadcrumbJsonLd, faqJsonLd, seo } from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";

export const Route = createFileRoute("/decide")({
  loader: () => fetchDecide(),
  head: () =>
    seo({
      title: "Buy Palatka new construction now or wait?",
      description:
        "Six questions: Collection is listed as selling; re-check Nobles inventory; Alford Farms is still a PUD file. Plain read — house lists are on /house.",
      path: "/decide",
    }),
  component: DecidePage,
});

function DecidePage() {
  const { projects, products } = Route.useLoaderData();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<DecideAnswers>>({});
  const [kit, setKit] = useState<KitPrefs>(DEFAULT_KIT);

  const current = QUESTIONS[step];
  const complete = step >= QUESTIONS.length;
  const verdict = complete ? scoreDecide(answers as DecideAnswers) : null;
  const kitItems = useMemo(
    () => (verdict ? buildKit(products, kit, verdict.id) : []),
    [products, kit, verdict],
  );

  function pick<K extends keyof DecideAnswers>(key: K, value: DecideAnswers[K]) {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    window.setTimeout(() => setStep((s) => Math.min(s + 1, QUESTIONS.length)), 140);
  }

  function reset() {
    setAnswers({});
    setStep(0);
    setKit(DEFAULT_KIT);
  }

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Now or wait", path: "/decide" },
          ]),
          faqJsonLd(DECIDE_FAQS),
        ]}
      />
      <PageHead>
        <Kicker>Decision file</Kicker>
        <h1>Buy now, or wait on the big PUD?</h1>
        <p className="lede">
          Six questions. A plain-language read of what’s selling versus what’s still a Putnam file.
          Then a first-week kit for the house you actually land.
        </p>
      </PageHead>
      <PageBody>
        {!complete ? (
          <section>
            <QuizStep
              step={step}
              total={QUESTIONS.length}
              prompt={current.prompt}
              hint={current.hint}
              options={current.options}
              value={answers[current.key]}
              onPick={(value) => pick(current.key, value as never)}
              onBack={() => setStep((s) => Math.max(0, s - 1))}
            />
          </section>
        ) : verdict ? (
          <Result
            verdict={verdict}
            projects={projects}
            kit={kit}
            setKit={setKit}
            kitItems={kitItems}
            onReset={reset}
          />
        ) : null}
      </PageBody>
    </main>
  );
}

function Result({
  verdict,
  projects,
  kit,
  setKit,
  kitItems,
  onReset,
}: {
  verdict: Verdict;
  projects: Project[];
  kit: KitPrefs;
  setKit: (next: KitPrefs) => void;
  kitItems: ReturnType<typeof buildKit>;
  onReset: () => void;
}) {
  function project(slug: string) {
    return projects.find((p) => p.slug === slug);
  }

  return (
    <section className="space-y-10">
      <QuizResult
        kicker={verdict.kicker}
        headline={verdict.headline}
        body={verdict.body}
        points={verdict.points}
      />

      <div className="grid gap-3">
        <FileLink slot={verdict.primary} project={project(verdict.primary.slug)} featured />
        <FileLink slot={verdict.secondary} project={project(verdict.secondary.slug)} />
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold">First-week kit</h2>
        <p className="mt-2 text-base leading-relaxed text-muted">
          Tune it for the house you land. Links go to Amazon; we may earn a commission.
        </p>
        <div className="mt-5 space-y-4">
          <ChipRow
            label="Household"
            value={kit.household}
            onChange={(household) => setKit({ ...kit, household })}
            options={[
              { value: "couple", label: "1–2 people" },
              { value: "family", label: "3–4" },
              { value: "large", label: "5+" },
            ]}
          />
          <ChipRow
            label="Water"
            value={kit.water}
            onChange={(water) => setKit({ ...kit, water })}
            options={[
              { value: "city", label: "City water" },
              { value: "well", label: "Well / septic" },
              { value: "unsure", label: "Not sure" },
            ]}
          />
          <ChipRow
            label="Storm season"
            value={kit.storm}
            onChange={(storm) => setKit({ ...kit, storm })}
            options={[
              { value: "season", label: "Moving Jun–Nov" },
              { value: "off", label: "Other months" },
            ]}
          />
        </div>
        <div className="mt-6">
          <ProductBlock products={kitItems} heading="For the truck and the first night" />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/guide">
            Open the living guide
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/move">Moving list</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/house">House lists</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/address">Decode a street</Link>
        </Button>
        <Button type="button" variant="outline" onClick={onReset}>
          <RotateCcw className="size-4" />
          Start over
        </Button>
      </div>
    </section>
  );
}

function FileLink({
  slot,
  project,
  featured = false,
}: {
  slot: Verdict["primary"];
  project?: Project;
  featured?: boolean;
}) {
  return (
    <Link
      to="/developments/$slug"
      params={{ slug: slot.slug }}
      className={cn("file-link", featured && "file-link-featured")}
    >
      <span>
        <span className="block font-display text-xl font-semibold">{slot.label}</span>
        <span className="mt-1 block text-base text-muted">{slot.why}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2">
        {project ? <StatusBadge status={project.status} /> : null}
        <ArrowRight className="size-4 text-primary" />
      </span>
    </Link>
  );
}

function ChipRow<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: string }>;
}) {
  return (
    <div>
      <p className="font-medium" aria-hidden="true">
        {label}
      </p>
      <div className="chips mt-2" role="group" aria-label={label}>
        {options.map((o) => {
          const on = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => onChange(o.value)}
              className="chip"
              aria-pressed={on}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
