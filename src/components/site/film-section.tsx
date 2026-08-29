"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { videos } from "@/content/images";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { useLang } from "@/lib/lang-context";

/**
 * Film — three short takes filmed inside the café, played BY the scroll.
 * ─────────────────────────────────────────────────────────────────────
 * Craft (the pour) → room (the shelves) → atmosphere (the corner sofa).
 *
 * Mechanics: a tall runway (~320vh) parks a portrait frame on screen;
 * global scroll progress is mapped onto each clip's currentTime, so the
 * film advances with the visitor's thumb/wheel and scrubs backwards
 * just as honestly. Updates run imperatively inside one rAF loop —
 * React state changes only when the active chapter changes.
 *
 * Fallbacks, on purpose:
 *  - prefers-reduced-motion → a quiet triptych of stills, no pinning.
 *  - No JS / no video → the poster <Image> sits under every clip.
 *  - The runway is finite — the animation never traps the visitor.
 */

const CLIPS = [videos.craftPour, videos.roomShelves, videos.roomLounge] as const;
const N = CLIPS.length;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function FilmSection() {
  const { t } = useLang();
  const reduce = useReducedMotion();

  const runwayRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const endNoteRef = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;

    const runway = runwayRef.current;
    if (!runway) return;

    let raf = 0;
    let inView = false;
    let activeIdx = -1;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView) return;

      const rect = runway.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = rect.height - vh;
      const p = clamp01(-rect.top / (total || 1));

      // global progress → chapter + local progress inside the chapter
      const seg = Math.min(N - 1, Math.floor(p * N));
      const lp = clamp01(p * N - seg);
      const clip = CLIPS[seg];

      // scrub the active clip; keep the others still
      const v = videoRefs.current[seg];
      if (v && clip.duration > 0) {
        const target = Math.min(clip.duration - 0.08, lp * clip.duration);
        if (Number.isFinite(target) && Math.abs(v.currentTime - target) > 0.033) {
          try {
            v.currentTime = target;
          } catch {
            /* metadata not ready yet — next frame will catch up */
          }
        }
        if (!v.paused) v.pause();
      }
      for (let i = 0; i < N; i++) {
        const other = videoRefs.current[i];
        if (other && i !== seg && !other.paused) other.pause();
      }

      // load the next clip a little before it is needed
      for (let i = 0; i < N; i++) {
        const el = videoRefs.current[i];
        if (el && el.preload !== "auto" && p > (i - 1) / N - 0.12) {
          el.preload = "auto";
          el.load();
        }
      }

      // progress hairline + release note — imperative, no re-renders
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${p})`;
      }
      if (endNoteRef.current) {
        const o = p > 0.92 ? (p - 0.92) / 0.08 : 0;
        endNoteRef.current.style.opacity = String(o);
        endNoteRef.current.style.transform = `translateY(${(1 - o) * 10}px)`;
      }

      if (seg !== activeIdx) {
        activeIdx = seg;
        setActive(seg);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: "80px" }
    );
    io.observe(runway);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      videoRefs.current.forEach((v) => v && v.pause());
    };
  }, [reduce]);

  const chapters = t.film.chapters;

  /* ── Reduced motion: honest triptych, no pinning, no scrubbing ── */
  if (reduce) {
    return (
      <section id="film" aria-labelledby="film-title" className="bg-espresso py-24 text-cream sm:py-32">
        <div className="container-x">
          <Heading />
          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            {CLIPS.map((clip, i) => (
              <Reveal key={clip.src} delay={i * 0.08}>
                <figure>
                  <div className="relative aspect-[9/16] overflow-hidden rounded-xl ring-1 ring-cream/15">
                    <Image
                      src={clip.poster}
                      alt={clip.alt}
                      fill
                      sizes="(min-width: 640px) 30vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-caramel">
                      {chapters[i]?.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-cream/75">
                      {chapters[i]?.caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-12 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-cream/40">
            {t.film.filmNote}
          </p>
        </div>
      </section>
    );
  }

  /* ── Full experience ── */
  return (
    <section id="film" aria-labelledby="film-title" className="bg-espresso text-cream">
      <Heading />

      {/* Runway — sticky stage inside a finite scroll length */}
      <div ref={runwayRef} className="relative h-[320vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden">
          {/* faint room-glow behind the frame */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-caramel/10 blur-3xl"
          />

          <div className="relative z-10 grid w-full max-w-5xl items-center gap-8 px-5 md:grid-cols-[auto_minmax(0,24rem)] md:gap-12">
            {/* The frame */}
            <div className="mx-auto h-[min(58svh,480px)] w-auto md:h-[min(70svh,600px)]">
              <div
                className="relative aspect-[9/16] h-full overflow-hidden rounded-2xl bg-[#1a120d] ring-1 ring-cream/20"
                role="img"
                aria-label={CLIPS[active].alt}
              >
                {CLIPS.map((clip, i) => (
                  <video
                    key={clip.src}
                    ref={(el) => {
                      videoRefs.current[i] = el;
                    }}
                    src={clip.src}
                    poster={clip.poster}
                    muted
                    playsInline
                    preload={i === 0 ? "auto" : "metadata"}
                    disablePictureInPicture
                    disableRemotePlayback
                    tabIndex={-1}
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
                    style={{ opacity: i === active ? 1 : 0 }}
                  />
                ))}
                {/* sound + source note, quietly on the frame */}
                <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-espresso/55 px-3 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-cream/80 backdrop-blur-sm">
                  {t.film.filmNote}
                </p>
                {/* subtle play cue — the film answers to scroll, not tap */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-espresso/55 backdrop-blur-sm"
                >
                  <Play className="h-3 w-3 fill-cream/80 text-cream/80" />
                </div>
              </div>
            </div>

            {/* The story column */}
            <div className="max-w-md md:max-w-none">
              <div className="h-px w-full overflow-hidden bg-cream/15">
                <span
                  ref={progressRef}
                  aria-hidden
                  className="block h-px w-full origin-left scale-x-0 bg-caramel"
                />
              </div>

              <ol className="mt-6 space-y-1" aria-label={t.film.kicker}>
                {chapters.map((ch, i) => (
                  <li
                    key={ch.label}
                    className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] transition-colors duration-300"
                    style={{ color: i === active ? "var(--caramel, #c08a4f)" : undefined }}
                    aria-current={i === active ? "step" : undefined}
                  >
                    <span className={i === active ? "text-caramel" : "text-cream/35"}>
                      {ch.label}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="relative mt-6 min-h-[7.5rem]">
                {chapters.map((ch, i) => (
                  <p
                    key={ch.label}
                    aria-hidden={i !== active}
                    className="font-display text-xl leading-snug text-cream/90 transition-all duration-500 sm:text-2xl"
                    style={{
                      opacity: i === active ? 1 : 0,
                      transform: i === active ? "translateY(0)" : "translateY(8px)",
                      position: i === active ? "relative" : "absolute",
                      inset: i === active ? undefined : 0,
                    }}
                  >
                    {ch.caption}
                  </p>
                ))}
              </div>

              <p
                ref={endNoteRef}
                className="mt-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-caramel opacity-0"
              >
                {t.film.endNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  function Heading() {
    return (
      <div className="container-x pb-4 pt-24 sm:pt-32">
        <SectionHeading
          index="05"
          kicker={t.film.kicker}
          tone="dark"
          title={
            <span id="film-title">
              {t.film.titlePre}
              <em className="font-light italic text-caramel">{t.film.titleEm}</em>
              {t.film.titlePost}
            </span>
          }
          lede={t.film.lede}
        />
        <p className="mt-3 flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-cream/45">
          <Play className="h-3 w-3" aria-hidden />
          {t.film.scrollHint}
        </p>
      </div>
    );
  }
}
