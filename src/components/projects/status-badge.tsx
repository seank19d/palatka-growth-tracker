import {
  BadgeCheck,
  CircleDashed,
  DraftingCompass,
  Eye,
  FileCheck,
  Hammer,
  Home,
  Landmark,
  Map,
  Newspaper,
} from "lucide-react";
import { STATUS_META } from "@/lib/constants";
import type { Confidence, ProjectStatus } from "@/lib/types";
import { toneClass } from "@/lib/stage-tone";

const STATUS_ICON = {
  concept: CircleDashed,
  rezoning: Landmark,
  engineering: DraftingCompass,
  permitting: FileCheck,
  plat_recorded: Map,
  under_construction: Hammer,
  selling: Home,
  built_out: BadgeCheck,
} as const;

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const Icon = STATUS_ICON[status];
  return (
    <span className={`status-badge ${toneClass(status)}`}>
      <Icon strokeWidth={2.25} aria-hidden />
      {STATUS_META[status].label}
    </span>
  );
}

export function ConfidenceBadge({ confidence }: { confidence: Confidence }) {
  const Icon =
    confidence === "confirmed" ? BadgeCheck : confidence === "reported" ? Newspaper : Eye;
  return (
    <span className="confidence-badge" data-confidence={confidence}>
      <Icon strokeWidth={2.25} aria-hidden />
      {confidence === "confirmed"
        ? "Public record"
        : confidence === "reported"
          ? "Reported"
          : "Watch"}
    </span>
  );
}
