"use client";

import Image from "next/image";
import { BookOpen, Leaf, Laptop, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
import { images } from "@/content/images";
import { siteSettings } from "@/content/site";

/**
 * The Space — sell the feeling of the room, not the furniture.
 * Editorial collage + four mood notes. All imagery is concept imagery
 * awaiting the client's own photography (disclosed in the footer dialog).
 */
export function SpaceSection() {
  return (
    <section
      id="space"
      aria-labelledby="space-title"
      className="section-pad scroll-mt-20 border-y border-sand/80 bg-parchment/70"
    >
      <div className="container-x">
        <SectionHeading
          index="05"
          kicker="The Space"
          title={
            <span id="space-title">
              A room that lets you{" "}
              <em className="font-light italic text-terracotta">stay</em>.
            </span>
          }
          lede="Wooden tables under big light, bookshelves that actually get read, plants that clearly belong to someone. People come to drink well — and stay to think, talk, study or do absolutely nothing."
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
              “{siteSettings.brandSelfDescription}”
            </p>
            <footer className="kicker mt-4 text-terracotta">
              — how the team describes the place on Instagram
            </footer>
          </blockquote>
        </Reveal>

        {/* Mood notes */}
        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: BookOpen,
              title: "Read something",
              body: "Shelves of books by the wall — bring yours back, swap one, or lose an afternoon in someone else's.",
            },
            {
              icon: Laptop,
              title: "Work calmly",
              body: "Tables that welcome laptops, sockets within reach, and coffee refills that understand deadlines.",
            },
            {
              icon: Leaf,
              title: "Sit with plants",
              body: "Greenery everywhere the light lands. It changes the acoustics of a room, honestly.",
            },
            {
              icon: HeartHandshake,
              title: "Talk to strangers",
              body: "The counter is close to the tables. Coffee questions get real answers, and answers become conversations.",
            },
          ].map((n) => {
            const Icon = n.icon;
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
