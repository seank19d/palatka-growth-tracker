import { STATUS_ORDER, STATUS_META } from "@/lib/constants";
import { toneClass } from "@/lib/stage-tone";
import type { ProjectStatus } from "@/lib/types";
import { StageTrack } from "./stage-track";

export function StatusPipeline({ current }: { current: ProjectStatus }) {
  const step = STATUS_META[current].step;
  return (
    <div className={`pipeline ${toneClass(current)}`}>
      <div className="md:hidden">
        <StageTrack status={current} />
      </div>
      <p className="pipeline-title">
        Stage {step + 1} of {STATUS_ORDER.length} · {STATUS_META[current].label}
      </p>
      <ol>
        {STATUS_ORDER.map((id, i) => (
          <li
            key={id}
            data-on={i <= step || undefined}
            data-here={i === step || undefined}
            aria-current={i === step ? "step" : undefined}
          >
            {STATUS_META[id].label}
          </li>
        ))}
      </ol>
    </div>
  );
}
