import type { ProjectStatus } from "./types";

/** Eight stages share five colours. The stage name is always written out beside the colour. */
export type Tone = "planning" | "permits" | "building" | "selling" | "built";

export const STAGE_TONE: Record<ProjectStatus, Tone> = {
  concept: "planning",
  rezoning: "planning",
  engineering: "permits",
  permitting: "permits",
  plat_recorded: "permits",
  under_construction: "building",
  selling: "selling",
  built_out: "built",
};

export const TONES: ReadonlyArray<{ tone: Tone; label: string }> = [
  { tone: "planning", label: "Concept or rezoning" },
  { tone: "permits", label: "Engineering, permits or plat" },
  { tone: "building", label: "Under construction" },
  { tone: "selling", label: "Selling" },
  { tone: "built", label: "Built-out" },
];

export function toneClass(status: ProjectStatus): string {
  return `tone-${STAGE_TONE[status]}`;
}
