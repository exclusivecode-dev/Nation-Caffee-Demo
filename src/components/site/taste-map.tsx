"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { drinks } from "@/content/drinks";
import { ruDrinks } from "@/content/i18n-ru-content";
import { localize } from "@/content/i18n";
import { useLang } from "@/lib/lang-context";
import { trackEvent } from "@/lib/analytics";

/**
 * The taste map — an honest scatter of the real quiz dataset.
 * ─────────────────────────────────────────────────────────────
 * Every drink from src/content/drinks.ts is plotted by its actual
 * flavor vector (the same numbers /api/recommend scores against):
 *   x: bright & fruity (left) ←→ rich & chocolatey (right)
 *   y: classic (bottom) ←→ experimental (top)
 *   bubble size: intensity (1–5) · color: serving temperature
 * Clicking a bubble scrolls the board to that drink and flashes its
 * row. No invented data — the map IS the dataset.
 */

const W = 100;
const H = 62;
const PAD = 7;

type Plotted = {
  id: string;
  name: string;
  tagline: string;
  x: number;
  y: number;
  r: number;
  temp: "hot" | "cold" | "either";
  intensity: number;
  /** Label offset from the bubble center, so fixed labels never collide. */
  dx: number;
  dy: number;
  anchor: "start" | "middle" | "end";
  /** Optional thin leader line for the drinks whose dataset cluster is dense. */
  leader?: [number, number, number, number];
};

function plot(): Plotted[] {
  return drinks.map((d) => {
    const bright = (d.flavors.fruity + d.flavors.floral) / 2;
    const x = PAD + ((d.flavors.chocolate - bright + 1) / 2) * (W - PAD * 2);
    const y = H - PAD - d.flavors.experimental * (H - PAD * 2);
    const r = 2.2 + d.intensity * 0.45;

    // label offsets — tuned once against the static dataset; the four
    // milky espresso drinks cluster tightly (that is what the data says),
    // so their labels sit outboard with thin leader lines
    const nudges: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end"; leader?: [number, number, number, number] }> = {
      espresso: { dx: 0, dy: -r - 2.2, anchor: "middle" },
      americano: { dx: -8.1, dy: 5.3, anchor: "end", leader: [x - 2.98, y + 1.95, x - 6.5, y + 4.6] },
      cappuccino: { dx: 7.6, dy: 3.8, anchor: "start", leader: [x + 2.97, y + 1.69, x + 5.9, y + 3.3] },
      "flat-white": { dx: 4.4, dy: -7.6, anchor: "start", leader: [x + 1.68, y - 3.07, x + 3.8, y - 6] },
      latte: { dx: 0, dy: r + 3.9, anchor: "middle" },
      "batch-brew": { dx: -r - 1.6, dy: 1.2, anchor: "end" },
      "pour-over": { dx: 0, dy: r + 3.6, anchor: "middle" },
      "coffee-tonic": { dx: r + 1.6, dy: 1.2, anchor: "start" },
      bumble: { dx: 0, dy: -r - 2.2, anchor: "middle" },
      cacao: { dx: r + 1.5, dy: 1.2, anchor: "start" },
    };
    const nudge = nudges[d.id] ?? { dx: 0, dy: -r - 2, anchor: "middle" as const };

    return {
      id: d.id,
      name: d.name,
      tagline: d.tagline,
      x,
      y,
      r,
      temp: d.temperature,
      intensity: d.intensity,
      dx: nudge.dx,
      dy: nudge.dy,
      anchor: nudge.anchor,
      leader: nudge.leader,
    };
  });
}

const tempColor: Record<Plotted["temp"], string> = {
  cold: "var(--sage)",
  either: "var(--terracotta)",
  hot: "var(--caramel)",
};

/** The dataset is static, so the plot positions compute exactly once. */
const points = plot();

export function TasteMap({ onPick }: { onPick: (drinkId: string) => void }) {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);

  /** Localized names/taglines — positions themselves are language-neutral. */
  const localized = localize(lang, drinks, ruDrinks);
  const activePoint = points
    .map((p, i) => ({ ...p, name: localized[i].name, tagline: localized[i].tagline }))
    .find((p) => p.id === active);

  return (
    <div className="mt-12 overflow-hidden rounded-lg border border-sand bg-card">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-sand/80 px-5 pt-5 sm:px-7">
        <div>
          <p className="kicker text-terracotta">{t.coffee.tasteMap.kicker}</p>
          <h3 className="display-3 mt-2 text-espresso">{t.coffee.tasteMap.title}</h3>
        </div>
        {/* serving-temperature legend */}
        <ul className="flex gap-x-4 pb-1" aria-hidden>
          {(["hot", "either", "cold"] as const).map((k) => (
            <li key={k} className="flex items-center gap-1.5 text-[0.6875rem] text-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: tempColor[k] }} />
              {k === "hot"
                ? t.coffee.tasteMap.legendHot
                : k === "cold"
                  ? t.coffee.tasteMap.legendCold
                  : t.coffee.tasteMap.legendEither}
            </li>
          ))}
        </ul>
      </div>

      <div className="px-3 pb-2 pt-4 sm:px-6">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={t.coffee.tasteMap.title}
        >
          {/* quiet quadrant guides */}
          <line x1={W / 2} y1={PAD - 2} x2={W / 2} y2={H - PAD + 2} stroke="var(--sand-deep)" strokeWidth="0.22" strokeDasharray="1.2 1.8" opacity="0.55" />
          <line x1={PAD - 2} y1={H / 2} x2={W - PAD + 2} y2={H / 2} stroke="var(--sand-deep)" strokeWidth="0.22" strokeDasharray="1.2 1.8" opacity="0.55" />

          {/* corner axis labels */}
          <text x={PAD - 4.6} y={PAD - 1.8} fontSize="2.4" letterSpacing="0.12" style={{ fill: "var(--muted-foreground)", textTransform: "uppercase" }}>
            {t.coffee.tasteMap.axisTop}
          </text>
          <text x={PAD - 4.6} y={H - PAD + 5.2} fontSize="2.4" letterSpacing="0.12" style={{ fill: "var(--muted-foreground)" }}>
            {t.coffee.tasteMap.axisLeft} · {t.coffee.tasteMap.axisBottom}
          </text>
          <text x={W - PAD + 4.6} y={H - PAD + 5.2} textAnchor="end" fontSize="2.4" letterSpacing="0.12" style={{ fill: "var(--muted-foreground)" }}>
            {t.coffee.tasteMap.axisRight}
          </text>

          {points.map((p) => {
            const isActive = active === p.id;
            return (
              <g
                key={p.id}
                role="button"
                tabIndex={0}
                aria-label={t.coffee.tasteMap.findOnBoard(localized[points.indexOf(p)].name)}
                className="cursor-pointer outline-none"
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)}
                onBlur={() => setActive(null)}
                onClick={() => {
                  onPick(p.id);
                  trackEvent("taste_map_pick", { drink: p.id });
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onPick(p.id);
                    trackEvent("taste_map_pick", { drink: p.id });
                  }
                }}
              >
                {p.leader && (
                  <line
                    x1={p.leader[0]}
                    y1={p.leader[1]}
                    x2={p.leader[2]}
                    y2={p.leader[3]}
                    stroke="var(--sand-deep)"
                    strokeWidth="0.25"
                  />
                )}
                <circle
                  className="tm-ring"
                  cx={p.x}
                  cy={p.y}
                  r={p.r + 1.6}
                  fill="none"
                  stroke={tempColor[p.temp]}
                  strokeWidth="0.35"
                  opacity={isActive ? 0.8 : 0}
                />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={p.r}
                  fill={tempColor[p.temp]}
                  opacity={isActive ? 1 : 0.82}
                  style={reduce ? undefined : { transition: "opacity .25s ease" }}
                />
                <text
                  x={p.x + p.dx}
                  y={p.y + p.dy}
                  textAnchor={p.anchor}
                  fontSize="2.55"
                  className="font-mono"
                  style={{ fill: isActive ? "var(--terracotta)" : "var(--espresso)", opacity: isActive ? 1 : 0.72 }}
                >
                  {localized[points.indexOf(p)].name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* caption line — explains the chart / describes the hovered drink */}
      <div className="min-h-12 border-t border-sand/80 bg-parchment/50 px-5 py-3 sm:px-7">
        {activePoint ? (
          <motion.p
            key={activePoint.id}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="text-sm text-espresso"
          >
            <span className="font-semibold">{activePoint.name}</span>
            <span className="text-muted-foreground"> — {activePoint.tagline}</span>
          </motion.p>
        ) : (
          <p className="text-xs leading-relaxed text-muted-foreground">{t.coffee.tasteMap.hint}</p>
        )}
      </div>
    </div>
  );
}
