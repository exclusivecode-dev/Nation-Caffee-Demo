"use client";

import { useMemo, useState } from "react";
import { Clock, CupSoda, Droplets, Gauge, Scale, Thermometer } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/motion";
import { brewMethods, fmtGrams, type BrewMethodId } from "@/content/brew";
import { useLang } from "@/lib/lang-context";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Brew math — a real ratio calculator with generic industry starting
 * points (1:16 pour over, 1:15 press, 1:2 espresso, 1:10 moka, 1:8
 * cold brew). The arithmetic is honest and instant; the copy says
 * plainly these are starting points, not house recipes. Bilingual.
 */
export function BrewCalculator() {
  const { t } = useLang();
  const [methodId, setMethodId] = useState<BrewMethodId>("pour-over");

  const method = useMemo(
    () => brewMethods.find((m) => m.id === methodId) ?? brewMethods[0],
    [methodId]
  );
  const [value, setValue] = useState<number>(method.defaultValue);

  const copy = t.learn.brew;
  const methodCopy = copy.methods[methodId];

  const switchMethod = (id: BrewMethodId) => {
    setMethodId(id);
    const next = brewMethods.find((m) => m.id === id);
    if (next) setValue(next.defaultValue);
    trackEvent("brew_calc_method", { method: id });
  };

  // The real math — one multiplication, either direction.
  const isDose = method.mode === "dose";
  const doseG = isDose ? value : value / method.ratio;
  const waterG = isDose ? value * method.ratio : value;
  const cups = waterG / 250;

  return (
    <div className="mt-16">
      <SectionHeading
        kicker={copy.kicker}
        title={<span>{copy.title}</span>}
        lede={copy.intro}
        tone="dark"
      />

      <Reveal className="mt-10 rounded-lg border border-cream/12 bg-espresso-soft/60 p-5 sm:p-8">
        {/* method picker */}
        <div role="radiogroup" aria-label={copy.methodLabel}>
          <p className="kicker text-cream/60">{copy.methodLabel}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {brewMethods.map((m) => {
              const active = m.id === methodId;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => switchMethod(m.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[0.8125rem] font-medium tracking-wide transition-all duration-300 active:scale-[0.97]",
                    active
                      ? "border-caramel bg-caramel text-espresso"
                      : "border-cream/20 text-cream/70 hover:border-caramel/50 hover:text-cream"
                  )}
                >
                  {copy.methods[m.id].label}
                  <span
                    className={cn(
                      "ml-2 font-mono text-[0.625rem]",
                      active ? "text-espresso/70" : "text-cream/40"
                    )}
                  >
                    1:{m.ratio}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* slider half */}
          <div>
            <label
              htmlFor="brew-slider"
              className="flex items-baseline justify-between gap-3 text-sm font-medium text-cream"
            >
              <span>{isDose ? copy.sliderDose : copy.sliderWater}</span>
              <span className="font-mono text-[0.8125rem] text-caramel">
                {fmtGrams(value)} g
              </span>
            </label>
            <input
              id="brew-slider"
              type="range"
              min={method.min}
              max={method.max}
              step={method.step}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-cream/15 accent-caramel"
              aria-valuetext={`${fmtGrams(value)} grams`}
            />
            <div className="mt-1.5 flex justify-between font-mono text-[0.625rem] text-cream/40">
              <span>{method.min} g</span>
              <span>{method.max} g</span>
            </div>

            {/* the two big numbers */}
            <div className="mt-7 grid grid-cols-2 gap-4">
              <div className="rounded-md border border-cream/12 bg-espresso/50 p-4">
                <p className="kicker text-cream/55">{copy.coffeeOut}</p>
                <p className="mt-1.5 font-mono text-3xl text-cream tabular-nums">
                  {fmtGrams(doseG)}
                  <span className="ml-1 text-base text-cream/50">g</span>
                </p>
              </div>
              <div className="rounded-md border border-caramel/25 bg-caramel/10 p-4">
                <p className="kicker text-caramel">{isDose ? copy.yieldOut : copy.waterOut}</p>
                <p className="mt-1.5 font-mono text-3xl text-caramel tabular-nums">
                  {fmtGrams(waterG)}
                  <span className="ml-1 text-base text-caramel/70">g</span>
                </p>
              </div>
            </div>

            <p className="mt-3 inline-flex items-center gap-2 text-xs text-cream/60">
              <CupSoda className="h-3.5 w-3.5 text-caramel" aria-hidden />
              {isDose ? copy.doubleShot : copy.cupsOut(Math.round(cups * 10) / 10)}
            </p>
          </div>

          {/* recipe card half */}
          <div className="flex flex-col rounded-md border border-cream/12 bg-espresso/40 p-5">
            <p className="font-display text-xl text-cream">{methodCopy.label}</p>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-2 text-cream/55">
                  <Scale className="h-3.5 w-3.5 text-caramel/80" aria-hidden />
                  {copy.grindOut}
                </dt>
                <dd className="text-cream/90">{methodCopy.grind}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-2 text-cream/55">
                  <Clock className="h-3.5 w-3.5 text-caramel/80" aria-hidden />
                  {copy.timeOut}
                </dt>
                <dd className="text-cream/90">{methodCopy.time}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-2 text-cream/55">
                  <Thermometer className="h-3.5 w-3.5 text-caramel/80" aria-hidden />
                  {copy.tempOut}
                </dt>
                <dd className="text-cream/90">{methodCopy.temp}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-2 text-cream/55">
                  <Gauge className="h-3.5 w-3.5 text-caramel/80" aria-hidden />
                  Ratio
                </dt>
                <dd className="font-mono text-cream/90">1 : {method.ratio}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-2 text-cream/55">
                  <Droplets className="h-3.5 w-3.5 text-caramel/80" aria-hidden />
                  {isDose ? copy.yieldOut : copy.waterOut}
                </dt>
                <dd className="font-mono text-cream/90">{fmtGrams(waterG)} g</dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-cream/10 pt-4 text-xs leading-relaxed text-cream/60">
              {methodCopy.note}
            </p>
          </div>
        </div>

        <p className="mt-6 rounded-md border border-dashed border-cream/15 px-4 py-3 text-xs leading-relaxed text-cream/55">
          {copy.disclaimer}
        </p>
      </Reveal>
    </div>
  );
}
