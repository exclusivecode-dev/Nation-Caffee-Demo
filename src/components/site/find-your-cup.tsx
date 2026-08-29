"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  Link2,
  Loader2,
  RotateCcw,
  Snowflake,
  CupSoda,
  ThermometerSun,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { SaveButton } from "@/components/site/save-button";
import type { BrewKey, FlavorKey, Recommendation } from "@/lib/types";
import { useLang } from "@/lib/lang-context";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

/**
 * Find Your Cup — a real, working discovery tool, bilingual end to end.
 * Answers are POSTed to /api/recommend (with the active language), which
 * scores the actual drink dataset (src/content/drinks.ts) with a
 * transparent matching algorithm and returns localized reasons.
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
  icon: React.ComponentType<{ className?: string; "aria-hidden": boolean | undefined }>;
}[] = [
  { id: "chocolate", icon: Coffee },
  { id: "fruity", icon: Citrus },
  { id: "floral", icon: Flower2 },
  { id: "sweet", icon: Candy },
  { id: "experimental", icon: FlaskConical },
];

const brewOptions: { id: BrewKey }[] = [
  { id: "espresso" },
  { id: "filter" },
  { id: "frenchpress" },
  { id: "pourover" },
  { id: "any" },
];

const TASTES: FlavorKey[] = ["chocolate", "fruity", "floral", "sweet", "experimental"];
const BREWS: BrewKey[] = ["espresso", "filter", "frenchpress", "pourover", "any"];

/** Serializes answers into a shareable ?cup= value (taste-brew-milk-cold). */
function encodeCup(a: Answers): string | null {
  if (!a.taste || !a.brew || a.milkOk === null || a.coldOk === null) return null;
  return `${a.taste}-${a.brew}-${a.milkOk ? 1 : 0}-${a.coldOk ? 1 : 0}`;
}

/** Parses a ?cup= value back into answers; null when anything is off. */
function decodeCup(raw: string | null): Answers | null {
  if (!raw) return null;
  const parts = raw.split("-");
  if (parts.length !== 4) return null;
  const [taste, brew, milk, cold] = parts;
  if (!TASTES.includes(taste as FlavorKey)) return null;
  if (!BREWS.includes(brew as BrewKey)) return null;
  if (milk !== "0" && milk !== "1") return null;
  if (cold !== "0" && cold !== "1") return null;
  return {
    taste: taste as FlavorKey,
    brew: brew as BrewKey,
    milkOk: milk === "1",
    coldOk: cold === "1",
  };
}

/** Legacy clipboard path for environments where the async API is blocked. */
function legacyCopy(text: string): boolean {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function FindYourCup() {
  const reduce = useReducedMotion();
  const { t, lang } = useLang();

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
  const [linkCopied, setLinkCopied] = useState(false);

  const totalSteps = 3;

  const canContinue = [
    answers.taste !== null,
    answers.brew !== null,
    answers.milkOk !== null && answers.coldOk !== null,
  ][step];

  const recommend = useCallback(
    async (override?: Answers) => {
      const a = override ?? answers;
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            taste: a.taste,
            brew: a.brew,
            milkOk: a.milkOk ?? true,
            coldOk: a.coldOk ?? true,
            lang,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || "Recommendation failed");
        setResults(data.recommendations as Recommendation[]);
        trackEvent("coffee_recommendation", {
          taste: a.taste ?? "",
          brew: a.brew ?? "",
          top: data.recommendations?.[0]?.drink?.id ?? "",
          lang,
        });
      } catch {
        setError(t.fyc.error);
      } finally {
        setLoading(false);
      }
    },
    [answers, lang, t]
  );

  /**
   * Deep link: ?cup=taste-brew-milk-cold restores a shared quiz result.
   * Runs once on mount, then the parameter is stripped so refreshing
   * doesn't pin the visitor to someone else's answers.
   */
  const hydrated = useRef(false);
  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;
    const cup = new URLSearchParams(window.location.search).get("cup");
    const restored = decodeCup(cup);
    if (!restored || !restored.taste || !restored.brew) return;
    setAnswers(restored);
    void recommend(restored);
    window.history.replaceState(null, "", window.location.pathname);
    trackEvent("quiz_shared_open", { taste: restored.taste, brew: restored.brew });
  }, []);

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
    const text = t.fyc.copyText(top.name, top.tagline, alternates);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard API can be unavailable (headless, permissions) —
      // fall back to the classic hidden-textarea copy path.
      const ok = legacyCopy(text);
      setCopied(ok);
    }
    window.setTimeout(() => setCopied(false), 2200);
  };

  /** Copies a link that re-opens THIS result (?cup=…), answers restored. */
  const copyLink = async () => {
    const encoded = encodeCup(answers);
    if (!encoded) return;
    const url = `${window.location.origin}${window.location.pathname}?cup=${encoded}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
    } catch {
      setLinkCopied(legacyCopy(url));
    }
    trackEvent("quiz_share_link", { cup: encoded });
    window.setTimeout(() => setLinkCopied(false), 2200);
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
              kicker={t.fyc.kicker}
              title={
                <span id="fyc-title">
                  {t.fyc.titlePre}
                  <em className="font-light italic text-terracotta">{t.fyc.titleEm}</em>
                  {t.fyc.titlePost}
                </span>
              }
              lede={t.fyc.lede}
            />
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {t.fyc.bullets.map((line) => (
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
                    <p className="kicker text-terracotta">{t.fyc.yourMatch}</p>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-espresso"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                      {t.fyc.startOver}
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
                      {t.fyc.topMatch(results[0].score.toFixed(1))}
                    </p>
                    <h3 className="display-2 mt-2 text-espresso">{results[0].drink.name}</h3>
                    <p className="mt-1 font-display text-base italic text-terracotta">
                      {results[0].drink.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <Meta icon={results[0].drink.temperature === "cold" ? Snowflake : ThermometerSun}>
                        {results[0].drink.temperature === "cold"
                          ? t.fyc.metaTemp.cold
                          : results[0].drink.temperature === "either"
                            ? t.fyc.metaTemp.either
                            : t.fyc.metaTemp.hot}
                      </Meta>
                      <Meta icon={results[0].drink.milk === "with-milk" ? CupSoda : Coffee}>
                        {results[0].drink.milk === "with-milk"
                          ? t.fyc.metaMilk.with
                          : results[0].drink.milk === "either"
                            ? t.fyc.metaMilk.either
                            : t.fyc.metaMilk.without}
                      </Meta>
                      <Meta icon={Flame}>
                        {t.fyc.intensity[results[0].drink.intensity - 1]}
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

                    {/* the winner's actual flavor vector — same numbers the engine scored */}
                    <FlavorBars drink={results[0].drink} pickedTaste={answers.taste} />

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Button asChild className="h-10 rounded-full bg-espresso px-5 text-sm font-semibold text-cream hover:bg-roast">
                        <a href="#visit">{t.fyc.comeTaste}</a>
                      </Button>
                      <Button asChild variant="outline" className="h-10 rounded-full border-espresso/25 px-5 text-sm font-semibold text-espresso hover:bg-sand/60">
                        <a href="#coffee">{t.fyc.seeBoard}</a>
                      </Button>
                      <SaveButton
                        kind="drink"
                        id={results[0].drink.id}
                        name={results[0].drink.name}
                        saveLabel={t.fyc.saveMatch}
                        savedLabel={t.fyc.savedMatch}
                      />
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
                        {copied ? t.fyc.copied : t.fyc.copyMyMatch}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={copyLink}
                        className="h-10 rounded-full px-4 text-sm font-medium text-muted-foreground hover:bg-sand/60 hover:text-espresso"
                      >
                        {linkCopied ? (
                          <Check className="mr-1.5 h-4 w-4 text-sage" aria-hidden />
                        ) : (
                          <Link2 className="mr-1.5 h-4 w-4" aria-hidden />
                        )}
                        {linkCopied ? t.fyc.linkCopied : t.fyc.copyLink}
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
                            {t.fyc.alsoWorth}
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
                  <p className="mt-4 font-display text-xl text-espresso">{t.fyc.loadingTitle}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t.fyc.loadingSub}</p>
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
                      {t.fyc.stepOf(
                        String(step + 1).padStart(2, "0"),
                        String(totalSteps).padStart(2, "0")
                      )}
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
                      <h3 className="display-3 mt-4 text-espresso">{t.fyc.tasteQuestion}</h3>
                      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {tasteOptions.map((opt) => {
                          const Icon = opt.icon;
                          const copy = t.fyc.tastes[opt.id];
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
                                <span className="block text-sm font-semibold text-espresso">{copy.label}</span>
                                <span className="mt-0.5 block text-xs text-muted-foreground">{copy.hint}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <h3 className="display-3 mt-4 text-espresso">{t.fyc.brewQuestion}</h3>
                      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {brewOptions.map((opt) => {
                          const copy = t.fyc.brews[opt.id];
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
                              <span className="block text-sm font-semibold text-espresso">{copy.label}</span>
                              <span className="mt-0.5 block text-xs text-muted-foreground">{copy.hint}</span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h3 className="display-3 mt-4 text-espresso">{t.fyc.finalQuestion}</h3>
                      <div className="mt-5 space-y-5">
                        <fieldset>
                          <legend className="text-sm font-semibold text-espresso">{t.fyc.milkQuestion}</legend>
                          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                            <Choice label={t.fyc.milkYes} active={answers.milkOk === true} onClick={() => setA("milkOk", true)} />
                            <Choice label={t.fyc.milkNo} active={answers.milkOk === false} onClick={() => setA("milkOk", false)} />
                          </div>
                        </fieldset>
                        <fieldset>
                          <legend className="text-sm font-semibold text-espresso">{t.fyc.tempQuestion}</legend>
                          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                            <Choice label={t.fyc.tempHot} active={answers.coldOk === false} onClick={() => setA("coldOk", false)} />
                            <Choice label={t.fyc.tempCold} active={answers.coldOk === true} onClick={() => setA("coldOk", true)} />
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
                      {t.fyc.back}
                    </Button>
                    {step < totalSteps - 1 ? (
                      <Button
                        onClick={() => setStep((s) => s + 1)}
                        disabled={!canContinue}
                        className="h-10 rounded-full bg-espresso px-6 text-sm font-semibold text-cream hover:bg-roast disabled:opacity-40"
                      >
                        {t.fyc.continue}
                        <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
                      </Button>
                    ) : (
                      <Button
                        onClick={() => recommend()}
                        disabled={!canContinue}
                        className="h-10 rounded-full bg-terracotta px-6 text-sm font-semibold text-cream hover:bg-terracotta/90 disabled:opacity-40"
                      >
                        {t.fyc.findCta}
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

/**
 * Five honest bars — the winning drink's real flavor vector from the
 * board dataset (the exact numbers /api/recommend scored against).
 * The visitor's taste answer gets a "your pick" marker so the chart
 * reads as an explanation, not decoration.
 */
function FlavorBars({
  drink,
  pickedTaste,
}: {
  drink: Recommendation["drink"];
  pickedTaste: FlavorKey | null;
}) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  return (
    <div className="mt-6 border-t border-sand-deep/40 pt-4">
      <p className="kicker text-muted-foreground">{t.fyc.profileTitle}</p>
      <ul className="mt-3 space-y-2">
        {TASTES.map((key, i) => {
          const v = drink.flavors[key];
          const picked = pickedTaste === key;
          return (
            <li key={key} className="flex items-center gap-3">
              <span
                className={cn(
                  "w-24 shrink-0 text-[0.6875rem] leading-tight sm:w-32",
                  picked ? "font-semibold text-terracotta" : "text-muted-foreground"
                )}
              >
                {t.fyc.tastes[key].label}
              </span>
              <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-sand-deep/25">
                <motion.span
                  initial={reduce ? false : { width: 0 }}
                  animate={{ width: `${Math.round(v * 100)}%` }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.06 }}
                  className={cn(
                    "block h-full rounded-full",
                    picked
                      ? "bg-gradient-to-r from-terracotta to-clay"
                      : "bg-gradient-to-r from-caramel/80 to-caramel/50"
                  )}
                />
              </span>
              <span className="w-7 shrink-0 text-right font-mono text-[0.625rem] tabular-nums text-muted-foreground">
                {v.toFixed(2)}
              </span>
              {picked && (
                <span className="hidden shrink-0 rounded-full bg-terracotta/10 px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-terracotta sm:inline">
                  {t.fyc.yourPick}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-2.5 text-[0.6875rem] leading-relaxed text-muted-foreground/70">
        {t.fyc.profileHint}
      </p>
    </div>
  );
}
