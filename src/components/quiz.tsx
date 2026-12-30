import type { ReactNode } from "react";
import { ArrowLeft, Check } from "lucide-react";

type Option = { value: string; label: string; detail: string };

/** One question at a time, shared by the "now or wait", storm and house-list pages. */
export function QuizStep({
  step,
  total,
  prompt,
  hint,
  options,
  value,
  onPick,
  onBack,
}: {
  step: number;
  total: number;
  prompt: string;
  hint: string;
  options: ReadonlyArray<Option>;
  value?: string;
  onPick: (value: string) => void;
  onBack: () => void;
}) {
  return (
    <div className="quiz">
      <div className="quiz-top">
        <p>
          Question {step + 1} of {total}
        </p>
        {step > 0 ? (
          <button type="button" onClick={onBack}>
            <ArrowLeft aria-hidden />
            Back
          </button>
        ) : null}
      </div>
      <div className="progress" aria-hidden="true">
        <div style={{ transform: `scaleX(${(step + 1) / total})` }} />
      </div>
      <h2>{prompt}</h2>
      <p className="mt-2 text-muted">{hint}</p>
      <ul>
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <li key={opt.value}>
              <button
                type="button"
                className="option"
                data-selected={selected || undefined}
                onClick={() => onPick(opt.value)}
              >
                <span className="option-mark" aria-hidden>
                  {selected ? <Check strokeWidth={3} /> : null}
                </span>
                <span>
                  <strong>{opt.label}</strong>
                  <span>{opt.detail}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function QuizResult({
  kicker,
  headline,
  body,
  points,
  icon,
}: {
  kicker: string;
  headline: string;
  body: string;
  points: ReadonlyArray<string>;
  icon?: ReactNode;
}) {
  return (
    <article className="quiz-result">
      <p className="kicker">
        {icon}
        {kicker}
      </p>
      <h2>{headline}</h2>
      <p>{body}</p>
      <ul>
        {points.map((p) => (
          <li key={p}>
            <Check aria-hidden />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
