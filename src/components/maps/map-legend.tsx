import { TONES } from "@/lib/stage-tone";
import { cn } from "@/lib/utils";

export function MapLegend({ className }: { className?: string }) {
  return (
    <ul className={cn("map-legend", className)} aria-label="Pin colors">
      {TONES.map((t) => (
        <li key={t.tone}>
          <span className={`map-dot tone-${t.tone}`} aria-hidden />
          {t.label}
        </li>
      ))}
    </ul>
  );
}
