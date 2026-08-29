"use client";

import { Bean } from "lucide-react";

/**
 * Tactile marquee band — the rhythm strip between the hero and the menu.
 * Pure decoration, duplicated once for a seamless loop; pauses politely
 * under prefers-reduced-motion (global CSS guard).
 */
const PHRASES = [
  "Roasted in-house",
  "Dialed in every morning",
  "Ground to order",
  "Masterclasses weekly",
  "Slow bar, fast smiles",
  "Books · plants · coffee",
] as const;

export function MarqueeBand() {
  const row = (ariaHidden: boolean) => (
    <div
      className="flex shrink-0 items-center gap-8 pr-8"
      aria-hidden={ariaHidden || undefined}
    >
      {PHRASES.map((p) => (
        <span
          key={p}
          className="flex items-center gap-8 whitespace-nowrap font-mono text-[0.6875rem] uppercase tracking-[0.3em] text-cream/60"
        >
          {p}
          <Bean className="h-3.5 w-3.5 text-caramel/70" aria-hidden />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="grain relative overflow-hidden border-y border-cream/10 bg-espresso-soft py-4"
      role="presentation"
    >
      <div className="marquee-mask flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
