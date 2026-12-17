import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { JsonLd } from "@/components/json-ld";
import { DigestSignupForm } from "@/components/leads/digest-signup-form";
import { formatDateShort, splitSourceLabel } from "@/lib/format";
import { fetchUpdates } from "@/lib/data/api";
import { absoluteUrl, breadcrumbJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/whats-new")({
  loader: () => fetchUpdates(),
  head: () =>
    seo({
      title: "Palatka & Putnam County FL housing development news",
      description:
        "Verified Palatka and East Palatka housing updates — Collection prices, Putnam hearing calendar, Alford Farms permits, Ord. 2026-47. Florida-only; out-of-state Putnam noise excluded.",
      path: "/whats-new",
    }),
  component: WhatsNew,
});

function WhatsNew() {
  const updates = Route.useLoaderData();
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "What’s new", path: "/whats-new" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Palatka & Putnam County FL housing development news",
            itemListElement: updates.slice(0, 20).map((u, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: u.title,
              url: absoluteUrl(`/whats-new#update-${u.id}`),
            })),
          },
        ]}
      />
      <Kicker>Updates</Kicker>
      <h1 className="mt-3 font-display text-4xl font-semibold">
        Palatka &amp; Putnam County housing development news
      </h1>
      <p className="mt-3 text-lg text-muted">
        Short entries when a Florida status changes, a document lands, or a source item is worth
        keeping. Automatic out-of-state Putnam headlines are quarantined. Older summaries stay on
        each project page.
      </p>
      <div className="mt-8">
        <DigestSignupForm source="whats-new" />
      </div>
      <ol className="mt-10">
        {updates.map((u) => (
          <li
            key={u.id}
            id={`update-${u.id}`}
            className="scroll-mt-24 grid gap-2 border-t border-border py-8 first:border-t-0 sm:grid-cols-[8.5rem_1fr] sm:gap-8"
          >
            <p className="font-mono text-xs tabular-nums text-subtle">
              {formatDateShort(u.createdAt)}
              {u.projectName ? (
                <span className="mt-1 block normal-case tracking-normal">{u.projectName}</span>
              ) : null}
            </p>
            <div>
              <h2 className="font-display text-2xl font-semibold">{u.title}</h2>
              <p className="mt-2 text-lg leading-relaxed text-fg">{u.body}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                {u.sourceLabel ? <SourceCite label={u.sourceLabel} /> : null}
                {u.projectSlug ? (
                  <Link
                    to="/developments/$slug"
                    params={{ slug: u.projectSlug }}
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    Open project record
                  </Link>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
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
