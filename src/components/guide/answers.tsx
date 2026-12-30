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
    <section className="mt-12" aria-labelledby={id}>
      <h2 id={id} className="section-title">
        Common questions
      </h2>
      <dl className="answers mt-4">
        {faqs.map((f) => (
          <div key={f.question}>
            <dt>{f.question}</dt>
            <dd>{f.answer}</dd>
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
