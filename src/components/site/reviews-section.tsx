"use client";

import { Star, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { REVIEWS, GOOGLE_MAPS_URL } from "@/content/reviews";
import { useLang } from "@/lib/lang-context";

/**
 * Reviews — real words from the café's Google Maps listing.
 * Deliberately quiet: typographic blocks on paper, no scores, no
 * aggregate claims, no marketing gloss. The quotes speak for themselves.
 */
export function ReviewsSection() {
  const { t } = useLang();

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative overflow-hidden bg-paper py-24 sm:py-32"
    >
      <div className="container-x">
        <SectionHeading
          index="07"
          kicker={t.reviews.kicker}
          title={
            <span id="reviews-title">
              {t.reviews.titlePre}
              <em className="font-light italic text-terracotta">
                {t.reviews.titleEm}
              </em>
              {t.reviews.titlePost}
            </span>
          }
          lede={t.reviews.lede}
        />

        <div className="mt-14 columns-1 gap-x-10 sm:columns-2 lg:columns-3" lang="en">
          {REVIEWS.map((review, i) => (
            <Reveal
              key={review.id}
              delay={Math.min(i, 5) * 0.04}
              className="mb-10 break-inside-avoid"
            >
              <figure className="border-l-2 border-caramel/50 pl-5">
                <div
                  className="flex items-center gap-0.5"
                  role="img"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, s) => (
                    <Star
                      key={s}
                      aria-hidden
                      className="h-3.5 w-3.5 fill-caramel text-caramel"
                    />
                  ))}
                </div>
                <blockquote className="mt-3 font-display text-[0.9375rem] leading-relaxed text-espresso/90">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-espresso/55">
                  {review.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-espresso/10 pt-6 text-sm">
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-espresso/50">
            {t.reviews.sourceLabel}
          </span>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-espresso/80 underline decoration-caramel/60 decoration-2 underline-offset-4 transition-colors hover:text-terracotta"
          >
            {t.reviews.viewOnGoogle}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
