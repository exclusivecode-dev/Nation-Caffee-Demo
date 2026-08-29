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
  /** e.g. "Open now — closes at 21:00" */
  label: string;
  /** Short pill text: "Open now" | "Closed" */
  short: string;
};

const fmt = (h: number, m: number) =>
  `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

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
      short: "Open now",
      label: closingSoon
        ? `Open now — last pour before ${fmt(closesAt.h, closesAt.m)}`
        : `Open now — closes at ${fmt(closesAt.h, closesAt.m)}`,
    };
  }

  // Before opening today
  if (nowMin < openMin) {
    return {
      open: false,
      short: "Closed",
      label: `Opens today at ${fmt(opensAt.h, opensAt.m)}`,
    };
  }

  // After closing — next opening is tomorrow (or Monday after Saturday,
  // or 10:00 Sunday)
  const nextIsSunday = (dow + 1) % 7 === 0;
  return {
    open: false,
    short: "Closed",
    label: nextIsSunday
      ? "Opens tomorrow at 10:00"
      : "Opens tomorrow at 08:00",
  };
}

/**
 * Client-safe memo helper (status can change while the tab stays open,
 * but a per-minute refresh via the component is enough).
 */
export const CAFE_TZ_LABEL = "Asia/Tashkent (UTC+5)";
