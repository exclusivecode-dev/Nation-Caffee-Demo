"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
import { storyChapters, storyValues, honestSignals } from "@/content/story";
import {
  ruStoryChapters,
  ruStoryValues,
  ruStorySignals,
} from "@/content/i18n-ru-content";
import { localize } from "@/content/i18n";
import { useLang } from "@/lib/lang-context";
import { cn } from "@/lib/utils";
import { photos } from "@/content/images";

/**
 * Story — a human, credible arc built only on verified facts, bilingual.
 * Chapters carry the timeline; values carry the character; signals carry
 * real, dated numbers (no invented awards or testimonials).
 */
export function StorySection() {
  const { t, lang } = useLang();

  const chapters = localize(lang, storyChapters, ruStoryChapters);
  const values =
    lang === "ru" ? ruStoryValues : storyValues.map((v) => ({ ...v }));
  const signals =
    lang === "ru" ? ruStorySignals : honestSignals.map((s) => ({ ...s }));

  return (
    <section id="story" aria-labelledby="story-title" className="section-pad scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          {/* Chapters */}
          <div>
            <SectionHeading
              index="08"
              kicker={t.story.kicker}
              title={
                <span id="story-title">
                  {t.story.titlePre}
                  <em className="font-light italic text-terracotta">{t.story.titleEm}</em>
                  {t.story.titlePost}
                </span>
              }
              lede={t.story.lede}
            />

            <ol className="mt-12 space-y-0 border-l border-sand">
              {chapters.map((c, i) => (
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
                  <p
                    className={cn(
                      "mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]",
                      // print-flavored detail: the opening chapter gets a drop cap
                      i === 0 && "drop-cap"
                    )}
                  >
                    {c.body}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Sticky side: a real cup from the room + values + signals */}
          <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <figure className="w-full max-w-[230px]">
                <div className="relative aspect-[215/280] overflow-hidden rounded-xl bg-sand/40 shadow-[0_10px_30px_rgba(33,23,17,0.08)] ring-1 ring-espresso/10">
                  <Image
                    src={photos.cupTiramisuBooks.src}
                    alt={photos.cupTiramisuBooks.alt}
                    fill
                    sizes="(min-width: 1024px) 230px, 60vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-espresso/55">
                  {photos.cupTiramisuBooks.subject}
                </figcaption>
              </figure>
            </Reveal>

            <StaggerGroup className="space-y-4">
              {values.map((v) => (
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
          {signals.map((s, i) => (
            <StaggerItem key={s.label}>
              <p className="font-display text-4xl text-espresso sm:text-5xl">
                {honestSignals[i].value}
              </p>
              <p className="mt-1 text-sm font-medium text-espresso/85">{s.label}</p>
              <p className="mt-1.5 font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground/80">
                {s.source}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal className="mt-3">
          <p className="text-xs italic text-muted-foreground/70">{t.story.signalsNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
