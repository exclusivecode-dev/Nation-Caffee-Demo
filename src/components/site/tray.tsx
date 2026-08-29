"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookmarkCheck, MessageCircle, Trash2, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { menuItems } from "@/content/menu";
import { ruMenuItems } from "@/content/i18n-ru-content";
import { drinks } from "@/content/drinks";
import { ruDrinks } from "@/content/i18n-ru-content";
import { shopProducts } from "@/content/beans";
import { ruShopProducts } from "@/content/i18n-ru-content";
import { localize } from "@/content/i18n";
import { useLang } from "@/lib/lang-context";
import {
  resolveTrayItems,
  useShortlist,
  type ShortlistKind,
} from "@/lib/shortlist-context";
import { prefillContact } from "@/lib/contact-bus";
import { trackEvent } from "@/lib/analytics";

/**
 * The tray — a floating bookmark tray that appears once the visitor has
 * saved something. Opens a dialog listing saved items in the active
 * language and offers one honest action: ask about all of them through
 * the real contact form. Not a cart; nothing is sold here.
 */
export function Tray() {
  const { items, count, remove, clear } = useShortlist();
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  /** Localized name lookup, rebuilt only when language changes. */
  const lookup = useMemo(() => {
    const menu = new Map(
      localize(lang, menuItems, ruMenuItems).map((i) => [i.id, i.name])
    );
    const product = new Map(
      localize(lang, shopProducts, ruShopProducts).map((p) => [p.id, p.name])
    );
    const drink = new Map(
      localize(lang, drinks, ruDrinks).map((d) => [d.id, d.name])
    );
    return { menu, product, drink } as Record<ShortlistKind, Map<string, string>>;
  }, [lang]);

  const resolved = useMemo(
    () => resolveTrayItems(items, lang, lookup),
    [items, lang, lookup]
  );

  const kindLabel = (kind: ShortlistKind) =>
    kind === "menu"
      ? t.nav.labels.coffee
      : kind === "product"
        ? t.nav.labels.roastery
        : t.fyc.kicker;

  const askAboutAll = () => {
    if (!resolved.length) return;
    prefillContact({
      topic: "shop",
      message: t.tray.askMessage(resolved.map((r) => `“${r.name}”`).join(", ")),
    });
    setOpen(false);
    trackEvent("tray_ask_all", { count: resolved.length });
  };

  return (
    <>
      {/* Floating trigger — bottom-left, mirrors the back-to-top button */}
      <AnimatePresence>
        {count > 0 && !open && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.tray.openAria(count)}
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-above-mobilebar left-5 z-40 flex h-11 items-center gap-2 rounded-full border border-cream/15 bg-espresso/90 pr-4 pl-3.5 text-cream shadow-[0_8px_30px_rgba(20,12,6,0.35)] backdrop-blur transition-colors hover:border-caramel/60 hover:bg-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel lg:bottom-5"
            data-noprint
          >
            <span className="relative" aria-hidden>
              <BookmarkCheck className="h-4.5 w-4.5 text-caramel" />
            </span>
            <span className="text-[0.8125rem] font-medium">{t.tray.label}</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-caramel px-1.5 font-mono text-[0.625rem] font-semibold text-espresso">
              {count}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="border-sand bg-cream sm:max-w-md">
          <DialogHeader>
            <p className="kicker text-terracotta">{t.tray.label}</p>
            <DialogTitle className="font-display text-3xl text-espresso">
              {t.tray.countLine(count)}
            </DialogTitle>
            <DialogDescription className="sr-only">
              {t.tray.label}
            </DialogDescription>
          </DialogHeader>

          {resolved.length === 0 ? (
            <div className="rounded-lg border border-dashed border-sand-deep/60 bg-parchment/60 p-6 text-center">
              <BookmarkCheck className="mx-auto h-6 w-6 text-espresso/30" aria-hidden />
              <p className="mt-3 font-display text-lg text-espresso">
                {t.tray.emptyTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t.tray.emptyBody}
              </p>
            </div>
          ) : (
            <>
              <ul className="max-h-72 space-y-1 overflow-y-auto pr-1" aria-live="polite">
                <AnimatePresence initial={false}>
                  {resolved.map((item) => (
                    <motion.li
                      key={`${item.kind}-${item.id}`}
                      layout
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                      className="group flex items-center gap-3 rounded-md border border-sand/80 bg-card px-3 py-2.5"
                    >
                      <span className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-caramel">
                        {kindLabel(item.kind)}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-espresso">
                        {item.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => remove(item.kind, item.id)}
                        aria-label={t.tray.removeAria(item.name)}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-espresso/40 transition-colors hover:bg-destructive/10 hover:text-destructive"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  onClick={askAboutAll}
                  className="h-10 flex-1 rounded-full bg-espresso px-5 text-sm font-semibold text-cream hover:bg-roast"
                >
                  <MessageCircle className="mr-1.5 h-4 w-4" aria-hidden />
                  {t.tray.askAll}
                </Button>
                <Button
                  variant="ghost"
                  onClick={clear}
                  className="h-10 rounded-full px-4 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="mr-1.5 h-4 w-4" aria-hidden />
                  {t.tray.clear}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
