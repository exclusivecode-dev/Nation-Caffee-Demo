"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShortlist, type ShortlistKind } from "@/lib/shortlist-context";
import { useLang } from "@/lib/lang-context";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

/**
 * SaveButton — marks one item as saved on the visitor's tray.
 * Two presentations:
 *  - "pill": labeled button for dialogs / the quiz result
 *  - "icon": floating round chip for image cards
 * State is real (localStorage-backed shortlist), honest (no order is
 * implied) and language-aware.
 */
export function SaveButton({
  kind,
  id,
  name,
  variant = "pill",
  saveLabel,
  savedLabel,
  className,
}: {
  kind: ShortlistKind;
  id: string;
  name: string;
  variant?: "pill" | "icon";
  /** Optional custom labels (defaults to the menu strings). */
  saveLabel?: string;
  savedLabel?: string;
  className?: string;
}) {
  const { has, toggle } = useShortlist();
  const { t } = useLang();
  const saved = has(kind, id);

  const ariaLabel = saved ? t.coffee.savedAria(name) : t.coffee.saveAria(name);
  const label = saved ? (savedLabel ?? t.coffee.saved) : (saveLabel ?? t.coffee.save);

  const handle = () => {
    toggle(kind, id);
    trackEvent(saved ? "tray_remove" : "tray_add", { kind, id });
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handle}
        aria-label={ariaLabel}
        aria-pressed={saved}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full border shadow-sm backdrop-blur transition-all duration-300",
          "active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel",
          saved
            ? "border-caramel/70 bg-caramel text-espresso"
            : "border-cream/25 bg-espresso/60 text-cream hover:border-caramel/60 hover:bg-espresso/85",
          className
        )}
      >
        {saved ? (
          <BookmarkCheck className="h-4 w-4" aria-hidden />
        ) : (
          <Bookmark className="h-4 w-4" aria-hidden />
        )}
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handle}
      aria-label={ariaLabel}
      aria-pressed={saved}
      className={cn(
        "h-10 rounded-full px-5 text-sm font-semibold transition-colors active:scale-[0.98]",
        saved
          ? "border-caramel/70 bg-caramel/15 text-clay hover:bg-caramel/25"
          : "border-espresso/25 text-espresso hover:bg-sand/60",
        className
      )}
    >
      {saved ? (
        <BookmarkCheck className="mr-1.5 h-4 w-4 text-caramel" aria-hidden />
      ) : (
        <Bookmark className="mr-1.5 h-4 w-4" aria-hidden />
      )}
      {label}
    </Button>
  );
}
