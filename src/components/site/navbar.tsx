"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { navigation, primaryNavigation, contact } from "@/content/site";
import { useLang } from "@/lib/lang-context";
import type { Lang } from "@/content/i18n";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

/**
 * Sticky navigation: transparent over the dark hero, then settles on a
 * cream surface with a hairline border. Active section is tracked with
 * IntersectionObserver (scroll-spy) — no dead highlights.
 * Carries the EN/РУ language switcher, fully bilingual.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const { t, lang, setLang } = useLang();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = primaryNavigation.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-sand/70 bg-cream/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex items-baseline gap-2 whitespace-nowrap"
          aria-label={`${t.docTitle.split("—")[0].trim()} — home`}
        >
          <span
            className={cn(
              "font-display text-xl font-semibold tracking-tight transition-colors duration-500",
              solid ? "text-espresso" : "text-cream"
            )}
          >
            Coffee Nation
          </span>
          <span
            className={cn(
              "hidden font-mono text-[0.6rem] uppercase tracking-[0.3em] transition-colors duration-500 min-[1536px]:inline",
              solid ? "text-terracotta" : "text-caramel"
            )}
          >
            Tashkent
          </span>
        </Link>

        {/* Desktop nav — EN only: RU labels are ~35% wider and the
            fixed-width container cannot fit them; RU/UZ use the sheet */}
        <nav
          aria-label="Primary"
          className={cn("hidden items-center gap-1", lang === "en" && "min-[1360px]:flex")}
        >
          {primaryNavigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => trackEvent("menu_view", { section: item.id })}
              className={cn(
                "relative whitespace-nowrap rounded-full px-2.5 py-2 text-[0.8125rem] font-medium tracking-wide transition-colors duration-300",
                solid
                  ? "text-espresso/75 hover:bg-sand/60 hover:text-espresso"
                  : "text-cream/80 hover:bg-cream/10 hover:text-cream",
                active === item.id && (solid ? "text-espresso" : "text-cream")
              )}
            >
              {t.nav.labels[item.id]}
              {active === item.id && (
                <motion.span
                  layoutId="nav-dot"
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px",
                    solid ? "bg-terracotta" : "bg-caramel"
                  )}
                  transition={reduce ? undefined : { type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher
            lang={lang}
            setLang={setLang}
            solid={solid}
            className="hidden sm:flex"
          />

          <a
            href={contact.phoneHref}
            className={cn(
              "hidden h-10 w-10 items-center justify-center rounded-full border transition-colors md:flex",
              solid
                ? "border-sand-deep/60 text-espresso hover:bg-sand/60"
                : "border-cream/25 text-cream hover:bg-cream/10"
            )}
            aria-label={t.nav.callAria(contact.phoneDisplay)}
          >
            <Phone className="h-4 w-4" aria-hidden />
          </a>
          <Button
            asChild
            className={cn(
              "hidden h-10 rounded-full px-5 text-[0.8125rem] font-semibold tracking-wide sm:inline-flex",
              solid
                ? "bg-espresso text-cream hover:bg-roast"
                : "bg-cream text-espresso hover:bg-caramel-soft"
            )}
          >
            <a href="#visit">{t.nav.planVisit}</a>
          </Button>

          {/* Mobile trigger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label={t.nav.menuOpenAria}
                className={cn(
                  "h-10 w-10 rounded-full",
                  lang === "en" && "min-[1360px]:hidden",
                  solid
                    ? "border-sand-deep/60 text-espresso hover:bg-sand/60"
                    : "border-cream/25 bg-transparent text-cream hover:bg-cream/10 hover:text-cream"
                )}
              >
                <Menu className="h-5 w-5" aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-full max-w-sm flex-col border-sand bg-cream p-0"
            >
              <SheetHeader className="border-b border-sand px-6 py-5 text-left">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <SheetTitle className="font-display text-xl text-espresso">
                      Coffee Nation
                    </SheetTitle>
                    <p className="kicker mt-1 text-terracotta">{t.nav.sheetTagline}</p>
                  </div>
                  <LanguageSwitcher
                    lang={lang}
                    setLang={setLang}
                    solid
                    className="flex"
                  />
                </div>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-4">
                <ul className="space-y-1">
                  {navigation.map((item, i) => (
                    <li key={item.id}>
                      <SheetClose asChild>
                        <a
                          href={`#${item.id}`}
                          className="group flex items-baseline gap-4 rounded-lg px-2 py-3 transition-colors hover:bg-sand/50"
                        >
                          <span className="font-mono text-[0.65rem] text-terracotta">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display text-2xl text-espresso">
                            {t.nav.labels[item.id]}
                          </span>
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="border-t border-sand px-6 py-5">
                <Button asChild className="h-11 w-full rounded-full bg-espresso text-cream hover:bg-roast">
                  <a href="#visit" onClick={() => setOpen(false)}>
                    {t.nav.planVisit}
                  </a>
                </Button>
                <p className="mt-4 text-center text-sm text-muted-foreground">
                  {contact.phoneDisplay} · {t.nav.phoneNote}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Reading progress — a quiet caramel thread under the header */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-terracotta via-caramel to-caramel-soft"
        style={reduce ? undefined : { scaleX: progress }}
      />
    </header>
  );
}

/**
 * EN / РУ segmented switcher. Two real buttons (not a select) so the
 * current language is always visible and one tap switches.
 */
function LanguageSwitcher({
  lang,
  setLang,
  solid,
  className,
}: {
  lang: string;
  setLang: (l: Lang) => void;
  solid: boolean;
  className?: string;
}) {
  const { t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.langSwitch.label}
      className={cn(
        "rounded-full border p-0.5",
        solid ? "border-sand-deep/60 bg-cream/60" : "border-cream/25 bg-cream/5",
        className
      )}
    >
      {(["en", "ru", "uz"] as const).map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            type="button"
            aria-pressed={active}
            onClick={() => {
              setLang(l);
              trackEvent("language_switch", { lang: l });
            }}
            className={cn(
              "rounded-full px-1.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.08em] transition-all duration-300",
              active
                ? solid
                  ? "bg-espresso text-cream"
                  : "bg-cream text-espresso"
                : solid
                  ? "text-espresso/55 hover:text-espresso"
                  : "text-cream/60 hover:text-cream"
            )}
          >
            {t.langSwitch[l]}
          </button>
        );
      })}
    </div>
  );
}
