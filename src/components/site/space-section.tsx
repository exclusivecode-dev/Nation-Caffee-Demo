"use client";

import Image from "next/image";
import { BookOpen, Leaf, Laptop, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
import { photos } from "@/content/images";
import { siteSettings } from "@/content/site";
import { useLang } from "@/lib/lang-context";
import { cn } from "@/lib/utils";

/**
 * The Space — sell the feeling of the room, not the furniture.
 * An asymmetric editorial gallery of four real portrait stills (shot
 * inside the café), staggered with varied offsets and near-native sizes,
 * each with a tiny mono caption stating exactly what it shows. The quote
 * is the brand's own Instagram self-description. Bilingual.
 */

export function SpaceSection() {
  const { t, lang } = useLang();

  const quote =
    lang === "ru"
      ? "«Твоё идеальное место для экспериментов и наслаждения кофе»"
      : `“${siteSettings.brandSelfDescription}”`;

  const moodIcons = [BookOpen, Laptop, Leaf, HeartHandshake];

  return (
    <section
      id="space"
      aria-labelledby="space-title"
      className="section-pad scroll-mt-20 border-y border-sand/80 bg-parchment/70"
    >
      <div className="container-x">
        <SectionHeading
          index="06"
          kicker={t.space.kicker}
          title={
            <span id="space-title">
              {t.space.titlePre}
              <em className="font-light italic text-terracotta">{t.space.titleEm}</em>
              {t.space.titlePost}
            </span>
          }
          lede={t.space.lede}
        />

        {/* Asymmetric still-life gallery — real photographs, near-native size */}
        <div className="mt-14 grid grid-cols-2 items-start gap-3 sm:gap-4 md:grid-cols-12 md:gap-6">
          {/* Tall anchor — the bookshelf wall */}
          <Reveal className="col-span-2 md:col-span-4">
            <StillFrame
              photo={photos.stillShelves}
              aspect="aspect-[9/16]"
              sizes="(min-width: 768px) 345px, calc(100vw - 2.5rem)"
            />
          </Reveal>

          {/* Staggered middle — pushed down for rhythm */}
          <Reveal delay={0.08} className="mt-8 md:col-span-4 md:col-start-6 md:mt-16">
            <StillFrame
              photo={photos.stillTable}
              aspect="aspect-[3/4]"
              sizes="(min-width: 768px) 345px, 45vw"
            />
          </Reveal>

          {/* Small right column — pushed further down */}
          <Reveal delay={0.12} className="mt-8 md:col-span-3 md:col-start-10 md:mt-32">
            <StillFrame
              photo={photos.stillSofa}
              aspect="aspect-[3/4]"
              sizes="(min-width: 768px) 250px, 45vw"
            />
          </Reveal>

          {/* Fourth still — hangs under the middle, slightly offset */}
          <Reveal delay={0.16} className="col-span-2 mt-8 md:col-span-3 md:col-start-7 md:row-start-2 md:mt-0">
            <StillFrame
              photo={photos.stillArchway}
              aspect="aspect-[16/10] md:aspect-[3/4]"
              sizes="(min-width: 768px) 250px, calc(100vw - 2.5rem)"
            />
          </Reveal>
        </div>

        {/* Self-description quote — the brand's own words */}
        <Reveal className="mt-12">
          <blockquote className="mx-auto max-w-3xl text-center">
            <p className="font-display text-2xl italic leading-snug text-espresso sm:text-3xl">
              {quote}
            </p>
            <footer className="kicker mt-4 text-terracotta">{t.space.quoteSource}</footer>
          </blockquote>
        </Reveal>

        {/* Mood notes */}
        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.space.moods.map((n, i) => {
            const Icon = moodIcons[i] ?? BookOpen;
            return (
              <StaggerItem
                key={n.title}
                className="rounded-lg border border-sand bg-card p-5 transition-shadow duration-500 hover:shadow-[0_10px_30px_rgba(33,23,17,0.08)]"
              >
                <Icon className="h-5 w-5 text-caramel" aria-hidden />
                <h3 className="mt-3 font-display text-lg text-espresso">{n.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{n.body}</p>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

/**
 * One editorial frame: rounded ring, quiet shadow, near-native portrait
 * display, mono caption lifted verbatim from the photo's real subject.
 */
function StillFrame({
  photo,
  aspect,
  sizes,
  className,
}: {
  photo: (typeof photos)[keyof typeof photos];
  aspect: string;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div
        className={cn(
          "relative overflow-hidden rounded-xl bg-sand/40 shadow-[0_10px_30px_rgba(33,23,17,0.08)] ring-1 ring-espresso/10",
          aspect
        )}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="object-cover"
          loading="lazy"
        />
      </div>
      <figcaption className="mt-2.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-espresso/55">
        {photo.subject}
      </figcaption>
    </figure>
  );
}
