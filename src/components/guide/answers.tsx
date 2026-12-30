import type { ReactNode } from "react";

export const LINK = "font-medium text-primary underline-offset-4 hover:underline";

export function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={LINK} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Phone({ number }: { number: string }) {
  const digits = number.replace(/\D/g, "").replace(/^1/, "");
  return (
    <a href={`tel:+1${digits}`} className={`${LINK} whitespace-nowrap tabular-nums`}>
      {number}
    </a>
  );
}

export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-base text-fg">{children}</dd>
    </div>
  );
}

/** "Common questions" and the source list at the end of a guide. */
export function GuideAnswers({
  id,
  faqs,
  sources,
}: {
  id: string;
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  sources: ReadonlyArray<{ label: string; url: string }>;
}) {
  return (
    <section className="mt-12 border-t border-border pt-8" aria-labelledby={id}>
      <h2 id={id} className="font-display text-2xl font-semibold md:text-3xl">
        Common questions
      </h2>
      <dl className="mt-4 max-w-prose space-y-6">
        {faqs.map((f) => (
          <div key={f.question}>
            <dt className="text-lg font-medium">{f.question}</dt>
            <dd className="mt-1 text-lg leading-relaxed text-muted">{f.answer}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-8 text-base font-medium">Sources</h3>
      <ul className="mt-2 space-y-1 text-base">
        {sources.map((s) => (
          <li key={s.url}>
            <External href={s.url}>{s.label}</External>
          </li>
        ))}
      </ul>
    </section>
  );
}
