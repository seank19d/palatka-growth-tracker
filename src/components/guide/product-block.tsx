import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Bandage,
  BatteryCharging,
  BedDouble,
  Bug,
  Cable,
  Droplets,
  Fan,
  Flame,
  FlaskConical,
  Grid2x2,
  Lamp,
  Package,
  Radio,
  Refrigerator,
  Shield,
  ShoppingBag,
  SunMedium,
  Wifi,
  Wrench,
} from "lucide-react";
import { AMAZON_NOREWRITE_CLASS } from "@/lib/amazon";
import { SHORT_AFFILIATE_DISCLOSURE } from "@/lib/constants";
import type { AffiliateProduct } from "@/lib/types";
import { cn } from "@/lib/utils";

const THUMBS: Record<string, LucideIcon> = {
  "Heavy-duty moving boxes": Package,
  "Packing tape (multi-pack)": Package,
  "Moving blankets": Package,
  "Stretch wrap": Package,
  "First-aid kit": Bandage,
  "Basic home tool kit": Wrench,
  "Mattress protector (waterproof)": BedDouble,
  Dehumidifier: Droplets,
  "Box fan / air circulator": Fan,
  "Outdoor all-weather rug": Grid2x2,
  "Gas or charcoal grill": Flame,
  "Garden hose and nozzle": Droplets,
  "Hurricane supply kit": Radio,
  "LED flashlights and lanterns": Lamp,
  "Mosquito treatment for yards": Bug,
  "Window solar film": SunMedium,
  "Portable power station": BatteryCharging,
  "Drinking water containers": Droplets,
  "Carbon monoxide detector": Shield,
  "Heavy-duty extension cord": Cable,
  "Well water test kit": FlaskConical,
  "AA batteries (bulk)": BatteryCharging,
  Cooler: Refrigerator,
  "Heavy-duty tarp": Package,
  "Closet moisture absorbers": Droplets,
  "Indoor humidity meter": Droplets,
  "Whole-house sediment filter": FlaskConical,
  "Under-sink water filter": Droplets,
  "Mesh Wi-Fi system": Wifi,
  "UPS battery backup for modem": BatteryCharging,
  "Cat 6 ethernet cable": Cable,
  "LED desk lamp": Lamp,
  "Patio mosquito repeller": Bug,
  "Caulk and caulk gun": Wrench,
  "Outlet tester": Wrench,
  "Painter's tape": Package,
  "Step stool": Package,
};

export function logClick(id: number) {
  try {
    const body = new Blob([JSON.stringify({ id })], { type: "application/json" });
    if (navigator.sendBeacon?.("/api/affiliate/click", body)) return;
    void fetch("/api/affiliate/click", { method: "POST", body, keepalive: true }).catch(() => {});
  } catch {
    /* click still goes to Amazon */
  }
}

function ProductThumb({ title }: { title: string }) {
  const Icon = THUMBS[title] ?? ShoppingBag;
  return (
    <span className="product-thumb" aria-hidden>
      <Icon className="size-7" strokeWidth={1.5} />
    </span>
  );
}

export function ProductBlock({
  products,
  heading = "Shop essentials for this guide",
  note,
  grid = false,
}: {
  products: AffiliateProduct[];
  heading?: string;
  note?: string;
  grid?: boolean;
}) {
  if (!products.length) return null;
  return (
    <aside aria-label={heading} className={cn(AMAZON_NOREWRITE_CLASS, "commerce")}>
      <h2 className="commerce-heading">
        <ShoppingBag size={22} aria-hidden />
        {heading}
      </h2>
      {note && <p className="commerce-note">{note}</p>}
      <p className="commerce-disclosure">{SHORT_AFFILIATE_DISCLOSURE}</p>
      <ul className={cn("commerce-list", grid && "commerce-grid")}>
        {products.map((p) => {
          // priceLabel is only set when queries.server gated a fresh Creators
          // API sync. Default: no dollar amount — check-price CTA only.
          const livePrice = p.priceLabel?.trim() || null;
          const action = livePrice ? `${livePrice} on Amazon` : "Check price on Amazon";
          return (
            <li key={p.id}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                onClick={() => logClick(p.id)}
                className={cn(AMAZON_NOREWRITE_CLASS, "product")}
              >
                <ProductThumb title={p.title} />
                <span className="product-copy">
                  <span className="product-title">{p.title}</span>
                  <span className="product-benefit">{p.blurb}</span>
                  <span className="product-action">
                    {action} <ArrowUpRight aria-hidden />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                  <span className="product-detail">
                    {livePrice
                      ? "Live price from Amazon · availability may change"
                      : "Prices and availability change on Amazon"}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="commerce-note">
        Links open Amazon in a new tab. Choose an option and complete your purchase there. Items are
        sold separately; prices and availability may change.
      </p>
    </aside>
  );
}
