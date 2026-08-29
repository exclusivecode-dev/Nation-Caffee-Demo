"use client";

import { useEffect, useState } from "react";
import { getCafeStatus, type CafeStatus } from "@/lib/cafe-status";
import { useLang } from "@/lib/lang-context";
import { cn } from "@/lib/utils";

/**
 * Live "Open now / Closed" pill, computed from the café's published
 * hours (Asia/Tashkent). Refreshes every 30 s while the tab is open.
 * Copy is localized from the semantic status variant.
 */
export function OpenStatusPill({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const [status, setStatus] = useState<CafeStatus | null>(null);
  const { t } = useLang();

  useEffect(() => {
    const update = () => setStatus(getCafeStatus());
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  // Hydration-safe: render placeholder until mounted
  if (!status) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 opacity-0",
          className
        )}
        aria-hidden
      >
        <span className="h-2 w-2 rounded-full bg-current" />
        ···
      </span>
    );
  }

  const label =
    status.variant === "open"
      ? t.status.open(status.time ?? "")
      : status.variant === "closing-soon"
        ? t.status.closingSoon(status.time ?? "")
        : status.variant === "opens-today"
          ? t.status.opensToday(status.time ?? "")
          : t.status.opensTomorrow(status.time ?? "");

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em]",
        tone === "dark" ? "text-cream/70" : "text-muted-foreground",
        className
      )}
      title={t.status.title}
    >
      <span
        className={cn(
          "relative flex h-2 w-2",
          status.open ? "text-sage" : "text-terracotta"
        )}
        aria-hidden
      >
        <span
          className={cn(
            "absolute inline-flex h-full w-full rounded-full opacity-60",
            status.open ? "bg-sage animate-ping" : "bg-terracotta"
          )}
        />
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            status.open ? "bg-sage" : "bg-terracotta"
          )}
        />
      </span>
      {label}
    </span>
  );
}
