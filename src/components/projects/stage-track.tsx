import { STATUS_META, STATUS_ORDER } from "@/lib/constants";
import { toneClass } from "@/lib/stage-tone";
import type { ProjectStatus } from "@/lib/types";

/** Eight ticks, one per stage, filled up to where the file stands. */
export function StageTrack({
  status,
  showName = true,
}: {
  status: ProjectStatus;
  showName?: boolean;
}) {
  const step = STATUS_META[status].step;
  return (
    <div className={`stage-track ${toneClass(status)}`}>
      <div className="stage-ticks" aria-hidden="true">
        {STATUS_ORDER.map((id, i) => (
          <span key={id} data-on={i <= step || undefined} data-here={i === step || undefined} />
        ))}
      </div>
      <p>
        Stage {step + 1} of {STATUS_ORDER.length}
        {showName ? ` · ${STATUS_META[status].label}` : null}
      </p>
    </div>
  );
}
