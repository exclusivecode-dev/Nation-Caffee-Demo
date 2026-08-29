"use client";

import Image from "next/image";
import { BookOpen, Leaf, Laptop, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
import { images } from "@/content/images";
import { siteSettings } from "@/content/site";
import { useLang } from "@/lib/lang-context";

/**
 * The Space — sell the feeling of the room, not the furniture.
 * Editorial collage + four mood notes, bilingual. The quote is the
 * brand's own Instagram self-description (RU original, shown in the
 * site's active language). All imagery is concept imagery awaiting the
 * client's own photography (disclosed in the footer dialog).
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
          index="05"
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

        {/* Collage */}
        <div className="mt-14 grid gap-4 sm:grid-cols-12">
          <Reveal className="sm:col-span-7">
            <figure className="img-frame aspect-[4/3] h-full shadow-[0_16px_50px_rgba(33,23,17,0.12)]">
              <Image
                src={images.spaceMain.src}
                alt={images.spaceMain.alt}
                width={images.spaceMain.width}
                height={images.spaceMain.height}
                sizes="(min-width: 640px) 58vw, 100vw"
                className="object-cover"
                loading="lazy"
              />
            </figure>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:col-span-5 sm:grid-cols-1">
            <Reveal delay={0.08}>
              <figure className="img-frame aspect-[4/3] sm:aspect-[16/9]">
                <Image
                  src={images.spaceDetail.src}
                  alt={images.spaceDetail.alt}
                  width={images.spaceDetail.width}
                  height={images.spaceDetail.height}
                  sizes="(min-width: 640px) 40vw, 45vw"
                  className="object-cover"
                  loading="lazy"
                />
              </figure>
            </Reveal>
            <Reveal delay={0.16}>
              <figure className="img-frame aspect-[4/3] sm:aspect-[16/9]">
                <Image
                  src={images.community.src}
                  alt={images.community.alt}
                  width={images.community.width}
                  height={images.community.height}
                  sizes="(min-width: 640px) 40vw, 45vw"
                  className="object-cover"
                  loading="lazy"
                />
              </figure>
            </Reveal>
          </div>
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
