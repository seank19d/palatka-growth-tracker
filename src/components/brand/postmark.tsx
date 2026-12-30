import { useId } from "react";

/** Self-made drawing for the Friday email: a cancelled postmark with river waves. */
export function Postmark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 250 130" className={className} fill="none" aria-hidden="true">
      <defs>
        <path id={`${id}-top`} d="M22 65a43 43 0 0 1 86 0" />
        <path id={`${id}-bottom`} d="M14.5 65a50.5 50.5 0 0 0 101 0" />
      </defs>
      <circle cx="65" cy="65" r="58" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="65" cy="65" r="36" stroke="currentColor" strokeWidth="1.5" />
      <g fill="currentColor" fontFamily="var(--font-sans)" fontWeight="700" fontSize="12">
        <text textAnchor="middle" letterSpacing="2.5">
          <textPath href={`#${id}-top`} startOffset="50%">
            PALATKA
          </textPath>
        </text>
        <text textAnchor="middle" letterSpacing="2">
          <textPath href={`#${id}-bottom`} startOffset="50%">
            FLORIDA
          </textPath>
        </text>
        <text x="65" y="70" textAnchor="middle" fontSize="15" letterSpacing="1">
          FRIDAY
        </text>
      </g>
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        {[38, 52, 66, 80, 94].map((y) => (
          <path key={y} d={`M128 ${y}q9-9 19 0t19 0 19 0 19 0 19 0 19 0`} />
        ))}
      </g>
    </svg>
  );
}
