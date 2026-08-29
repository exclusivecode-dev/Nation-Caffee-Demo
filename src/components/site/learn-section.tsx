"use client";

import Image from "next/image";
import { ArrowRight, CalendarClock, Users, Timer, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
import { learnFormats, learnIntro, learnCta } from "@/content/learn";
import { images } from "@/content/images";
import { prefillContact } from "@/lib/contact-bus";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Learn — education formats (real), not dated events (unknown).
 * The card grid is designed so actual dated events can be dropped in
 * later: every card already renders date/spots slots — they simply say
 * "announced on Instagram" until real dates exist.
 */
export function LearnSection() {
  return (
    <section
      id="learn"
      aria-labelledby="learn-title"
      className="section-pad grain relative scroll-mt-20 overflow-hidden bg-espresso text-cream"
    >
      <div className="container-x relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <SectionHeading
            index="07"
            kicker="Learn"
            tone="dark"
            title={
              <span id="learn-title">
                Coffee is a skill.{" "}
                <em className="font-light italic text-caramel">Borrow ours.</em>
              </span>
            }
            lede={learnIntro}
          />
          <Reveal className="img-frame aspect-[16/9] shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
            <Image
              src={images.cupping.src}
              alt={images.cupping.alt}
              width={images.cupping.width}
              height={images.cupping.height}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>

        <StaggerGroup className="mt-14 grid gap-4 md:grid-cols-2">
          {learnFormats.map((f) => (
            <StaggerItem
              key={f.id}
              className="group flex flex-col rounded-lg border border-cream/12 bg-espresso-soft/60 p-6 transition-colors duration-500 hover:border-caramel/40 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl text-cream">{f.title}</h3>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em]",
                    f.difficulty === "Professional"
                      ? "bg-caramel/20 text-caramel"
                      : f.difficulty === "Getting serious"
                        ? "bg-cream/10 text-cream/80"
                        : "bg-sage/30 text-cream/90"
                  )}
                >
                  {f.difficulty}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-cream/60">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-caramel" aria-hidden />
                  {f.audience === "curious" ? "For the curious" : f.audience === "home barista" ? "Home baristas" : "Professionals"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Timer className="h-3.5 w-3.5 text-caramel" aria-hidden />
                  {f.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BarChart3 className="h-3.5 w-3.5 text-caramel" aria-hidden />
                  {f.structure}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-cream/70">{f.description}</p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {f.topics.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-cream/12 px-2.5 py-1 text-[0.6875rem] text-cream/70"
                  >
                    {t}
                  </li>
                ))}
              </ul>

              {/* Event slots — intentionally honest until real dates exist */}
              <div className="mt-6 flex items-center gap-2 rounded-md border border-dashed border-cream/15 px-3 py-2.5 text-xs text-cream/55">
                <CalendarClock className="h-4 w-4 shrink-0 text-caramel/80" aria-hidden />
                <span>Next dates: announced on Instagram — spots are limited per group.</span>
              </div>

              <Button
                variant="outline"
                onClick={() => {
                  trackEvent("wholesale_inquiry", { source: `learn-${f.id}` });
                  prefillContact({
                    topic: "events",
                    message: `Hello! I'd like to know about the next "${f.title}" masterclass — dates, spots and price, please.`,
                  });
                }}
                className="mt-5 h-10 w-full rounded-full border-cream/25 bg-transparent text-sm font-semibold text-cream hover:bg-caramel hover:border-caramel hover:text-espresso"
              >
                Ask about dates
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
              </Button>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-8">
          <p className="text-sm text-cream/60">{learnCta}</p>
        </Reveal>
      </div>
    </section>
  );
}
