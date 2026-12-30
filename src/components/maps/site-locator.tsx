import { vectorPoint } from "@/lib/geo";
import { toneClass } from "@/lib/stage-tone";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

/** A small crop of the river map, centred on one project. */
export function SiteLocator({
  project,
  span = 380,
  className,
}: {
  project: Pick<Project, "lat" | "lng" | "status">;
  /** Width of the crop in map units; about 42 units to a mile. */
  span?: number;
  className?: string;
}) {
  if (project.lat == null || project.lng == null) return null;
  const { x, y } = vectorPoint(project.lng, project.lat);
  const height = span * 0.4;
  return (
    <svg
      className={cn("site-locator", toneClass(project.status), className)}
      viewBox={`${x - span / 2} ${y - height / 2} ${span} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <use href="/maps/locator.svg#water" className="map-river" />
      <use href="/maps/locator.svg#roads" className="map-roads" />
      <circle cx={x} cy={y} r={span * 0.045} className="site-locator-halo" />
      <circle cx={x} cy={y} r={span * 0.019} className="site-locator-pin" />
    </svg>
  );
}
