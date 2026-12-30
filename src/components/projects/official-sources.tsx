import { ExternalLink } from "lucide-react";
import type { OfficialLink, Project } from "@/lib/types";

const SHARED: OfficialLink[] = [
  {
    label: "Putnam County Property Appraiser",
    url: "https://pa.putnam-fl.com/",
  },
  {
    label: "Putnam County School District zoning maps",
    url: "https://www.putnamschools.org/page/zoning-maps/",
  },
];

function dedupe(links: OfficialLink[]): OfficialLink[] {
  const seen = new Set<string>();
  const out: OfficialLink[] = [];
  for (const l of links) {
    const key = l.url.replace(/\/$/, "").toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(l);
  }
  return out;
}

export function OfficialSources({ project }: { project: Project }) {
  const links = dedupe([...project.officialLinks, ...SHARED]);
  if (!links.length) return null;

  return (
    <section className="mt-12" aria-label="Official sources">
      <h2 id="verify" className="section-title">
        Verify yourself
      </h2>
      <p className="mt-1 text-base text-muted">
        County and agency pages win if anything here disagrees.
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.url}>
            <a href={l.url} target="_blank" rel="noopener noreferrer" className="source-link">
              <span>
                {l.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
              <ExternalLink className="size-4 shrink-0 text-subtle" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
