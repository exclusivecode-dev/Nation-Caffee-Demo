"use client";

import { useEffect, useState } from "react";
import { MapPin, Phone, Clock, Navigation, Instagram, Facebook, Globe2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/motion";
import { OpenStatusPill } from "@/components/site/open-status-pill";
import { openingHours, location, contact, socials } from "@/content/site";
import { tashkentTime, tashkentDow } from "@/lib/cafe-status";
import { useLang } from "@/lib/lang-context";
import { trackEvent } from "@/lib/analytics";

/**
 * Visit — address, hours, phone, live local time, map. The map is an
 * OpenStreetMap embed (no API keys); if the iframe can't load, clear
 * external-link fallbacks stay available. Coordinates are approximate
 * (neighborhood level). Bilingual; clock chip refreshes every 30 s.
 */
export function VisitSection() {
  const { lat, lng } = location.coordinatesApprox;
  const bbox = `${lng - 0.006}%2C${lat - 0.0035}%2C${lng + 0.006}%2C${lat + 0.0035}`;
  const osmSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
  const { t } = useLang();
  // "Today" highlight from the real Tashkent clock — client-only so the
  // server and client render the same placeholder first.
  const [todayKey, setTodayKey] = useState<string | null>(null);
  useEffect(() => {
    const update = () => setTodayKey(tashkentDow() === 0 ? "Sunday" : "Monday — Saturday");
    update();
  }, []);

  return (
    <section id="visit" aria-labelledby="visit-title" className="section-pad scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          index="10"
          kicker={t.visit.kicker}
          title={
            <span id="visit-title">
              {t.visit.titlePre}
              <em className="font-light italic text-terracotta">{t.visit.titleEm}</em>
            </span>
          }
          lede={t.visit.lede}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Info card */}
          <Reveal className="flex flex-col gap-6 rounded-lg border border-sand bg-card p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-espresso">{t.visit.addressLabel}</h3>
                <p className="mt-1 text-[0.9375rem] text-muted-foreground">
                  {location.street}, {location.city}, {location.country}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground/80">{t.visit.transitNote(location.transit)}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={location.links.yandex}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("map_click", { source: "visit-yandex" })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-roast"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden />
                    Yandex Maps
                  </a>
                  <a
                    href={location.links.google}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("map_click", { source: "visit-google" })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-sand-deep/60 px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:bg-sand/60"
                  >
                    Google Maps
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-sand/80 pt-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-caramel/15 text-clay">
                <Clock className="h-5 w-5" aria-hidden />
              </span>
              <div className="w-full">
                <h3 className="text-sm font-semibold text-espresso">{t.visit.hoursLabel}</h3>
                <dl className="mt-2 space-y-1.5">
                  {openingHours.map((h) => {
                    const isToday = todayKey === h.days;
                    return (
                      <div
                        key={h.days}
                        className={cn(
                          "flex items-baseline justify-between gap-4 rounded-md px-2 py-1.5 text-sm transition-colors duration-500",
                          isToday ? "-mx-2 bg-sage-soft/60" : ""
                        )}
                      >
                        <dt className={cn("flex items-center gap-2", isToday ? "font-semibold text-espresso" : "text-muted-foreground")}>
                          {t.visit.days[h.days]}
                          {isToday && (
                            <span className="rounded-full bg-sage/15 px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-sage">
                              {t.visit.todayChip}
                            </span>
                          )}
                        </dt>
                        <dd className={cn("font-mono text-[0.8125rem]", isToday ? "font-semibold text-espresso" : "text-espresso/80")}>
                          {h.time}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <OpenStatusPill tone="light" />
                  <TashkentClock />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-sand/80 pt-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage">
                <Phone className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-espresso">{t.visit.callUs}</h3>
                <a
                  href={contact.phoneHref}
                  className="mt-1 block font-mono text-[0.9375rem] text-espresso underline-offset-4 hover:underline"
                >
                  {contact.phoneDisplay}
                </a>
                <p className="mt-1 text-xs text-muted-foreground/80">{t.forms.responseNote}</p>
                <div className="mt-3 flex gap-2">
                  {socials.map((s) => {
                    const Icon = s.id === "instagram" ? Instagram : Facebook;
                    return (
                      <a
                        key={s.id}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.label}: ${s.handle}`}
                        onClick={() => trackEvent("social_click", { network: s.id, source: "visit" })}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-sand-deep/50 text-espresso/70 transition-colors hover:border-caramel hover:text-caramel"
                      >
                        <Icon className="h-4 w-4" aria-hidden />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={0.08} className="relative min-h-[22rem] overflow-hidden rounded-lg border border-sand bg-sand/40">
            <iframe
              title={`Map: Coffee Nation, ${location.full}`}
              src={osmSrc}
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/60 to-transparent p-4">
              <p className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-espresso/85 px-4 py-2 text-xs font-medium text-cream backdrop-blur">
                <MapPin className="h-3.5 w-3.5 text-caramel" aria-hidden />
                {location.street} · {location.district}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Live wall-clock chip for Tashkent (the café's actual timezone).
 * Updates every 30 s; hydration-safe placeholder until mounted.
 */
function TashkentClock() {
  const { t } = useLang();
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const { hh, mm } = tashkentTime();
      setTime(`${hh}:${mm}`);
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!time) {
    return <span className="inline-flex items-center gap-1.5 opacity-0" aria-hidden>···</span>;
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground"
      title="Asia/Tashkent (UTC+5)"
    >
      <Globe2 className="h-3.5 w-3.5 text-sage" aria-hidden />
      {t.visit.localTimeLabel} · {time}
    </span>
  );
}
