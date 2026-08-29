"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, FlaskConical, MessageCircle, Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SectionHeading } from "@/components/site/section-heading";
import { SaveButton } from "@/components/site/save-button";
import { StaggerGroup, StaggerItem } from "@/components/site/motion";
import {
  menuItems,
  menuCategories,
  menuFilters,
  type MenuFilterId,
} from "@/content/menu";
import { ruMenuItems } from "@/content/i18n-ru-content";
import { localize } from "@/content/i18n";
import { photos } from "@/content/images";
import { useLang } from "@/lib/lang-context";
import { prefillContact } from "@/lib/contact-bus";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

/**
 * The Coffee — an editorial menu board, bilingual and searchable.
 * Filters actually filter; search really searches; the price column
 * renders "ask in store" for anything unverified; every item carries an
 * honest data badge and opens a detail dialog with real CTAs.
 */
export function CoffeeSection() {
  const [filter, setFilter] = useState<MenuFilterId>("all");
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();
  const { t, lang } = useLang();

  /** Localized copy; prices/badges/ids stay sourced from the EN data file. */
  const items = useMemo(() => localize(lang, menuItems, ruMenuItems), [lang]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      const inCategory = filter === "all" || i.category === filter;
      if (!inCategory) return false;
      if (!q) return true;
      return (
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
      );
    });
  }, [items, filter, query]);

  const searching = query.trim().length > 0;

  /** Category blurb / live result count for the row under the filters. */
  const blurb = searching
    ? t.coffee.resultsFound(visible.length)
    : t.coffee.blurbs[filter];

  return (
    <section id="coffee" aria-labelledby="coffee-title" className="section-pad scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          index="01"
          kicker={t.coffee.kicker}
          title={
            <span id="coffee-title">
              {t.coffee.titlePre}
              <em className="font-light italic text-terracotta">{t.coffee.titleEm}</em>
              {t.coffee.titlePost}
            </span>
          }
          lede={t.coffee.lede}
        />

        {/* Filters — they really filter */}
        <StaggerGroup
          className="mt-10 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Menu categories"
        >
          {menuFilters.map((f) => {
            const isActive = filter === f.id;
            const count = f.id === "all" ? items.length : items.filter((i) => i.category === f.id).length;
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
                    "group rounded-full border px-4 py-2 text-[0.8125rem] font-medium tracking-wide transition-all duration-300 active:scale-[0.97]",
                    isActive
                      ? "border-espresso bg-espresso text-cream shadow-sm"
                      : "border-sand-deep/50 bg-transparent text-espresso/70 hover:border-espresso/40 hover:text-espresso"
                  )}
                >
                  {t.coffee.filters[f.id]}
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

        {/* Search — real text matching over the board */}
        <div className="mt-5 flex sm:max-w-xs">
          <div className="relative w-full">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/40"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setQuery("")}
              placeholder={t.coffee.searchPlaceholder}
              aria-label={t.coffee.searchLabel}
              className="h-10 w-full rounded-full border border-sand-deep/50 bg-cream/60 pl-10 pr-9 text-sm text-espresso placeholder:text-muted-foreground/70 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/70"
            />
            {searching && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={t.coffee.clearSearch}
                className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-espresso/50 transition-colors hover:bg-sand/60 hover:text-espresso"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            )}
          </div>
        </div>

        {/* Category blurb / result count */}
        <div className="mt-4 min-h-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={blurb}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-sm italic text-muted-foreground"
            >
              {blurb}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Menu board */}
        <div className="mt-6 rounded-lg border border-sand bg-card px-3 py-2 shadow-[0_1px_0_rgba(33,23,17,0.04)] sm:px-6">
          <AnimatePresence mode="wait">
            <motion.ul
              key={`${filter}-${searching ? query : "all"}`}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="divide-y divide-sand/70"
              aria-live="polite"
            >
              {visible.map((item) => (
                <MenuRow
                  key={item.id}
                  item={item}
                  odd={visible.indexOf(item) % 2 === 1}
                />
              ))}
            </motion.ul>
          </AnimatePresence>

          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-muted-foreground">
              {searching ? t.coffee.emptyState : t.coffee.emptyFilter}
            </p>
          )}
        </div>

        <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted-foreground/80">
          {t.coffee.priceNote}
        </p>

        {/* Quiet proof strip — the real handwritten boards + a few cups.
            No heading (nothing in the dictionary asks for one): the
            captions are the photos' actual subjects, nothing invented. */}
        <div className="mt-16 border-t border-espresso/10 pt-8">
          <div className="flex flex-wrap items-end gap-x-5 gap-y-6 sm:gap-x-6">
            <StripFrame
              photo={photos.boardLeft}
              width="w-[150px] sm:w-[160px]"
              aspect="aspect-square"
              sizes="(min-width: 768px) 160px, 40vw"
            />
            <StripFrame
              photo={photos.boardRight}
              width="w-[150px] sm:w-[160px]"
              aspect="aspect-square"
              sizes="(min-width: 768px) 160px, 40vw"
            />

            <div aria-hidden className="hidden w-px self-stretch bg-espresso/10 sm:block" />

            <StripFrame
              photo={photos.glassLatte}
              width="w-[140px]"
              aspect="aspect-[215/280]"
              sizes="(min-width: 768px) 140px, 40vw"
            />
            <StripFrame
              photo={photos.cappuccinoMacaron}
              width="w-[140px]"
              aspect="aspect-[215/280]"
              sizes="(min-width: 768px) 140px, 40vw"
            />
            <StripFrame
              photo={photos.icedLatteTerrace}
              width="w-[140px]"
              aspect="aspect-[215/280]"
              sizes="(min-width: 768px) 140px, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * One small frame in the proof strip: near-native display, hairline ring,
 * mono caption lifted verbatim from the photo's real subject.
 */
function StripFrame({
  photo,
  width,
  aspect,
  sizes,
}: {
  photo: (typeof photos)[keyof typeof photos];
  width: string;
  aspect: string;
  sizes: string;
}) {
  return (
    <figure className={width}>
      <div
        className={cn(
          "relative overflow-hidden rounded-xl bg-sand/40 ring-1 ring-espresso/10",
          aspect
        )}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="object-cover"
          loading="lazy"
        />
      </div>
      <figcaption className="mt-2 font-mono text-[0.5625rem] uppercase leading-relaxed tracking-[0.14em] text-espresso/50">
        {photo.subject}
      </figcaption>
    </figure>
  );
}

/**
 * One board row: a keyboard-focusable button (opens the detail dialog)
 * with the classic dotted-leader price layout.
 */
function MenuRow({
  item,
  odd,
}: {
  item: (typeof menuItems)[number];
  odd: boolean;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const category = menuCategories.find((c) => c.id === item.category);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <li id={`menu-row-${item.id}`} className={cn("group relative scroll-mt-32", odd && "bg-parchment/40")}>
        <DialogTrigger asChild>
          <button
            type="button"
            className="block w-full rounded-md px-2 py-4 text-left transition-colors duration-300 hover:bg-parchment/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel/70"
            aria-label={t.coffee.detailsAria(item.name)}
          >
            {/* hover accent — quiet caramel spine */}
            <span
              className="absolute inset-y-5 left-0 w-[3px] origin-top scale-y-0 rounded-full bg-caramel/70 transition-transform duration-300 group-hover:scale-y-100"
              aria-hidden
            />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 transition-[padding] duration-300 group-hover:sm:pl-4">
              <span className="font-display text-lg text-espresso transition-colors duration-300 group-hover:text-terracotta sm:text-xl">
                {item.name}
              </span>
              {item.volume && (
                <span className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground">
                  {item.volume}
                </span>
              )}
              {item.signature && (
                <span className="rounded-full bg-terracotta/10 px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-terracotta">
                  {t.coffee.signatureChip}
                </span>
              )}
              {/* dotted leader — the classic board look */}
              <span
                className="mx-1 hidden min-w-10 flex-1 border-b border-dotted border-sand-deep/70 transition-colors duration-300 group-hover:border-caramel/70 sm:block"
                aria-hidden
              />
              <PriceTag priceUzs={item.priceUzs} />
              {/* hover affordance — this row opens a detail dialog */}
              <span
                className="ml-1 hidden h-5 w-5 shrink-0 items-center justify-center rounded-full border border-caramel/60 text-caramel opacity-0 transition-all duration-300 delay-75 group-hover:opacity-100 sm:flex"
                aria-hidden
              >
                <Plus className="h-3 w-3" />
              </span>
            </div>
            <div className="mt-1 flex max-w-xl flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </span>
              {item.badges?.includes("verified listing") && (
                <span
                  className="inline-flex items-center gap-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-sage"
                  title={t.coffee.verifiedTitle}
                >
                  <BadgeCheck className="h-3 w-3" aria-hidden />
                  {t.coffee.verifiedBadge}
                </span>
              )}
            </div>
          </button>
        </DialogTrigger>
      </li>

      {/* Detail dialog — same content file, honest badges included */}
      <DialogContent className="border-sand bg-cream sm:max-w-md">
        <DialogHeader>
          <p className="kicker text-terracotta">
            {category ? t.coffee.filters[category.id as MenuFilterId] : ""}
          </p>
          <DialogTitle className="font-display text-3xl text-espresso">
            {item.name}
          </DialogTitle>
          <DialogDescription className="pt-1 text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-y border-sand/80 py-3">
            {item.volume && (
              <p className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground">
                {t.coffee.dialog.volumeLabel}: {item.volume}
              </p>
            )}
            <PriceTag priceUzs={item.priceUzs} className="text-base" />
          </div>

          {item.badges?.includes("verified listing") && (
            <p className="inline-flex items-center gap-1.5 text-[0.6875rem] leading-relaxed text-sage">
              <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {t.coffee.verifiedTitle}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              asChild
              className="h-10 rounded-full bg-espresso px-5 text-sm font-semibold text-cream hover:bg-roast"
            >
              <a
                href="#find-your-cup"
                onClick={() => {
                  setOpen(false);
                  trackEvent("menu_view", { section: "dialog-find-similar" });
                }}
              >
                <FlaskConical className="mr-1.5 h-4 w-4" aria-hidden />
                {t.coffee.dialog.findSimilar}
              </a>
            </Button>
            <Button
              variant="outline"
              className="h-10 rounded-full border-espresso/25 px-5 text-sm font-semibold text-espresso hover:bg-sand/60"
              onClick={() => {
                prefillContact({
                  topic: "shop",
                  message: t.coffee.dialog.askMessage(item.name),
                });
                setOpen(false);
                trackEvent("product_view", { product: item.id, source: "menu-dialog" });
              }}
            >
              <MessageCircle className="mr-1.5 h-4 w-4" aria-hidden />
              {t.coffee.dialog.askCta}
            </Button>
            <SaveButton kind="menu" id={item.id} name={item.name} />
          </div>

          <p className="rounded-md bg-parchment/70 px-3 py-2 text-[0.6875rem] leading-relaxed text-muted-foreground/80">
            {t.coffee.savedNote}
          </p>

          <p className="text-[0.6875rem] leading-relaxed text-muted-foreground/70">
            {t.coffee.priceNote}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Price — renders "ask in store" for anything without a verified price,
 * in the active language. Never invents a number.
 */
function PriceTag({
  priceUzs,
  className,
}: {
  priceUzs?: number;
  className?: string;
}) {
  const { t } = useLang();
  const label =
    priceUzs === undefined
      ? t.coffee.askInStore
      : t.coffee.priceK(Math.round(priceUzs / 1000));
  return (
    <span
      className={cn(
        "font-mono text-sm tracking-wide sm:shrink-0",
        priceUzs === undefined && "text-muted-foreground/70",
        className
      )}
    >
      {label}
    </span>
  );
}
