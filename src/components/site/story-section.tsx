"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
import { storyChapters, storyValues, honestSignals } from "@/content/story";
import { images } from "@/content/images";

/**
 * Story — a human, credible arc built only on verified facts.
 * Chapters carry the timeline; values carry the character; signals carry
 * real, dated numbers (no invented awards or testimonials).
 */
export function StorySection() {
  return (
    <section id="story" aria-labelledby="story-title" className="section-pad scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          {/* Chapters */}
          <div>
            <SectionHeading
              index="06"
              kicker="Our story"
              title={
                <span id="story-title">
                  It started with a{" "}
                  <em className="font-light italic text-terracotta">question</em>.
                </span>
              }
              lede="Coffee Nation wasn't designed in a boardroom. It grew the way good coffee does — slowly, with attention, one honest decision at a time."
            />

            <ol className="mt-12 space-y-0 border-l border-sand">
              {storyChapters.map((c, i) => (
                <Reveal key={c.id} delay={i * 0.04} className="group relative pb-10 pl-8 last:pb-0 sm:pl-10">
                  <span
                    className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-terracotta bg-cream transition-colors duration-300 group-hover:bg-terracotta"
                    aria-hidden
                  />
                  <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-terracotta">
                    {c.step}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl text-espresso sm:text-2xl">
                    {c.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                    {c.body}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Sticky side: founder image + values + signals */}
          <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <figure className="img-frame aspect-[4/5] shadow-[0_16px_50px_rgba(33,23,17,0.14)]">
                <Image
                  src={images.cupping.src}
                  alt="Tasting table with brewing coffee and tasting notes"
                  width={images.cupping.width}
                  height={images.cupping.height}
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  className="object-cover"
                  loading="lazy"
                />
              </figure>
              <figcaption className="mt-3 text-xs italic text-muted-foreground">
                Tastings at the roastery — where every roast decision gets argued out.
              </figcaption>
            </Reveal>

            <StaggerGroup className="space-y-4">
              {storyValues.map((v) => (
                <StaggerItem key={v.title} className="rounded-lg bg-parchment/80 p-4">
                  <p className="text-sm font-semibold text-espresso">{v.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>

        {/* Honest signals — real numbers, real sources, real dates */}
        <StaggerGroup className="mt-16 grid gap-6 rounded-lg border border-sand bg-card p-8 sm:grid-cols-3 sm:p-10">
          {honestSignals.map((s) => (
            <StaggerItem key={s.label}>
              <p className="font-display text-4xl text-espresso sm:text-5xl">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-espresso/85">{s.label}</p>
              <p className="mt-1.5 font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground/80">
                {s.source}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal className="mt-3">
          <p className="text-xs italic text-muted-foreground/70">
            Numbers above are real and dated. We believe sources belong next to statistics.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
