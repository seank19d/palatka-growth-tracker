import { slugId } from "@/lib/format";
import type { GuideSection } from "@/lib/types";

export function GuideProse({ sections }: { sections: GuideSection[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section, i) => (
        <section key={section.heading ?? i} className="space-y-4">
          {section.heading ? (
            <h2 id={slugId(section.heading)} className="section-title">
              {section.heading}
            </h2>
          ) : null}
          {section.paragraphs?.map((p) => (
            <p key={p.slice(0, 40)} className="max-w-prose text-lg leading-relaxed text-fg">
              {p}
            </p>
          ))}
          {section.list ? (
            <ul className="prose-list">
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {section.callout ? (
            <aside className="callout">
              <p>{section.callout.title}</p>
              <p className="mt-1 leading-relaxed">{section.callout.body}</p>
            </aside>
          ) : null}
        </section>
      ))}
    </div>
  );
}
