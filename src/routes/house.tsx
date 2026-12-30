import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { Kicker } from "@/components/brand/kicker";
import { PageHead } from "@/components/layout/page";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { ProductBlock } from "@/components/guide/product-block";
import { fetchStorm } from "@/lib/data/api";
import { HOUSE_CARDS } from "@/lib/kits";
import { breadcrumbJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/house")({
  loader: () => fetchStorm(),
  head: () =>
    seo({
      title: "Shop moving & home essentials for Palatka",
      description:
        "Browse moving supplies, home setup, tools and outdoor essentials. Compare options on Amazon, or use a short guide to narrow your list. Affiliate links.",
      path: "/house",
    }),
  component: HousePage,
});
const CATEGORY_LABELS: Record<string, string> = {
  moving: "Moving supplies",
  "home-setup": "Home setup",
  tools: "Tools & repairs",
  outdoor: "Outdoor living",
  storm: "Storm supplies",
  safety: "Safety",
};
function HousePage() {
  const { products } = Route.useLoaderData();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], [products]);
  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === "all" || p.category === category) &&
          `${p.title} ${p.blurb} ${CATEGORY_LABELS[p.category] ?? p.category}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      ),
    [products, category, query],
  );
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop essentials", path: "/house" },
        ])}
      />
      <PageHead>
        <Kicker>The everyday essentials</Kicker>
        <h1>Make yourself at home.</h1>
        <p className="lede">
          Moving boxes. First-night basics. The tools you’ll reach for again. Find what you need for
          your next chapter in Palatka.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <a href="#shop-products">Browse essentials</a>
          </Button>
          <Button asChild variant="outline">
            <a href="#shopping-guides">Help me choose</a>
          </Button>
        </div>
        <p className="shop-how">
          Browse here <ArrowRight aria-label="then" /> Compare options on Amazon{" "}
          <ArrowRight aria-label="then" /> Buy there
        </p>
      </PageHead>
      <section className="wrap section" id="shop-products" aria-labelledby="shop-title">
        <div className="section-head">
          <div>
            <Kicker>Your list starts here</Kicker>
            <h2 id="shop-title">What do you need?</h2>
          </div>
          <label className="search-box">
            <Search aria-hidden />
            <input
              type="search"
              aria-label="Search essentials"
              placeholder="Try boxes, lights, or tools"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <div className="chips" role="group" aria-label="Filter essentials by category">
          {["all", ...categories].map((key) => (
            <button
              key={key}
              type="button"
              className="chip"
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
            >
              {key === "all"
                ? "All essentials"
                : (CATEGORY_LABELS[key] ?? key.replaceAll("-", " "))}
            </button>
          ))}
        </div>
        <p role="status" className="mt-5 mb-6 text-muted">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
          {category !== "all" || query.trim() ? " match your selection" : " to explore"}
        </p>
        {filtered.length ? (
          <ProductBlock
            products={filtered}
            heading={
              category === "all"
                ? "Essentials for your next chapter"
                : (CATEGORY_LABELS[category] ?? category)
            }
            grid
          />
        ) : (
          <div className="empty">
            <h3>No matching essentials.</h3>
            <p>Try a different search, or browse the full list.</p>
            <Button
              type="button"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
            >
              Show all essentials
            </Button>
          </div>
        )}
      </section>
      <section className="projects section" id="shopping-guides" aria-labelledby="guides-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Kicker>A little help choosing</Kicker>
              <h2 id="guides-title">Shop for the moment you’re in.</h2>
            </div>
            <p>
              Prefer a shorter list? Pick a guide. Each one includes essentials you can shop right
              away, plus optional questions to tailor the list.
            </p>
          </div>
          <ul className="shop-guides">
            {HOUSE_CARDS.map((c) => (
              <li key={c.to}>
                <Link to={c.to}>
                  <p className="kicker">{c.kicker}</p>
                  <h3>{c.title}</h3>
                  <p>{c.blurb}</p>
                  <span className="more-link">
                    Explore this list
                    <ArrowRight aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
