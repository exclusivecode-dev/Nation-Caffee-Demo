"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin, Phone, FlaskConical } from "lucide-react";
import { contact } from "@/content/site";
import { useLang } from "@/lib/lang-context";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Mobile quick-action bar — thumb-reachable call / map / quiz actions,
 * shown only below `lg` and only after the hero scrolls away.
 *
 * The "Find your cup" primary action hides while the quiz or a form is
 * on screen (it would be redundant there), leaving call + map.
 * Respects the iOS safe area; hidden in print.
 */
export function MobileActionBar() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [pastHero, setPastHero] = useState(false);
  const [primaryRelevant, setPrimaryRelevant] = useState(true);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Retire the quiz CTA while #find-your-cup / #contact / #wholesale are in view.
  useEffect(() => {
    const ids = ["find-your-cup", "contact", "wholesale"];
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setPrimaryRelevant(visible.size === 0);
      },
      { rootMargin: "-10% 0px -10% 0px" }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const showPrimary = pastHero && primaryRelevant;

  return (
    <AnimatePresence>
      {pastHero && (
        <motion.nav
          aria-label={t.mobileBar.label}
          initial={reduce ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-sand/80 bg-cream/92 backdrop-blur-md lg:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          data-noprint
        >
          <div className="flex items-center gap-2 px-4 py-2.5">
            <AnimatePresence mode="popLayout" initial={false}>
              {showPrimary && (
                <motion.a
                  key="quiz-cta"
                  href="#find-your-cup"
                  initial={reduce ? false : { opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={reduce ? undefined : { opacity: 0, width: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => trackEvent("menu_view", { section: "mobile-bar-quiz" })}
                  className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-terracotta px-5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta/90"
                >
                  <FlaskConical className="h-4 w-4 shrink-0" aria-hidden />
                  <span className="truncate">{t.mobileBar.findCup}</span>
                </motion.a>
              )}
            </AnimatePresence>

            <a
              href={contact.phoneHref}
              aria-label={t.mobileBar.call}
              onClick={() => trackEvent("contact_click", { source: "mobile-bar" })}
              className={cn(
                "flex h-11 items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:bg-sand/60",
                showPrimary ? "w-11 shrink-0" : "min-w-0 flex-1 gap-2 px-5"
              )}
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden />
              {!showPrimary && (
                <span className="truncate text-sm font-semibold">{t.mobileBar.call}</span>
              )}
            </a>

            <a
              href="#visit"
              aria-label={t.mobileBar.map}
              onClick={() => trackEvent("map_click", { source: "mobile-bar" })}
              className={cn(
                "flex h-11 items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:bg-sand/60",
                showPrimary ? "w-11 shrink-0 px-0" : "min-w-0 flex-1 gap-2 px-5"
              )}
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden />
              {!showPrimary && (
                <span className="truncate text-sm font-semibold">{t.mobileBar.map}</span>
              )}
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
