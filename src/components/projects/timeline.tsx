import { formatDateShort, isoDay } from "@/lib/format";
import type { Milestone } from "@/lib/types";

export function Timeline({ milestones }: { milestones: Milestone[] }) {
  if (!milestones.length) {
    return <p className="text-base text-muted">No dated milestones in the public file yet.</p>;
  }
  return (
    <ol className="timeline">
      {milestones.map((m) => (
        <li key={m.id}>
          <time dateTime={isoDay(m.occurredOn)}>{formatDateShort(m.occurredOn)}</time>
          <div>
            <h3 className="font-sans text-lg font-semibold leading-snug">{m.title}</h3>
            {m.body ? <p className="mt-1 text-base leading-relaxed text-muted">{m.body}</p> : null}
            {m.sourceLabel ? (
              <p className="mt-2 text-xs text-subtle">
                Source:{" "}
                {m.sourceUrl ? (
                  <a
                    href={m.sourceUrl}
                    className="underline underline-offset-2 hover:text-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {m.sourceLabel}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  m.sourceLabel
                )}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
