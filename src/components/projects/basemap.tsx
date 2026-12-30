import { tilesForView, viewSize, type MapView } from "@/lib/geo";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Basemap({
  view,
  className,
  children,
}: {
  view: MapView;
  className?: string;
  children?: ReactNode;
}) {
  const tiles = tilesForView(view);
  const size = viewSize(view);

  return (
    <div
      className={cn("street-map", className)}
      style={{ aspectRatio: `${size.width} / ${size.height}` }}
    >
      <div className="street-map-tiles">
        {tiles.map((t) => (
          <img
            key={t.key}
            src={t.src}
            alt=""
            loading="lazy"
            draggable={false}
            className="absolute max-w-none select-none"
            style={{
              left: `${t.left}%`,
              top: `${t.top}%`,
              width: `${t.width}%`,
              height: `${t.height}%`,
            }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
