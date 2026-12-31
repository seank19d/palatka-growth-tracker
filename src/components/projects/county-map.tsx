import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MapLegend } from "@/components/maps/map-legend";
import { RiverMap } from "@/components/maps/river-map";
import { pinPosition, spreadMarks, type Mark, type Placed } from "@/components/maps/spread";
import {
  boundsFromPoints,
  clampPercent,
  fitMapView,
  frameDirection,
  lngLatToPercent,
  scaleBarMiles,
  viewSize,
} from "@/lib/geo";
import { useProjectFocus } from "@/lib/project-focus";
import { STATUS_META } from "@/lib/constants";
import { toneClass } from "@/lib/stage-tone";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

type SiteMark = Mark & { n: number; status: Project["status"] };

function Leads({ marks, className }: { marks: (SiteMark & Placed)[]; className: string }) {
  return (
    <svg className={cn("county-map-lead", className)} aria-hidden>
      {marks.map((m) =>
        Math.abs(m.ox - m.x) < 0.2 && Math.abs(m.oy - m.y) < 0.2 ? null : (
          <g key={m.slug}>
            <line x1={`${m.x}%`} y1={`${m.y}%`} x2={`${m.ox}%`} y2={`${m.oy}%`} />
            <circle cx={`${m.x}%`} cy={`${m.y}%`} r={2.6} />
          </g>
        ),
      )}
    </svg>
  );
}

export function CountyMap({ projects }: { projects: Project[] }) {
  const focus = useProjectFocus();
  const [local, setLocal] = useState<string | null>(null);
  const hover = focus?.slug ?? local;
  const setHover = (slug: string | null) => {
    if (focus) focus.setSlug(slug);
    else setLocal(slug);
  };
  const located = useMemo(
    () =>
      projects
        .filter((p) => p.lat != null && p.lng != null)
        .slice()
        .sort((a, b) => (a.lng ?? 0) - (b.lng ?? 0)),
    [projects],
  );

  const view = useMemo(() => {
    const bounds = boundsFromPoints(
      located.map((p) => ({ lat: p.lat as number, lng: p.lng as number })),
    );
    return fitMapView(bounds, { minHeightRatio: 0.66 });
  }, [located]);

  const size = viewSize(view);
  const aspect = size.width / size.height;
  const scale = scaleBarMiles(view);
  const { marks, compact } = useMemo(() => {
    let n = 0;
    const raw: SiteMark[] = [];
    for (const proj of located) {
      const p = lngLatToPercent(proj.lng as number, proj.lat as number, view);
      const clamped = clampPercent(p);
      if (clamped.off) continue;
      n += 1;
      raw.push({
        slug: proj.slug,
        name: proj.name,
        status: proj.status,
        n,
        x: p.x,
        y: p.y,
      });
    }
    return { marks: spreadMarks(raw, aspect, 6), compact: spreadMarks(raw, aspect, 13.4) };
  }, [located, view, aspect]);
  const markBySlug = useMemo(() => new Map(marks.map((m) => [m.slug, m])), [marks]);

  const isDim = (slug: string) => Boolean(focus?.visible && !focus.visible.has(slug));

  return (
    <section
      className="county-map"
      data-map="locator"
      aria-label="Map of Palatka and East Palatka with numbered housing sites"
    >
      <div className="county-map-head">
        <div>
          <h2>Palatka &amp; East Palatka locator</h2>
          <p>
            Numbered sites around Palatka and East Palatka. Sites too far out to show here are in
            the list, with the direction.
          </p>
        </div>
        <MapLegend />
      </div>

      <div className="county-map-grid">
        <RiverMap view={view}>
          <Leads marks={marks} className="leads-wide" />
          <Leads marks={compact} className="leads-compact" />
          <span className="map-north" aria-hidden>
            N
          </span>
          <div className="map-scale" style={{ width: `${scale.widthPct}%` }}>
            <span>{scale.miles} mi</span>
          </div>

          {marks.map((m, i) => {
            const active = hover === m.slug;
            return (
              <Link
                key={m.slug}
                to="/developments/$slug"
                params={{ slug: m.slug }}
                title={m.name}
                aria-label={`${m.n}. ${m.name}, ${STATUS_META[m.status].label}`}
                onMouseEnter={() => setHover(m.slug)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(m.slug)}
                onBlur={() => setHover(null)}
                style={pinPosition(m, compact[i])}
                className={cn("county-pin", toneClass(m.status))}
                data-active={active || undefined}
                data-dim={(isDim(m.slug) && !active) || undefined}
              >
                <span>{m.n}</span>
              </Link>
            );
          })}
        </RiverMap>

        <ol className="county-map-list">
          {located.map((proj) => {
            const mark = markBySlug.get(proj.slug);
            const active = hover === proj.slug;
            return (
              <li key={proj.slug}>
                <Link
                  to="/developments/$slug"
                  params={{ slug: proj.slug }}
                  onMouseEnter={() => setHover(proj.slug)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(proj.slug)}
                  onBlur={() => setHover(null)}
                  data-active={active || undefined}
                  data-dim={(isDim(proj.slug) && !active) || undefined}
                >
                  <span
                    className={cn("county-map-number", mark && toneClass(proj.status))}
                    data-off={!mark || undefined}
                  >
                    {mark ? mark.n : "—"}
                  </span>
                  <span className="min-w-0">
                    <strong>{proj.name}</strong>
                    <span>
                      {proj.area} · {STATUS_META[proj.status].label}
                      {!mark && proj.lat != null && proj.lng != null
                        ? ` · ${frameDirection(proj.lat, proj.lng)} of this map`
                        : ""}
                    </span>
                    <span className="county-map-coords">
                      {proj.lat != null && proj.lng != null
                        ? `${proj.lat.toFixed(4)}°N  ${Math.abs(proj.lng).toFixed(4)}°W`
                        : null}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="map-credit">
        <span>Rivers and roads: U.S. Census Bureau, simplified</span>
        <a
          href="https://www.openstreetmap.org/#map=13/29.656/-81.605"
          target="_blank"
          rel="noopener noreferrer"
        >
          OpenStreetMap
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </section>
  );
}
