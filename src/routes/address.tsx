import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Droplets, GraduationCap, Search, Waves, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { JsonLd } from "@/components/json-ld";
import { Kicker } from "@/components/brand/kicker";
import { PageBody, PageHead } from "@/components/layout/page";
import { ProductBlock } from "@/components/guide/product-block";
import { MapEmbed } from "@/components/projects/map-embed";
import { StatusBadge } from "@/components/projects/status-badge";
import { decodeAddress } from "@/lib/data/api";
import { ADDRESS_EXAMPLES, ADDRESS_FAQS, type DecodeFact, type DecodeResult } from "@/lib/decode";
import { breadcrumbJsonLd, faqJsonLd, seo } from "@/lib/seo";
import type { AffiliateProduct, ProjectStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

type Search = { q?: string };

export const Route = createFileRoute("/address")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s.q === "string" && s.q.trim() ? s.q : undefined,
  }),
  loaderDeps: ({ search }) => ({ q: search.q ?? "" }),
  loader: ({ deps }) => decodeAddress({ data: deps.q }),
  head: () =>
    seo({
      title: "Check a Palatka or East Palatka address",
      description:
        "Enter a Putnam County, FL address to see if it is inside city limits, who to call about water and power, its flood zone, school zones and new homes nearby.",
      path: "/address",
    }),
  component: AddressPage,
});

function AddressPage() {
  const search = Route.useSearch();
  const q = search.q ?? "";
  const { result, products } = Route.useLoaderData();
  const navigate = useNavigate({ from: "/address" });
  const [value, setValue] = useState(q);

  function submit(next: string) {
    const trimmed = next.trim();
    void navigate({ search: { q: trimmed } });
  }

  const kit = result && !result.error ? kitFor(result, products) : [];

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Address", path: "/address" },
          ]),
          faqJsonLd(ADDRESS_FAQS),
        ]}
      />
      <PageHead>
        <Kicker>Street file</Kicker>
        <h1>Check a Palatka address</h1>
        <p className="lede">
          See whether it is inside city limits, who to call about water and power, its flood zone,
          and new homes nearby.
        </p>

        <form
          className="mt-7 flex max-w-2xl flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            submit(value);
          }}
        >
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            name="q"
            placeholder="2706 Cecille Ave, Palatka, FL"
            aria-label="Street address"
            className="h-12 shrink-0 text-base sm:flex-1"
            autoComplete="street-address"
          />
          <Button type="submit" className="h-12 shrink-0">
            <Search className="size-4" />
            Check address
          </Button>
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          {ADDRESS_EXAMPLES.map((ex) => (
            <button
              key={ex.query}
              type="button"
              onClick={() => {
                setValue(ex.query);
                submit(ex.query);
              }}
              className="chip"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </PageHead>
      <PageBody>
        {result?.error ? (
          <p className="border border-border bg-card px-4 py-4 text-base leading-relaxed rounded-lg">
            {result.error}
          </p>
        ) : null}

        {result && !result.error ? <Decoded result={result} kit={kit} /> : null}

        {!result && (
          <p className="text-lg text-muted">
            Works for any address in Putnam County, Florida, including Crescent City and
            Interlachen.
          </p>
        )}
      </PageBody>
    </main>
  );
}

function kitFor(result: DecodeResult, products: AffiliateProduct[]): AffiliateProduct[] {
  const want =
    result.jurisdiction === "palatka-city" ||
    result.jurisdiction === "town" ||
    result.jurisdiction === "unclear"
      ? new Set([
          "Mattress protector (waterproof)",
          "Dehumidifier",
          "Window solar film",
          "Basic home tool kit",
        ])
      : new Set([
          "Garden hose and nozzle",
          "Dehumidifier",
          "Mosquito treatment for yards",
          "Hurricane supply kit",
        ]);
  return products.filter((p) => want.has(p.title)).sort((a, b) => a.sortOrder - b.sortOrder);
}

const FACT_ICONS = [Droplets, Zap, Waves, GraduationCap];

function Decoded({ result, kit }: { result: DecodeResult; kit: AffiliateProduct[] }) {
  const facts: DecodeFact[] = [result.water, result.electric, result.flood, result.school];
  const factTitle = ["Water", "Electric", "Flood", "Schools"];

  return (
    <section className="space-y-8">
      <article className="border border-border bg-card p-5 md:p-7 rounded-lg">
        <p className="text-xs font-semibold text-muted">{result.jurisdictionLabel}</p>
        <h2 className="mt-2 font-display text-2xl font-semibold leading-tight">{result.matched}</h2>
        {result.caution ? null : (
          <p className="mt-2 text-sm tabular-nums text-subtle">
            {result.lat.toFixed(5)}°N {Math.abs(result.lng).toFixed(5)}°W
          </p>
        )}
        <p className="mt-4 text-base leading-relaxed text-muted">
          {result.caution ??
            (result.jurisdiction === "palatka-city" || result.jurisdiction === "town"
              ? "Census Bureau maps put this address inside the limits."
              : "This address is outside any city or town limits, even if the mailing address names one.")}
        </p>
      </article>

      <ul className="grid gap-4 sm:grid-cols-2">
        {facts.map((f, i) => {
          const Icon = FACT_ICONS[i];
          return (
            <li key={factTitle[i]} className="panel p-5">
              <p className="fact-kind">
                <Icon aria-hidden />
                {factTitle[i]}
              </p>
              <p className="mt-2 text-lg font-semibold leading-snug">{f.label}</p>
              <p className="mt-1 text-base leading-relaxed text-muted">{f.detail}</p>
              {f.href ? (
                <a
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-base font-medium text-primary underline-offset-4 hover:underline"
                >
                  {f.hrefLabel || "Open source"}
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowRight className="size-3.5" aria-hidden />
                </a>
              ) : null}
            </li>
          );
        })}
      </ul>

      {result.caution ? null : (
        <MapEmbed lat={result.lat} lng={result.lng} label={result.matched} />
      )}

      {result.nearby.length ? (
        <div>
          <h2 className="font-display text-2xl font-semibold">New homes and plans nearby</h2>
          <ul className="mt-4 grid gap-3">
            {result.nearby.map((n) => (
              <li key={n.slug}>
                <Link
                  to="/developments/$slug"
                  params={{ slug: n.slug }}
                  className={cn(
                    "file-link",
                    n.slug === "collection-at-palatka" && "file-link-featured",
                  )}
                >
                  <span>
                    <span className="block font-display text-xl font-semibold">{n.name}</span>
                    <span className="mt-1 block text-base text-muted">
                      {n.miles < 0.5 ? "Less than half a mile" : `${n.miles.toFixed(1)} mi`} ·{" "}
                      {n.locationLabel}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <StatusBadge status={n.status as ProjectStatus} />
                    <ArrowRight className="size-4 text-primary" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {kit.length ? (
        <ProductBlock
          products={kit}
          heading={
            result.jurisdiction === "palatka-city"
              ? "If you’re moving into town"
              : result.jurisdiction === "town" || result.jurisdiction === "unclear"
                ? "For your first week in the house"
                : "If you’re moving onto a well lot"
          }
        />
      ) : null}

      <p className="text-sm leading-relaxed text-subtle">
        Sources: {result.sources.join("; ") || "Census geocoder"}. This is a starting point, not an
        official flood or school-zone decision.
      </p>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/decide">
            Buy now or wait
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/well">If you’re on a well</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/house">House lists</Link>
        </Button>
      </div>
    </section>
  );
}
