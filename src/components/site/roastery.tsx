"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, PackageCheck, ShoppingBag, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { shopProducts, roasteryPrinciples, type ShopProduct } from "@/content/beans";
import {
  ruShopProducts,
  ruRoasteryPrinciples,
} from "@/content/i18n-ru-content";
import { localize } from "@/content/i18n";
import { useLang } from "@/lib/lang-context";
import { SaveButton } from "@/components/site/save-button";
import { prefillContact } from "@/lib/contact-bus";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Roastery & shop — beans and gear with honest CTAs, bilingual.
 * Prices are deliberately absent where unverified; the action is an
 * inquiry pre-filled with the product, not a fake checkout.
 * Typographic by design: no stock bag/drum photos — each product reads
 * as a clean data sheet (name, microlabel, notes rows with hairline
 * rules, mono microlabels), straight from the content layer.
 */

const filters = [
  { id: "all", icon: null },
  { id: "beans", icon: ShoppingBag },
  { id: "equipment", icon: Wrench },
] as const;

type FilterId = (typeof filters)[number]["id"];

/** Grind picker ids — labels are localized; ids feed the prefilled message. */
const GRIND_IDS = ["whole", "espresso", "filter", "press", "moka"] as const;
type GrindId = (typeof GRIND_IDS)[number];

export function RoasterySection() {
  const [filter, setFilter] = useState<FilterId>("all");
  const reduce = useReducedMotion();
  const { t, lang } = useLang();

  /** Localized product copy; ids/prices/kind stay sourced from the data file. */
  const products = useMemo(
    () => localize(lang, shopProducts, ruShopProducts) as ShopProduct[],
    [lang]
  );

  const visible = useMemo(
    () =>
      filter === "all"
        ? products
        : products.filter((p) =>
            filter === "beans" ? p.kind === "beans" : p.kind !== "beans"
          ),
    [filter, products]
  );

  return (
    <section id="roastery" aria-labelledby="roastery-title" className="section-pad scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          {/* Left rail */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="04"
              kicker={t.roastery.kicker}
              title={
                <span id="roastery-title">
                  {t.roastery.titlePre}
                  <em className="font-light italic text-terracotta">{t.roastery.titleEm}</em>
                  {t.roastery.titlePost}
                </span>
              }
              lede={t.roastery.lede}
            />
            <div className="mt-8 space-y-5">
              {(lang === "ru"
                ? ruRoasteryPrinciples
                : roasteryPrinciples.map((p) => ({ ...p }))
              ).map((p) => (
                <div key={p.title} className="border-l-2 border-caramel/60 pl-4">
                  <p className="text-sm font-semibold text-espresso">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={t.roastery.productTypeAria}>
              {filters.map((f) => {
                const Icon = f.icon;
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFilter(f.id);
                      trackEvent("product_view", { filter: f.id });
                    }}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.8125rem] font-medium transition-all duration-300",
                      active
                        ? "border-espresso bg-espresso text-cream"
                        : "border-sand-deep/50 text-espresso/70 hover:border-espresso/40 hover:text-espresso"
                    )}
                  >
                    {Icon && <Icon className="h-3.5 w-3.5" aria-hidden />}
                    {t.roastery.filters[f.id]}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 grid gap-4 sm:grid-cols-2"
                aria-live="polite"
              >
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </motion.div>
            </AnimatePresence>

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground/80">{t.roastery.shopNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Product as a data sheet — name, kind microlabel, hairline-ruled details. */
function ProductCard({ product }: { product: ShopProduct }) {
  const isBeans = product.kind === "beans";
  const { t } = useLang();
  const [grind, setGrind] = useState<GrindId>("whole");

  const kindLabel = isBeans ? t.roastery.filters.beans : t.roastery.filters.equipment;

  return (
    <article className="group flex flex-col rounded-xl border border-sand bg-card p-6 transition-shadow duration-500 hover:shadow-[0_14px_40px_rgba(33,23,17,0.08)] sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-terracotta">
            {kindLabel}
          </p>
          <h3 className="mt-2 font-display text-2xl text-espresso">{product.name}</h3>
        </div>
        <SaveButton
          kind="product"
          id={product.id}
          name={product.name}
          variant="icon"
          className="shrink-0"
        />
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

      {/* Details as clean data rows with hairline rules */}
      <dl className="mt-6 divide-y divide-sand/70 border-y border-sand/80 text-xs">
        {product.details.map((d) => (
          <div key={d.label} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted-foreground/80">
              {d.label}
            </dt>
            <dd className="text-right font-medium text-espresso/85">{d.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 flex items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em]",
            product.availabilityTone === "available" && "bg-sage-soft text-sage",
            product.availabilityTone === "on-order" && "bg-caramel-soft text-clay",
            product.availabilityTone === "ask" && "bg-sand text-espresso/60"
          )}
        >
          <PackageCheck className="h-3 w-3" aria-hidden />
          {product.availability}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {product.formats.map((f) => (
          <span key={f} className="rounded-full bg-parchment px-2.5 py-1 text-[0.6875rem] text-espresso/70">
            {f}
          </span>
        ))}
      </div>

      {/* Grind picker — reflects the real "ground to order" offer */}
      {isBeans && product.id !== "office-beans" && (
        <fieldset className="mt-5 border-t border-sand/80 pt-4">
          <legend className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted-foreground">
            {t.roastery.grindLegend}
          </legend>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {GRIND_IDS.map((g) => {
              const active = grind === g;
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGrind(g)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium transition-all duration-200",
                    active
                      ? "border-espresso bg-espresso text-cream"
                      : "border-sand-deep/50 text-espresso/60 hover:border-espresso/40 hover:text-espresso"
                  )}
                >
                  {t.roastery.grinds[g]}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <Button
        variant="outline"
        className="mt-6 h-10 w-full rounded-full border-espresso/25 text-sm font-semibold text-espresso hover:bg-espresso hover:text-cream"
        onClick={() => {
          trackEvent("product_view", { product: product.id });
          prefillContact({
            topic: "shop",
            message: isBeans
              ? t.roastery.askBeans(product.name, t.roastery.grinds[grind])
              : t.roastery.askOther(product.name, product.availability),
          });
        }}
      >
        {t.roastery.askAboutThis}
        <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
      </Button>
    </article>
  );
}
