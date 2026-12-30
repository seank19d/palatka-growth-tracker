import { cn } from "@/lib/utils";

/** Print colophon: a square ink block with a cut-out P and an azalea edge. */
export function BrandMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("shrink-0", className)}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="32" height="32" rx="4" fill="currentColor" />
      <path d="M27 0h1a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4h-1z" fill="var(--color-azalea)" />
      <path
        fill="var(--mark-cut, var(--color-bg))"
        d="M7.6 6.4h8.4c4.7 0 7.7 2.6 7.7 6.7s-3 6.7-7.7 6.7h-5.1V25.6H7.6V6.4Zm3.3 2.9v7.6h5c2.65 0 4.35-1.5 4.35-3.8S18.55 9.3 15.9 9.3H10.9Z"
      />
    </svg>
  );
}
