import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { JsonLd } from "@/components/json-ld";
import { DigestSignupForm } from "@/components/leads/digest-signup-form";
import { formatDateShort, isoDay, splitSourceLabel } from "@/lib/format";
import { fetchUpdates } from "@/lib/data/api";
import { PAGE_SEO } from "@/lib/data/page-seo";
import { absoluteUrl, breadcrumbJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/whats-new")({
  loader: () => fetchUpdates(),
  head: () => seo({ ...PAGE_SEO.whatsNew, path: "/whats-new", siteName: false }),
  component: WhatsNew,
});

function WhatsNew() {
  const updates = Route.useLoaderData();
  const days = groupByDay(updates);
  const toc = days
    .slice(0, 20)
    .map(({ day, items }) => ({ id: `date-${day}`, label: formatDateShort(items[0].createdAt) }));
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "What’s new", path: "/whats-new" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Palatka and Putnam County development news",
            itemListElement: updates.slice(0, 20).map((u, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: u.title,
              url: absoluteUrl(`/whats-new#update-${u.id}`),
            })),
          },
        ]}
      />
      <PageHead>
        <div className="file-head">
          <div>
            <Kicker>Updates</Kicker>
            <h1>Palatka and Putnam County development news</h1>
            <p className="lede">
              Short, dated notes when a project moves, a permit is issued, a price changes or a
              hearing is set. Looking for a home now? See{" "}
              <Link
                to="/palatka-new-construction"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                new homes for sale in Palatka
              </Link>
              .
            </p>
          </div>
          <DigestSignupForm source="whats-new" compact />
        </div>
      </PageHead>
      <PageBody toc={toc}>
        {days.map(({ day, items }) => (
          <section key={day} className="feed-day" aria-labelledby={`date-${day}`}>
            <h2 id={`date-${day}`}>
              <time dateTime={day}>{formatDateShort(items[0].createdAt)}</time>
            </h2>
            {items.map((u) => (
              <article key={u.id} id={`update-${u.id}`} className="feed-item">
                {u.projectName ? <p className="feed-tag">{u.projectName}</p> : null}
                <h3>{u.title}</h3>
                <p className="text-lg leading-relaxed">{u.body}</p>
                <div className="feed-foot">
                  {u.sourceLabel ? <SourceCite label={u.sourceLabel} /> : null}
                  {u.projectSlug ? (
                    <Link
                      to="/developments/$slug"
                      params={{ slug: u.projectSlug }}
                      className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                      Open project record
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </section>
        ))}
      </PageBody>
    </main>
  );
}

type Update = Awaited<ReturnType<typeof fetchUpdates>>[number];
type Day = { day: string; items: Update[] };

function groupByDay(updates: Update[]): Day[] {
  const days: Day[] = [];
  for (const u of updates) {
    const day = isoDay(u.createdAt) ?? "";
    const last = days.at(-1);
    if (last?.day === day) last.items.push(u);
    else days.push({ day, items: [u] });
  }
  return days;
}

function SourceCite({ label }: { label: string }) {
  const { text, url } = splitSourceLabel(label);
  if (!url) {
    return <span className="text-subtle">Source: {text}</span>;
  }
  return (
    <span className="text-subtle">
      Source: {text} ·{" "}
      <a
        href={url}
        className="font-medium text-primary underline-offset-4 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open source
        <span className="sr-only"> ({text}, opens in a new tab)</span>
      </a>
    </span>
  );
}
