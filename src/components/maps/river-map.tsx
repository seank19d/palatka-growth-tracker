import type { ReactNode } from "react";
import { lngLatToPercent, vectorViewBox, viewSize, type MapView } from "@/lib/geo";
import { cn } from "@/lib/utils";

const PLACES = [
  { name: "Palatka", lng: -81.6535, lat: 29.6565, town: true },
  { name: "East Palatka", lng: -81.5935, lat: 29.6455, town: true },
  { name: "US 17", lng: -81.6585, lat: 29.7185 },
  { name: "SR 19", lng: -81.7105, lat: 29.6125 },
  { name: "SR 20", lng: -81.785, lat: 29.6355 },
  { name: "SR 100", lng: -81.744, lat: 29.6775 },
  { name: "SR 207", lng: -81.572, lat: 29.6875 },
] as const;

/** The county drawn as vectors, so it follows the page theme and needs no map tiles. */
export function RiverMap({
  view,
  className,
  children,
}: {
  view: MapView;
  className?: string;
  children?: ReactNode;
}) {
  const size = viewSize(view);
  return (
    <div
      className={cn("river-map", className)}
      style={{ aspectRatio: `${size.width} / ${size.height}` }}
    >
      <svg className="river-map-base" viewBox={vectorViewBox(view)} aria-hidden="true">
        <use href="/maps/putnam.svg#lakes" className="map-lakes" />
        <use href="/maps/putnam.svg#rail" className="map-rail" />
        <use href="/maps/putnam.svg#roads" className="map-roads" />
        <use href="/maps/putnam.svg#river" className="map-river" />
        <use href="/maps/putnam.svg#roads" className="map-bridges" />
      </svg>
      <div aria-hidden="true">
        {PLACES.map((p) => {
          const at = lngLatToPercent(p.lng, p.lat, view);
          if (at.x < 3 || at.x > 97 || at.y < 4 || at.y > 96) return null;
          return (
            <span
              key={p.name}
              className={"town" in p ? "map-town" : "map-route"}
              data-west={at.x < 38 || undefined}
              style={{ left: `${at.x}%`, top: `${at.y}%` }}
            >
              {p.name}
            </span>
          );
        })}
        <RiverName view={view} />
      </div>
      {children}
    </div>
  );
}

function RiverName({ view }: { view: MapView }) {
  const at = lngLatToPercent(-81.612, 29.7065, view);
  if (at.y < 4) return null;
  return (
    <span className="map-river-name" style={{ left: `${at.x}%`, top: `${at.y}%` }}>
      St. Johns River
    </span>
  );
}
