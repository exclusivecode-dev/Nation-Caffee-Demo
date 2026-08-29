"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/motion";
import { images } from "@/content/images";
import { cn } from "@/lib/utils";

/**
 * From Bean to Cup — five stages, one craft.
 * A scroll-filling spine runs down the left edge; each stage alternates
 * image/text on desktop and stacks on mobile.
 */

const stages = [
  {
    step: "01",
    title: "Source",
    heading: "Green coffee, chosen by taste",
    body: "Lots are picked the slow way — cupped, compared, argued over — never ordered off a price list. If a harvest doesn't taste like the last one, we say so and adjust.",
    image: images.handsBeans,
    align: "right" as const,
  },
  {
    step: "02",
    title: "Roast",
    heading: "Small batches, honest profiles",
    body: "Roasting happens in-house, in batches small enough to correct mid-run. Every profile is drawn around the lot in the drum — not around a fixed number.",
    image: images.roastDrum,
    align: "left" as const,
  },
  {
    step: "03",
    title: "Grind",
    heading: "Ground for the method",
    body: "Espresso, moka, press, pour over — grind size decides everything. Buy beans to take home and we grind them for exactly the way you brew.",
    image: images.grinder,
    align: "right" as const,
  },
  {
    step: "04",
    title: "Brew",
    heading: "Recipes, dialed in daily",
    body: "Every morning starts the same way: dial in, taste, adjust. The bar runs on recipes written in grams and seconds — so your cup tastes the same on Tuesday as it did on Saturday.",
    image: images.pourover,
    align: "left" as const,
  },
  {
    step: "05",
    title: "Cup",
    heading: "And then — the point",
    body: "All of that craft exists for one quiet moment: the first sip. Warm cup, right room, no rush. That part has been the plan all along.",
    image: images.latteArt,
    align: "right" as const,
  },
];

export function BeanToCup() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.65"],
  });
  const spine = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section
      id="bean-to-cup"
      aria-labelledby="btc-title"
      className="section-pad grain relative scroll-mt-20 overflow-hidden bg-espresso text-cream"
      ref={ref}
    >
      <div className="container-x relative z-10">
        <SectionHeading
          index="03"
          kicker="From bean to cup"
          tone="dark"
          title={
            <span id="btc-title">
              Five steps.{" "}
              <em className="font-light italic text-caramel">Zero shortcuts.</em>
            </span>
          }
          lede="The distance between a green seed and the cup in your hands is the whole craft. Here is how Coffee Nation walks it — every day, in that order."
        />

        <div className="relative mt-16">
          {/* Spine */}
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-cream/15 sm:left-1/2" aria-hidden>
            <motion.div
              className="h-full w-px origin-top bg-caramel"
              style={reduce ? undefined : { scaleY: spine }}
            />
          </div>

          <ol className="space-y-16 sm:space-y-24">
            {stages.map((s, i) => (
              <li key={s.step} className="relative">
                {/* Node */}
                <span
                  className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center sm:left-1/2 sm:-translate-x-1/2"
                  aria-hidden
                >
                  <span className="absolute h-4 w-4 rounded-full border border-caramel/50" />
                  <span className="h-1.5 w-1.5 rounded-full bg-caramel" />
                </span>

                <div
                  className={cn(
                    "grid items-center gap-6 sm:grid-cols-2 sm:gap-14 lg:gap-20",
                    s.align === "left" ? "" : "sm:[&>*:first-child]:order-2"
                  )}
                >
                  {/* Text */}
                  <Reveal
                    className={cn(
                      "pl-10 sm:pl-0",
                      s.align === "left" ? "sm:pr-4" : "sm:pl-4"
                    )}
                  >
                    <p className="kicker text-caramel">
                      {s.step} — {s.title}
                    </p>
                    <h3 className="display-3 mt-3 text-cream">{s.heading}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/70 sm:text-base">
                      {s.body}
                    </p>
                  </Reveal>

                  {/* Image */}
                  <Reveal
                    delay={0.08}
                    className={cn(
                      "pl-10 sm:pl-0",
                      s.align === "left" ? "sm:pl-4" : "sm:pr-4"
                    )}
                  >
                    <div className="img-frame aspect-[4/3] max-w-md shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                      <Image
                        src={s.image.src}
                        alt={s.image.alt}
                        width={s.image.width}
                        height={s.image.height}
                        sizes="(min-width: 640px) 45vw, calc(100vw - 5rem)"
                        className="object-cover"
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                    </div>
                  </Reveal>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
