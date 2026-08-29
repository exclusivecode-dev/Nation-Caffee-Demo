"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, PackageCheck, ShoppingBag, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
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
        {/* Wide roaster image banner */}
        <Reveal className="img-frame mb-14 aspect-[21/9]">
          <Image
            src="/images/roast-drum.jpg"
            alt="Coffee beans tumbling inside the roaster drum"
            width={1344}
            height={768}
            sizes="100vw"
            className="object-cover"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
          <p className="kicker absolute bottom-5 left-6 text-cream/90">
            {t.roastery.bannerKicker}
          </p>
        </Reveal>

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

function ProductCard({ product }: { product: ShopProduct }) {
  const isBeans = product.kind === "beans";
  const { t } = useLang();
  const [grind, setGrind] = useState<GrindId>("whole");

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-sand bg-card transition-shadow duration-500 hover:shadow-[0_14px_40px_rgba(33,23,17,0.10)]">
      {isBeans ? (
        <div className="img-frame aspect-[5/3] rounded-none">
          <Image
            src={product.id === "office-beans" ? "/images/hands-beans.jpg" : "/images/bag-kraft.jpg"}
            alt={product.id === "office-beans" ? "Freshly roasted beans ready for packing" : "Kraft bag of roasted coffee on the counter"}
            width={1024}
            height={1024}
            sizes="(min-width: 640px) 30vw, calc(100vw - 3rem)"
            className="object-cover"
            loading="lazy"
          />
          {/* Tray bookmark — floats over the photo, top-right */}
          <SaveButton
            kind="product"
            id={product.id}
            name={product.name}
            variant="icon"
            className="absolute top-3 right-3 z-10"
          />
        </div>
      ) : (
        <div className="img-frame aspect-[5/3] rounded-none">
          <Image
            src="/images/grinder.jpg"
            alt="Brew equipment on the shop shelf"
            width={1152}
            height={864}
            sizes="(min-width: 640px) 30vw, calc(100vw - 3rem)"
            className="object-cover"
            loading="lazy"
          />
          <SaveButton
            kind="product"
            id={product.id}
            name={product.name}
            variant="icon"
            className="absolute top-3 right-3 z-10"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl text-espresso">{product.name}</h3>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em]",
              product.availabilityTone === "available" && "bg-sage-soft text-sage",
              product.availabilityTone === "on-order" && "bg-caramel-soft text-clay",
              product.availabilityTone === "ask" && "bg-sand text-espresso/60"
            )}
          >
            <PackageCheck className="h-3 w-3" aria-hidden />
            {product.availability}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

        <dl className="mt-4 space-y-1.5 border-t border-sand/80 pt-4 text-xs">
          {product.details.map((d) => (
            <div key={d.label} className="flex justify-between gap-4">
              <dt className="font-mono uppercase tracking-[0.14em] text-muted-foreground/80">
                {d.label}
              </dt>
              <dd className="text-right font-medium text-espresso/85">{d.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap gap-2 pt-1">
          {product.formats.map((f) => (
            <span key={f} className="rounded-full bg-parchment px-2.5 py-1 text-[0.6875rem] text-espresso/70">
              {f}
            </span>
          ))}
        </div>

        {/* Grind picker — reflects the real "ground to order" offer */}
        {isBeans && product.id !== "office-beans" && (
          <fieldset className="mt-4 border-t border-sand/80 pt-4">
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
          className="mt-5 h-10 w-full rounded-full border-espresso/25 text-sm font-semibold text-espresso hover:bg-espresso hover:text-cream"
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
      </div>
    </article>
  );
}
