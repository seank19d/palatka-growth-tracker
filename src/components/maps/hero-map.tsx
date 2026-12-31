import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { STATUS_META } from "@/lib/constants";
import { lngLatToPercent, viewSize, type MapView } from "@/lib/geo";
import { toneClass } from "@/lib/stage-tone";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { RiverMap } from "./river-map";
import { pinPosition, spreadMarks } from "./spread";

/** Wide on purpose: the empty country west of town is where the headline sits. */
const HERO_VIEW: MapView = {
  west: -81.925,
  east: -81.525,
  north: 29.7365,
  south: 29.5835,
  zoom: 12,
};
/** Farther west than this and a pin would sit under the headline. */
const WEST_LIMIT = -81.74;

export function HeroMap({ projects }: { projects: Project[] }) {
  const marks = useMemo(() => {
    const size = viewSize(HERO_VIEW);
    const inView = projects
      .filter((p) => p.lat != null && p.lng != null && p.lng > WEST_LIMIT)
      .map((p) => {
        const at = lngLatToPercent(p.lng as number, p.lat as number, HERO_VIEW);
        return { slug: p.slug, name: p.name, project: p, ...at };
      })
      .filter((m) => m.y > 4 && m.y < 96 && m.x < 98)
      .sort((a, b) => a.x - b.x);
    const aspect = size.width / size.height;
    const compact = spreadMarks(inView, aspect, 10.4);
    return spreadMarks(inView, aspect, 5).map((m, i) => ({
      ...m,
      position: pinPosition(m, compact[i]),
    }));
  }, [projects]);

  return (
    <RiverMap view={HERO_VIEW} className="hero-map">
      <ul className="hero-pins" aria-label="Project files on the map">
        {marks.map((m, i) => (
          <li key={m.slug} style={{ ...m.position, animationDelay: `${i * 35}ms` }}>
            <Link
              to="/developments/$slug"
              params={{ slug: m.slug }}
              className={cn("hero-pin", toneClass(m.project.status), m.x > 84 && "hero-pin-left")}
            >
              <span className="map-dot" aria-hidden />
              <span className="hero-pin-card">
                <strong>{m.name}</strong>
                <span>{STATUS_META[m.project.status].label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </RiverMap>
  );
}
