import { openingHours } from "@/content/site";

/**
 * Real "open now" status computed from the business's published hours
 * (verified via Instagram bio + listings). Timezone: Asia/Tashkent (UTC+5).
 *
 * openingHours[0] = Mon–Sat 08:00–21:00, openingHours[1] = Sun 10:00–21:00.
 */

const TZ_OFFSET_MIN = 5 * 60; // Asia/Tashkent — no DST

function tashkentNow(): { h: number; m: number; dow: number } {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const local = new Date(utcMs + TZ_OFFSET_MIN * 60_000);
  return {
    h: local.getHours(),
    m: local.getMinutes(),
    // Date.getDay(): 0 = Sunday … 6 = Saturday
    dow: local.getDay(),
  };
}

export type CafeStatus = {
  open: boolean;
  /** Short pill text key: "open" | "closed" — localized in the component. */
  short: "open" | "closed";
  /** Semantic variant + any time strings; the component localizes the copy. */
  variant: "open" | "closing-soon" | "opens-today" | "opens-tomorrow";
  /** HH:MM close time (when open) or open time (when announcing opening). */
  time?: string;
};

const fmt = (h: number, m: number) =>
  `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

/** Current Tashkent wall-clock time (Asia/Tashkent, UTC+5, no DST). */
export function tashkentTime(): { hh: string; mm: string } {
  const { h, m } = tashkentNow();
  return { hh: String(h).padStart(2, "0"), mm: String(m).padStart(2, "0") };
}

/**
 * Today's day-of-week in Tashkent (Date.getDay convention: 0 = Sunday).
 * Drives the "today" highlight in the Visit hours table. Client-only
 * call sites keep it hydration-safe.
 */
export function tashkentDow(): number {
  return tashkentNow().dow;
}

export type GreetingBucket = "morning" | "afternoon" | "evening" | "night";

/**
 * Time-of-day bucket in Tashkent — drives the hero greeting chip.
 * Derived only from the real clock; no invented content.
 */
export function tashkentGreeting(): { bucket: GreetingBucket; hh: string; mm: string } {
  const { h, m } = tashkentNow();
  const bucket: GreetingBucket =
    h >= 5 && h < 11
      ? "morning"
      : h >= 11 && h < 17
        ? "afternoon"
        : h >= 17 && h < 23
          ? "evening"
          : "night";
  return { bucket, hh: String(h).padStart(2, "0"), mm: String(m).padStart(2, "0") };
}

export function getCafeStatus(): CafeStatus {
  const { h, m, dow } = tashkentNow();
  const isSunday = dow === 0;
  const opensAt = isSunday ? { h: 10, m: 0 } : { h: 8, m: 0 };
  const closesAt = { h: 21, m: 0 };

  const nowMin = h * 60 + m;
  const openMin = opensAt.h * 60 + opensAt.m;
  const closeMin = closesAt.h * 60 + closesAt.m;

  if (nowMin >= openMin && nowMin < closeMin) {
    const minutesLeft = closeMin - nowMin;
    const closingSoon = minutesLeft <= 60;
    return {
      open: true,
      short: "open",
      variant: closingSoon ? "closing-soon" : "open",
      time: fmt(closesAt.h, closesAt.m),
    };
  }

  // Before opening today
  if (nowMin < openMin) {
    return {
      open: false,
      short: "closed",
      variant: "opens-today",
      time: fmt(opensAt.h, opensAt.m),
    };
  }

  // After closing — next opening is tomorrow (or Monday after Saturday,
  // or 10:00 Sunday)
  const nextIsSunday = (dow + 1) % 7 === 0;
  return {
    open: false,
    short: "closed",
    variant: "opens-tomorrow",
    time: nextIsSunday ? "10:00" : "08:00",
  };
}

/**
 * Client-safe memo helper (status can change while the tab stays open,
 * but a per-minute refresh via the component is enough).
 */
export const CAFE_TZ_LABEL = "Asia/Tashkent (UTC+5)";
