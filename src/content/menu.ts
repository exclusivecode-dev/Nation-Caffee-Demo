import type { MenuItem } from "@/lib/types";

/**
 * Coffee Nation — menu data (single source of truth for the UI).
 * ─────────────────────────────────────────────────────────────
 * Confidence model (see DataConfidence in src/lib/types.ts):
 *  - "verified-listing" → name/size/price confirmed in public delivery
 *    listings and Yandex Maps menu (2024–2025).
 *  - "self-described"   → the business itself lists the category/method
 *    (e.g. Instagram bio) but no price could be verified.
 *  - "example"          → concept placeholder, confirm before production.
 *
 * The UI renders `priceUzs === undefined` as "ask in store" — never a
 * fabricated number.
 */

export const menuPriceNote =
  "Prices collected from public listings (2024–2025) — confirm current prices in store.";

export const menuCategories: {
  id: string;
  label: string;
  blurb: string;
}[] = [
  {
    id: "espresso",
    label: "Espresso",
    blurb: "The core of the house roast, pulled short and honest.",
  },
  {
    id: "filter",
    label: "Filter",
    blurb: "Slow methods for beans that have something to say.",
  },
  {
    id: "cold",
    label: "Cold",
    blurb: "Cold-built drinks for Tashkent afternoons.",
  },
  {
    id: "signature",
    label: "Signature",
    blurb: "The experimental side of the bar.",
  },
  {
    id: "non-coffee",
    label: "Not coffee",
    blurb: "For the person across the table who orders cacao.",
  },
  {
    id: "dessert",
    label: "Dessert",
    blurb: "Something small to finish the cup with.",
  },
];

export const menuItems: MenuItem[] = [
  // ── Espresso ──────────────────────────────────────────────
  {
    id: "espresso",
    name: "Espresso",
    description:
      "A short shot of the house roast — thick, warm, a little wild at the edges.",
    category: "espresso",
    volume: "30 ml",
  },
  {
    id: "americano",
    name: "Americano",
    description: "Espresso, opened up with hot water. Nothing hidden.",
    category: "espresso",
    volume: "200 ml",
    priceUzs: 30000,
    badges: ["verified listing"],
  },
  {
    id: "latte",
    name: "Latte",
    description: "Milder and milkier — the easy conversation starter.",
    category: "espresso",
    volume: "200 ml",
    priceUzs: 35000,
    badges: ["verified listing"],
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Denser milk, more presence. The house classic.",
    category: "espresso",
    volume: "270 ml",
    priceUzs: 40000,
    badges: ["verified listing"],
  },
  {
    id: "flat-white",
    name: "Flat White",
    description: "Tighter ratio, silkier milk, coffee-first on purpose.",
    category: "espresso",
    volume: "200 ml",
    priceUzs: 40000,
    badges: ["verified listing"],
  },

  // ── Filter ────────────────────────────────────────────────
  {
    id: "batch-brew",
    name: "Batch Brew",
    description:
      "The day's roast, brewed in volume and held properly. Sit down with a mug of it.",
    category: "filter",
    priceUzs: 40000,
    badges: ["verified listing"],
  },
  {
    id: "pour-over",
    name: "Pour Over",
    description:
      "Brewed to order, one cup at a time — ask what's on the grinder this week.",
    category: "filter",
    badges: ["ask in store"],
  },

  // ── Cold ──────────────────────────────────────────────────
  {
    id: "coffee-tonic",
    name: "Coffee Tonic",
    description:
      "Espresso over ice-cold tonic — bright, bitter, faintly botanical.",
    category: "cold",
    volume: "250 ml",
    badges: ["verified listing", "ask price"],
  },

  // ── Signature ─────────────────────────────────────────────
  {
    id: "bumble",
    name: "Bumble",
    description:
      "A bright citrus combination from the experimental side of the menu — the drink people come back for.",
    category: "signature",
    priceUzs: 50000,
    signature: true,
    badges: ["verified listing"],
  },

  // ── Non-coffee ────────────────────────────────────────────
  {
    id: "cacao",
    name: "Cacao",
    description: "Thick, honest chocolate with steamed milk. Not an afterthought.",
    category: "non-coffee",
    volume: "270 ml",
    priceUzs: 40000,
    badges: ["verified listing"],
  },

  // ── Dessert ───────────────────────────────────────────────
  {
    id: "tiramisu",
    name: "Tiramisu",
    description: "Espresso-soaked, of course. Ask for today's dessert case.",
    category: "dessert",
    badges: ["verified listing", "ask price"],
  },
];

/** Menu filters that actually map onto the dataset above. */
export const menuFilters = [
  { id: "all", label: "All" },
  { id: "espresso", label: "Espresso" },
  { id: "filter", label: "Filter" },
  { id: "cold", label: "Cold" },
  { id: "signature", label: "Signature" },
  { id: "non-coffee", label: "Not coffee" },
  { id: "dessert", label: "Dessert" },
] as const;

export type MenuFilterId = (typeof menuFilters)[number]["id"];

export function getMenu() {
  return { categories: menuCategories, items: menuItems };
}

export function formatPrice(priceUzs?: number): string {
  if (priceUzs === undefined) return "Ask in store";
  return `${(priceUzs / 1000).toLocaleString("en-US", {
    maximumFractionDigits: 0,
  })}k UZS`;
}
