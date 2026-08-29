"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLang } from "@/lib/lang-context";
import { cn } from "@/lib/utils";

/**
 * Floating back-to-top button — appears after the hero, respects motion
 * prefs. Sits above the mobile action bar on small screens (the bar has
 * its own safe-area-aware height).
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const { t } = useLang();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label={t.a11y.backToTop}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: reduce ? "auto" : "smooth",
            })
          }
          initial={reduce ? false : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full lg:bottom-5",
            "border border-cream/15 bg-espresso/90 text-cream shadow-[0_8px_30px_rgba(20,12,6,0.35)]",
            "backdrop-blur transition-colors hover:border-caramel/60 hover:bg-espresso",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
          )}
        >
          <ArrowUp className="h-4.5 w-4.5" aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
