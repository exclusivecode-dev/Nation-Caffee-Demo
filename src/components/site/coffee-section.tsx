"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/site/motion";
import {
  menuCategories,
  menuFilters,
  menuItems,
  menuPriceNote,
  formatPrice,
  type MenuFilterId,
} from "@/content/menu";
import { siteSettings } from "@/content/site";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

/**
 * The Coffee — an editorial menu board.
 * Filters actually filter; the price column renders "ask in store" for
 * anything unverified; every item carries an honest data badge.
 */
export function CoffeeSection() {
  const [filter, setFilter] = useState<MenuFilterId>("all");
  const reduce = useReducedMotion();

  const visible = useMemo(
    () => (filter === "all" ? menuItems : menuItems.filter((i) => i.category === filter)),
    [filter]
  );

  const activeCategory = menuCategories.find((c) => c.id === filter);

  return (
    <section id="coffee" aria-labelledby="coffee-title" className="section-pad scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          index="01"
          kicker="The Coffee"
          title={
            <span id="coffee-title">
              Start with the <em className="font-light italic text-terracotta">cup</em>.
            </span>
          }
          lede="Espresso classics, slow filter methods, cold builds and one citrus signature the regulars keep coming back for. This is the board, more or less as it hangs behind the bar."
        />

        {/* Filters — they really filter */}
        <StaggerGroup
          className="mt-10 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Menu categories"
        >
          {menuFilters.map((f) => {
            const isActive = filter === f.id;
            const count = f.id === "all" ? menuItems.length : menuItems.filter((i) => i.category === f.id).length;
            return (
              <StaggerItem key={f.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(f.id);
                    trackEvent("menu_filter", { filter: f.id });
                  }}
                  className={cn(
                    "group rounded-full border px-4 py-2 text-[0.8125rem] font-medium tracking-wide transition-all duration-300",
                    isActive
                      ? "border-espresso bg-espresso text-cream shadow-sm"
                      : "border-sand-deep/50 bg-transparent text-espresso/70 hover:border-espresso/40 hover:text-espresso"
                  )}
                >
                  {f.label}
                  <span
                    className={cn(
                      "ml-2 font-mono text-[0.625rem]",
                      isActive ? "text-caramel" : "text-espresso/40"
                    )}
                  >
                    {count}
                  </span>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Category blurb */}
        <div className="mt-4 min-h-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={filter}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-sm italic text-muted-foreground"
            >
              {activeCategory
                ? activeCategory.blurb
                : "The full board — pick a mood on the left if you already have one."}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Menu board */}
        <div className="mt-6 rounded-lg border border-sand bg-card px-5 py-2 shadow-[0_1px_0_rgba(33,23,17,0.04)] sm:px-8">
          <AnimatePresence mode="wait">
            <motion.ul
              key={filter}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="divide-y divide-sand/70"
              aria-live="polite"
            >
              {visible.map((item) => (
                <li
                  key={item.id}
                  className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-6"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-lg text-espresso sm:text-xl">
                        {item.name}
                      </h3>
                      {item.volume && (
                        <span className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground">
                          {item.volume}
                        </span>
                      )}
                      {item.signature && (
                        <span className="rounded-full bg-terracotta/10 px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-terracotta">
                          Signature
                        </span>
                      )}
                      {item.badges?.includes("verified listing") && (
                        <span
                          className="hidden items-center gap-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-sage sm:inline-flex"
                          title="Name, size and price confirmed in public listings (2024–2025)"
                        >
                          <BadgeCheck className="h-3 w-3" aria-hidden />
                          verified listing
                        </span>
                      )}
                    </div>
                    <p className="mt-1 max-w-lg text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-end sm:justify-end">
                    <span
                      className={cn(
                        "font-mono text-sm tracking-wide",
                        item.priceUzs === undefined && "text-muted-foreground/70"
                      )}
                    >
                      {formatPrice(item.priceUzs)}
                    </span>
                  </div>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>

          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Nothing on this shelf yet — try another category.
            </p>
          )}
        </div>

        <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted-foreground/80">
          {menuPriceNote} {siteSettings.priceDisclaimer}
        </p>
      </div>
    </section>
  );
}
