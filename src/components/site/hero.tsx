"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images } from "@/content/images";
import { openingHours, location } from "@/content/site";
import { OpenStatusPill } from "@/components/site/open-status-pill";
import { trackEvent } from "@/lib/analytics";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Hero — the first seven seconds. Dark, warm, specific.
 * Headline leans on the brand's own idea: coffee as something to explore.
 */
export function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-espresso text-cream"
    >
      {/* Backdrop */}
      <div className="absolute inset-0">
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/35 to-espresso" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/70 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container-x relative z-10 flex flex-1 flex-col justify-end pb-10 pt-28 sm:pb-14">
        <motion.p
          {...rise(0.1)}
          className="kicker text-caramel"
        >
          Tashkent · Specialty coffee roastery &amp; café
        </motion.p>

        <motion.h1
          {...rise(0.22)}
          className="display-1 mt-5 max-w-4xl text-cream"
        >
          Coffee worth{" "}
          <em className="font-light italic text-caramel">exploring</em>.
        </motion.h1>

        <motion.p
          {...rise(0.34)}
          className="mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
        >
          Roasted in small batches on Afrosiab Street. Poured in a room built
          for slow mornings, long conversations and curious palates.
        </motion.p>

        <motion.div {...rise(0.46)} className="mt-8 flex flex-wrap items-center gap-3">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-cream px-7 text-[0.9375rem] font-semibold text-espresso hover:bg-caramel-soft"
          >
            <a href="#coffee" onClick={() => trackEvent("menu_view", { section: "hero-cta" })}>
              Explore the coffee
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 rounded-full border-cream/30 bg-transparent px-7 text-[0.9375rem] font-semibold text-cream hover:bg-cream/10 hover:text-cream"
          >
            <a href="#story">Meet Coffee Nation</a>
          </Button>
        </motion.div>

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
            {openingHours[0].days}: {openingHours[0].time} · Sun {openingHours[1].time}
          </span>
          <OpenStatusPill tone="dark" />
          <motion.a
            href="#coffee"
            className="mt-1 inline-flex items-center gap-2 text-cream/60 transition-colors hover:text-caramel sm:ml-auto sm:mt-0"
            animate={reduce ? undefined : { y: [0, 5, 0] }}
            transition={reduce ? undefined : { repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
          >
            Scroll for the full story
            <ArrowDown className="h-4 w-4" aria-hidden />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
