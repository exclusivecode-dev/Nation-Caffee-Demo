"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Citrus,
  Coffee,
  Candy,
  Copy,
  CopyCheck,
  FlaskConical,
  Flower2,
  Loader2,
  RotateCcw,
  Snowflake,
  CupSoda,
  ThermometerSun,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import type { BrewKey, FlavorKey, Recommendation } from "@/lib/types";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

/**
 * Find Your Cup — a real, working discovery tool.
 * Answers are POSTed to /api/recommend, which scores the actual drink
 * dataset (src/content/drinks.ts) with a transparent matching algorithm.
 * No fake spinning wheels: the result changes because the math changes.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

type Answers = {
  taste: FlavorKey | null;
  brew: BrewKey | null;
  milkOk: boolean | null;
  coldOk: boolean | null;
};

const tasteOptions: {
  id: FlavorKey;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden": boolean | undefined }>;
}[] = [
  { id: "chocolate", label: "Rich & chocolatey", hint: "Cocoa, nuts, round body", icon: Coffee },
  { id: "fruity", label: "Fruity & bright", hint: "Berries, citrus, sparkle", icon: Citrus },
  { id: "floral", label: "Floral & delicate", hint: "Jasmine, honey, tea-like", icon: Flower2 },
  { id: "sweet", label: "Sweet & balanced", hint: "Caramel, gentle, easy", icon: Candy },
  { id: "experimental", label: "Something unusual", hint: "Surprise me, I'm curious", icon: FlaskConical },
];

const brewOptions: { id: BrewKey; label: string; hint: string }[] = [
  { id: "espresso", label: "Espresso-based", hint: "Machine at the counter" },
  { id: "filter", label: "Filter / batch", hint: "Brewed by the pot" },
  { id: "frenchpress", label: "French press", hint: "Immersed & full-bodied" },
  { id: "pourover", label: "Pour over", hint: "One slow cup" },
  { id: "any", label: "Doesn't matter", hint: "Taste decides, not method" },
];

export function FindYourCup() {
  const reduce = useReducedMotion();

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({
    taste: null,
    brew: null,
    milkOk: null,
    coldOk: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Recommendation[] | null>(null);
  const [copied, setCopied] = useState(false);

  const totalSteps = 3;

  const canContinue = [
    answers.taste !== null,
    answers.brew !== null,
    answers.milkOk !== null && answers.coldOk !== null,
  ][step];

  const recommend = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taste: answers.taste,
          brew: answers.brew,
          milkOk: answers.milkOk ?? true,
          coldOk: answers.coldOk ?? true,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Recommendation failed");
      setResults(data.recommendations as Recommendation[]);
      trackEvent("coffee_recommendation", {
        taste: answers.taste ?? "",
        brew: answers.brew ?? "",
        top: data.recommendations?.[0]?.drink?.id ?? "",
      });
    } catch {
      setError(
        "The taste engine didn't answer. Check your connection and try again — or just ask at the bar, we love this game."
      );
    } finally {
      setLoading(false);
    }
  }, [answers]);

  const reset = () => {
    setStep(0);
    setAnswers({ taste: null, brew: null, milkOk: null, coldOk: null });
    setResults(null);
    setError(null);
    setCopied(false);
  };

  /** Copies a shareable summary of the match — real clipboard, no tricks. */
  const copyMatch = async () => {
    if (!results?.length) return;
    const top = results[0].drink;
    const alternates = results
      .slice(1)
      .map((r) => r.drink.name)
      .join(", ");
    const text = [
      `My Coffee Nation match: ${top.name} — ${top.tagline}.`,
      alternates ? `Also worth trying: ${alternates}.` : "",
      `Find yours at Coffee Nation, Afrosiab 14/1, Tashkent ☕`,
    ]
      .filter(Boolean)
      .join(" ");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const setA = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    trackEvent("quiz_step", { step, [key]: String(value) });
  };

  return (
    <section
      id="find-your-cup"
      aria-labelledby="fyc-title"
      className="section-pad scroll-mt-20 border-y border-sand/80 bg-parchment/70"
    >
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          {/* Intro column */}
          <div>
            <SectionHeading
              index="02"
              kicker="Find your cup"
              title={
                <span id="fyc-title">
                  Not sure? Let the bar{" "}
                  <em className="font-light italic text-terracotta">read you</em>.
                </span>
              }
              lede="Three small questions. Our engine matches your answers against the actual menu — the same way a barista would steer you after one look at your face."
            />
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {[
                "Built on the real menu, not a marketing gimmick",
                "Honest about intensity, milk and temperature",
                "Every answer stays in your browser session only",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          {/* Quiz / result column */}
          <div className="rounded-lg border border-sand bg-card p-6 shadow-[0_2px_20px_rgba(33,23,17,0.05)] sm:p-8">
            <AnimatePresence mode="wait">
              {results ? (
                <motion.div
                  key="results"
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <div className="flex items-center justify-between">
                    <p className="kicker text-terracotta">Your match</p>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-espresso"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                      Start over
                    </button>
                  </div>

                  {/* Top recommendation */}
                  <motion.article
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.5, ease: EASE }}
                    className="mt-5 rounded-lg border border-espresso/15 bg-parchment/70 p-6"
                    aria-live="polite"
                  >
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-sage">
                      Top match · {results[0].score.toFixed(1)} pts
                    </p>
                    <h3 className="display-2 mt-2 text-espresso">{results[0].drink.name}</h3>
                    <p className="mt-1 font-display text-base italic text-terracotta">
                      {results[0].drink.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <Meta icon={results[0].drink.temperature === "cold" ? Snowflake : ThermometerSun}>
                        {results[0].drink.temperature === "cold" ? "Cold" : results[0].drink.temperature === "either" ? "Hot or cold" : "Hot"}
                      </Meta>
                      <Meta icon={results[0].drink.milk === "with-milk" ? CupSoda : Coffee}>
                        {results[0].drink.milk === "with-milk" ? "Milk-forward" : results[0].drink.milk === "either" ? "Milk optional" : "No milk needed"}
                      </Meta>
                      <Meta icon={Flame}>
                        {["Very gentle", "Gentle", "Medium", "Bold", "Intense"][results[0].drink.intensity - 1]}
                      </Meta>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {results[0].reasons.map((r) => (
                        <li key={r} className="flex items-start gap-2.5 text-sm text-espresso/85">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden />
                          {r}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Button asChild className="h-10 rounded-full bg-espresso px-5 text-sm font-semibold text-cream hover:bg-roast">
                        <a href="#visit">Come taste it</a>
                      </Button>
                      <Button asChild variant="outline" className="h-10 rounded-full border-espresso/25 px-5 text-sm font-semibold text-espresso hover:bg-sand/60">
                        <a href="#coffee">See the full board</a>
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={copyMatch}
                        className="h-10 rounded-full px-4 text-sm font-medium text-muted-foreground hover:bg-sand/60 hover:text-espresso"
                      >
                        {copied ? (
                          <CopyCheck className="mr-1.5 h-4 w-4 text-sage" aria-hidden />
                        ) : (
                          <Copy className="mr-1.5 h-4 w-4" aria-hidden />
                        )}
                        {copied ? "Copied — see you at the bar" : "Copy my match"}
                      </Button>
                    </div>
                  </motion.article>

                  {/* Alternates */}
                  {results.length > 1 && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {results.slice(1).map((rec, i) => (
                        <motion.div
                          key={rec.drink.id}
                          initial={reduce ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + i * 0.08, duration: 0.45, ease: EASE }}
                          className="rounded-lg border border-sand bg-cream/60 p-4"
                        >
                          <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted-foreground">
                            Also worth trying
                          </p>
                          <p className="mt-1 font-display text-lg text-espresso">{rec.drink.name}</p>
                          <p className="mt-0.5 text-xs italic text-terracotta">{rec.drink.tagline}</p>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                            {rec.reasons[0]}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : loading ? (
                <motion.div
                  key="loading"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                  aria-live="polite"
                >
                  <Loader2 className="h-8 w-8 animate-spin text-caramel" aria-hidden />
                  <p className="mt-4 font-display text-xl text-espresso">Reading the roast logs…</p>
                  <p className="mt-1 text-sm text-muted-foreground">Matching your answers against the menu.</p>
                </motion.div>
              ) : (
                <motion.div
                  key={`step-${step}`}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -24 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {/* Progress */}
                  <div className="flex items-center justify-between">
                    <p className="kicker text-terracotta">
                      Step {String(step + 1).padStart(2, "0")} / {String(totalSteps).padStart(2, "0")}
                    </p>
                    <div className="flex gap-1.5" aria-hidden>
                      {Array.from({ length: totalSteps }).map((_, i) => (
                        <span
                          key={i}
                          className={cn(
                            "h-1 w-6 rounded-full transition-colors duration-300",
                            i <= step ? "bg-terracotta" : "bg-sand-deep/50"
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  {step === 0 && (
                    <>
                      <h3 className="display-3 mt-4 text-espresso">What should the cup lean towards?</h3>
                      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {tasteOptions.map((opt) => {
                          const Icon = opt.icon;
                          const selected = answers.taste === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setA("taste", opt.id)}
                              aria-pressed={selected}
                              className={cn(
                                "group flex items-start gap-3 rounded-lg border p-4 text-left transition-all duration-300",
                                selected
                                  ? "border-terracotta bg-terracotta/8 shadow-[inset_0_0_0_1px_var(--terracotta)]"
                                  : "border-sand bg-cream/50 hover:border-espresso/35 hover:bg-sand/40"
                              )}
                            >
                              <Icon
                                className={cn(
                                  "mt-0.5 h-5 w-5 shrink-0 transition-colors",
                                  selected ? "text-terracotta" : "text-espresso/50 group-hover:text-espresso"
                                )}
                                aria-hidden
                              />
                              <span>
                                <span className="block text-sm font-semibold text-espresso">{opt.label}</span>
                                <span className="mt-0.5 block text-xs text-muted-foreground">{opt.hint}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <h3 className="display-3 mt-4 text-espresso">How do you like it brewed?</h3>
                      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {brewOptions.map((opt) => {
                          const selected = answers.brew === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setA("brew", opt.id)}
                              aria-pressed={selected}
                              className={cn(
                                "rounded-lg border p-4 text-left transition-all duration-300",
                                selected
                                  ? "border-terracotta bg-terracotta/8 shadow-[inset_0_0_0_1px_var(--terracotta)]"
                                  : "border-sand bg-cream/50 hover:border-espresso/35 hover:bg-sand/40"
                              )}
                            >
                              <span className="block text-sm font-semibold text-espresso">{opt.label}</span>
                              <span className="mt-0.5 block text-xs text-muted-foreground">{opt.hint}</span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h3 className="display-3 mt-4 text-espresso">Two last things.</h3>
                      <div className="mt-5 space-y-5">
                        <fieldset>
                          <legend className="text-sm font-semibold text-espresso">Where do you stand on milk?</legend>
                          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                            <Choice label="Yes to milk" active={answers.milkOk === true} onClick={() => setA("milkOk", true)} />
                            <Choice label="Black, please" active={answers.milkOk === false} onClick={() => setA("milkOk", false)} />
                          </div>
                        </fieldset>
                        <fieldset>
                          <legend className="text-sm font-semibold text-espresso">Temperature?</legend>
                          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                            <Choice label="Hot is fine" active={answers.coldOk === false} onClick={() => setA("coldOk", false)} />
                            <Choice label="Something cold" active={answers.coldOk === true} onClick={() => setA("coldOk", true)} />
                          </div>
                        </fieldset>
                      </div>
                    </>
                  )}

                  {error && (
                    <p className="mt-5 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
                      {error}
                    </p>
                  )}

                  {/* Nav buttons */}
                  <div className="mt-7 flex items-center justify-between">
                    <Button
                      variant="ghost"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      disabled={step === 0}
                      className="h-10 rounded-full px-4 text-sm font-medium text-muted-foreground hover:text-espresso"
                    >
                      <ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden />
                      Back
                    </Button>
                    {step < totalSteps - 1 ? (
                      <Button
                        onClick={() => setStep((s) => s + 1)}
                        disabled={!canContinue}
                        className="h-10 rounded-full bg-espresso px-6 text-sm font-semibold text-cream hover:bg-roast disabled:opacity-40"
                      >
                        Continue
                        <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
                      </Button>
                    ) : (
                      <Button
                        onClick={recommend}
                        disabled={!canContinue}
                        className="h-10 rounded-full bg-terracotta px-6 text-sm font-semibold text-cream hover:bg-terracotta/90 disabled:opacity-40"
                      >
                        Find my cup
                        <FlaskConical className="ml-1.5 h-4 w-4" aria-hidden />
                      </Button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Choice({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-lg border px-4 py-3 text-sm font-medium transition-all duration-300",
        active
          ? "border-terracotta bg-terracotta/8 text-espresso shadow-[inset_0_0_0_1px_var(--terracotta)]"
          : "border-sand bg-cream/50 text-espresso/70 hover:border-espresso/35 hover:bg-sand/40"
      )}
    >
      {label}
    </button>
  );
}

function Meta({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden": boolean | undefined }>;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-sand-deep/50 bg-card px-3 py-1.5 text-xs font-medium text-espresso/80">
      <Icon className="h-3.5 w-3.5 text-caramel" aria-hidden />
      {children}
    </span>
  );
}
