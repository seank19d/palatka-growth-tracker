import { STATUS_META, STATUS_ORDER } from "@/lib/constants";
import { toneClass } from "@/lib/stage-tone";
import type { Project } from "@/lib/types";

/** One block per project file, stacked under the stage it has reached. */
export function StageChart({ projects }: { projects: Project[] }) {
  return (
    <ol className="stage-chart" aria-label="Project files at each stage">
      {STATUS_ORDER.map((id) => {
        const count = projects.filter((p) => p.status === id).length;
        return (
          <li key={id} className={toneClass(id)} data-empty={count === 0 || undefined}>
            <span className="stage-chart-blocks" aria-hidden="true">
              {Array.from({ length: count }, (_, i) => (
                <span key={i} />
              ))}
            </span>
            <strong>{count}</strong>
            <span className="stage-chart-name">{STATUS_META[id].label}</span>
          </li>
        );
      })}
    </ol>
  );
}
