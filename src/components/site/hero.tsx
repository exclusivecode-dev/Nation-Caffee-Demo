"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MapPin, Clock, Sun, Sunrise, Moon, MoonStar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { videos } from "@/content/images";
import { openingHours, location } from "@/content/site";
import { useLang } from "@/lib/lang-context";
import { tashkentGreeting, type GreetingBucket } from "@/lib/cafe-status";
import { OpenStatusPill } from "@/components/site/open-status-pill";
import { trackEvent } from "@/lib/analytics";

const EASE = [0.22, 1, 0.36, 1] as const;

const GREETING_ICONS: Record<GreetingBucket, React.ComponentType<{ className?: string; "aria-hidden": boolean }>> = {
  morning: Sunrise,
  afternoon: Sun,
  evening: MoonStar,
  night: Moon,
};

/**
 * The pour — hero footage. Module-level component (React hooks rule):
 * poster keeps the frame honest before/without video; reduced motion
 * gets the still instead of the loop.
 */
function PourMedia({
  className,
  windowMode = false,
  reduce,
}: {
  className?: string;
  windowMode?: boolean;
  reduce: boolean;
}) {
  const pour = videos.craftPour;
  if (reduce) {
    return (
      <Image
        src={pour.poster}
        alt={pour.alt}
        fill
        priority
        sizes={windowMode ? "(min-width: 768px) 34vw, 100vw" : "100vw"}
        className="object-cover object-center"
      />
    );
  }
  return (
    <video
      src={pour.src}
      poster={pour.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      role="img"
      aria-label={pour.alt}
      className={className}
    />
  );
}

/**
 * Hero — the first seven seconds, now with the real room in them.
 * ─────────────────────────────────────────────────────────────────
 * The backdrop is Coffee Nation's own footage: filter coffee poured
 * into the yellow house cup, filmed in the café. Desktop shows it as
 * a portrait window beside the headline (the footage is portrait —
 * we don't crop it into wallpaper); mobile lets it fill the screen,
 * which is exactly the shape it was shot for. Reduced motion gets the
 * poster still instead of the loop.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const { t } = useLang();

  /** Time-aware greeting — client-only so SSR/hydration stay identical. */
  const [greeting, setGreeting] = useState<{
    bucket: GreetingBucket;
    hh: string;
    mm: string;
  } | null>(null);
  useEffect(() => {
    const update = () => setGreeting(tashkentGreeting());
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  /** The pour clip is rendered by the module-level PourMedia. */

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-espresso text-cream"
    >
      {/* ── Mobile & tablet: the pour fills the screen (portrait footage, portrait screen) ── */}
      <div className="absolute inset-0 overflow-hidden md:hidden" aria-hidden>
        <PourMedia reduce={!!reduce} className="absolute inset-0 h-full w-full object-cover object-center opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/45 to-espresso" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/60 via-transparent to-espresso/30" />
      </div>

      {/* ── Desktop: headline left, the café in a portrait window right ── */}
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_10%,rgba(192,138,79,0.16),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-transparent to-espresso" />
      </div>

      {/* Content */}
      <div className="container-x relative z-10 flex flex-1 flex-col justify-end pb-10 pt-28 sm:pb-14">
        <div className="grid items-end gap-12 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            {greeting && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-3.5 py-1.5 text-xs text-cream/75 backdrop-blur-sm"
              >
                {(() => {
                  const GIcon = GREETING_ICONS[greeting.bucket];
                  return <GIcon className="h-3.5 w-3.5 text-caramel" aria-hidden />;
                })()}
                {t.hero.greeting[greeting.bucket]}
                <span className="font-mono text-[0.625rem] tracking-[0.14em] text-cream/45">
                  {greeting.hh}:{greeting.mm}
                </span>
              </motion.p>
            )}
            <motion.p {...rise(0.1)} className="kicker text-caramel">
              {t.hero.kicker}
            </motion.p>

            <motion.h1 {...rise(0.22)} className="display-1 mt-5 max-w-4xl text-cream">
              {t.hero.titlePre}
              <em className="font-light italic text-caramel">{t.hero.titleEm}</em>.
            </motion.h1>

            <motion.p
              {...rise(0.34)}
              className="mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
            >
              {t.hero.sub}
            </motion.p>

            <motion.div {...rise(0.46)} className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-cream px-7 text-[0.9375rem] font-semibold text-espresso hover:bg-caramel-soft"
              >
                <a href="#coffee" onClick={() => trackEvent("menu_view", { section: "hero-cta" })}>
                  {t.hero.ctaPrimary}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-cream/30 bg-transparent px-7 text-[0.9375rem] font-semibold text-cream hover:bg-cream/10 hover:text-cream"
              >
                <a href="#story">{t.hero.ctaSecondary}</a>
              </Button>
            </motion.div>
          </div>

          {/* The window — real footage, portrait as shot */}
          <motion.div
            {...rise(0.55)}
            className="relative mx-auto hidden w-[min(340px,26vw)] md:block"
          >
            <div className="relative aspect-[9/16] overflow-hidden rounded-2xl shadow-2xl shadow-espresso/60 ring-1 ring-cream/20">
              <PourMedia reduce={!!reduce} windowMode className="absolute inset-0 h-full w-full object-cover object-center" />
              <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-espresso/55 px-3 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-cream/80 backdrop-blur-sm">
                {t.film.filmNote}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Quick facts strip */}
        <motion.div
          {...rise(0.6)}
          className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-5 text-sm text-cream/70 sm:flex-row sm:items-center sm:gap-8"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-caramel" aria-hidden />
            {location.street}, {location.city}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-caramel" aria-hidden />
            {t.hero.daysMonSat}: {openingHours[0].time} · {t.hero.daysSun}{" "}
            {openingHours[1].time}
          </span>
          <OpenStatusPill tone="dark" />
          <motion.a
            href="#coffee"
            className="mt-1 inline-flex items-center gap-2 text-cream/60 transition-colors hover:text-caramel sm:ml-auto sm:mt-0"
            animate={reduce ? undefined : { y: [0, 5, 0] }}
            transition={reduce ? undefined : { repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
          >
            {t.hero.scrollHint}
            <ArrowDown className="h-4 w-4" aria-hidden />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
