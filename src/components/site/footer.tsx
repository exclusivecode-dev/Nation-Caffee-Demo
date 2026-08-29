"use client";

import { Instagram, Facebook, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { ConceptNote } from "@/components/site/concept-note";
import { navigation, openingHours, location, contact, socials, siteSettings } from "@/content/site";
import { useLang } from "@/lib/lang-context";
import { trackEvent } from "@/lib/analytics";

/**
 * Footer — dark, warm, useful, bilingual. Navigation, contact, hours,
 * legal and the concept disclosure all live here. Sits at the bottom on
 * short pages via the page shell (min-h-screen flex-col + mt-auto).
 */
export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative mt-auto bg-espresso text-cream">
      <div className="container-x relative z-10 py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <p className="font-display text-3xl tracking-tight">Coffee Nation</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/60">
              {t.footer.aboutLine}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map((s) => {
                const Icon = s.id === "instagram" ? Instagram : Facebook;
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteSettings.name} on ${s.label} (${s.handle})`}
                    onClick={() => trackEvent("social_click", { network: s.id })}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-caramel hover:bg-caramel/15 hover:text-caramel"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                );
              })}
            </div>
            <div className="mt-6">
              <ConceptNote />
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <p className="kicker text-caramel">{t.footer.explore}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="link-underline text-cream/75 hover:text-cream"
                  >
                    {t.nav.labels[item.id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hours */}
          <div>
            <p className="kicker text-caramel">{t.footer.hours}</p>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              {openingHours.map((h) => (
                <li key={h.days} className="flex flex-col">
                  <span className="inline-flex items-center gap-2 text-cream/50">
                    <Clock className="h-3.5 w-3.5" aria-hidden />
                    {t.visit.days[h.days]}
                  </span>
                  <span className="mt-0.5 font-mono text-[0.8125rem]">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="kicker text-caramel">{t.footer.findUs}</p>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cream/40" aria-hidden />
                <span>
                  {location.street}, {location.city}
                  <br />
                  <span className="text-cream/50">{t.visit.transitNote(location.transit)}</span>
                </span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cream/40" aria-hidden />
                <a href={contact.phoneHref} className="link-underline hover:text-cream">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={location.links.yandex}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("map_click", { source: "footer" })}
                  className="inline-flex items-center gap-1 text-caramel hover:text-caramel-soft"
                >
                  {t.footer.yandexLink}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal strip */}
        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteSettings.legalName}. {t.footer.conceptShort}
          </p>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em]">
            {t.footer.builtLine}
          </p>
        </div>
        {/* Colophon — the honest small print of a design concept */}
        <p className="mt-3 text-[0.6875rem] leading-relaxed text-cream/30">
          {t.footer.colophon}
        </p>
      </div>
    </footer>
  );
}
