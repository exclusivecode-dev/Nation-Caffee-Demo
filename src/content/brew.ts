/**
 * Brew math — generic, industry-standard starting ratios.
 * ─────────────────────────────────────────────────────────────
 * These are universal specialty-coffee starting points (SCA-style),
 * NOT Coffee Nation recipes — so the calculator stays honesty-safe
 * even though the business's exact recipes are unknown. Labels,
 * grind/time/temp copy live in the i18n dictionary; only the
 * language-neutral numbers live here.
 *
 * mode "water": the slider sets brew water (g ≈ ml); coffee = water / ratio.
 * mode "dose" (espresso): the slider sets the dry dose (g); yield = dose × ratio.
 */

export type BrewMethodId =
  | "pour-over"
  | "french-press"
  | "espresso"
  | "moka"
  | "cold-brew";

export type BrewMethod = {
  id: BrewMethodId;
  /** Water:dose ratio (or yield:dose for espresso's 1:2). */
  ratio: number;
  mode: "water" | "dose";
  min: number;
  max: number;
  step: number;
  defaultValue: number;
};

export const brewMethods: BrewMethod[] = [
  { id: "pour-over", ratio: 16, mode: "water", min: 150, max: 600, step: 10, defaultValue: 250 },
  { id: "french-press", ratio: 15, mode: "water", min: 250, max: 1000, step: 10, defaultValue: 500 },
  { id: "espresso", ratio: 2, mode: "dose", min: 14, max: 22, step: 0.5, defaultValue: 18 },
  { id: "moka", ratio: 10, mode: "water", min: 60, max: 360, step: 10, defaultValue: 240 },
  { id: "cold-brew", ratio: 8, mode: "water", min: 250, max: 1000, step: 10, defaultValue: 500 },
];

/** Format grams: drop a trailing ".0", keep one decimal otherwise. */
export function fmtGrams(n: number): string {
  const rounded = Math.round(n * 2) / 2;
  return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(1);
}
