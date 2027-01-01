import {
  CircleDollarSign,
  Coffee,
  HeartPulse,
  GraduationCap,
  Home,
  HousePlus,
  ShoppingBag,
  Trees,
  Truck,
  ReceiptText,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const GLYPHS = {
  "moving-checklist": Truck,
  utilities: Zap,
  "home-setup": Home,
  schools: GraduationCap,
  healthcare: HeartPulse,
  shopping: ShoppingBag,
  outdoors: Trees,
  "cost-of-living": CircleDollarSign,
  "homestead-exemption": ReceiptText,
  "impact-fees": HousePlus,
  "local-tips": Coffee,
} as const;

export function GuideGlyph({ slug, className }: { slug: string; className?: string }) {
  const Icon = GLYPHS[slug as keyof typeof GLYPHS] ?? Home;
  return (
    <span className={cn("inline-flex text-primary", className ?? "size-5")} aria-hidden>
      <Icon className="size-full" strokeWidth={1.7} />
    </span>
  );
}
