"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, PackageCheck, ShoppingBag, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
import {
  roasteryPrinciples,
  shopProducts,
  shopNote,
  type ShopProduct,
} from "@/content/beans";
import { prefillContact } from "@/lib/contact-bus";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Roastery & shop — beans and gear with honest CTAs.
 * Prices are deliberately absent where unverified; the action is an
 * inquiry pre-filled with the product, not a fake checkout.
 */

const filters = [
  { id: "all", label: "Everything", icon: null },
  { id: "beans", label: "Beans", icon: ShoppingBag },
  { id: "equipment", label: "Equipment", icon: Wrench },
] as const;

type FilterId = (typeof filters)[number]["id"];

export function RoasterySection() {
  const [filter, setFilter] = useState<FilterId>("all");
  const reduce = useReducedMotion();

  const visible = useMemo(
    () =>
      filter === "all"
        ? shopProducts
        : shopProducts.filter((p) =>
            filter === "beans" ? p.kind === "beans" : p.kind !== "beans"
          ),
    [filter]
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
            The roastery · same room as the bar
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          {/* Left rail */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="04"
              kicker="Roastery & shop"
              title={
                <span id="roastery-title">
                  Take the roast{" "}
                  <em className="font-light italic text-terracotta">home</em>.
                </span>
              }
              lede="Everything we pour at the bar, you can carry out the door — beans ground to your method, brew gear from the shelf, and advice that comes free with both."
            />
            <div className="mt-8 space-y-5">
              {roasteryPrinciples.map((p) => (
                <div key={p.title} className="border-l-2 border-caramel/60 pl-4">
                  <p className="text-sm font-semibold text-espresso">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Product type">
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
                    {f.label}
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

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground/80">{shopNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const GRIND_OPTIONS = [
  "Whole beans",
  "For espresso",
  "For filter",
  "For french press",
  "For moka",
] as const;

function ProductCard({ product }: { product: ShopProduct }) {
  const isBeans = product.kind === "beans";
  const [grind, setGrind] = useState<string>(GRIND_OPTIONS[0]);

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
              Pick your grind
            </legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {GRIND_OPTIONS.map((g) => {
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
                    {g}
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
                ? `Hello! I'd like to ask about "${product.name}" — ${grind.toLowerCase()}. Current price and availability, please.`
                : `Hello! I'd like to ask about "${product.name}" (${product.availability.toLowerCase()}) — current price and availability, please.`,
            });
          }}
        >
          Ask about this
          <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
        </Button>
      </div>
    </article>
  );
}
