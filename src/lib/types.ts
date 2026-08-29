/**
 * Coffee Nation — shared domain types.
 * Single source of truth for the content layer, API routes and UI components.
 */

// ---------- Menu ----------

export type MenuCategory =
  | "espresso"
  | "filter"
  | "cold"
  | "signature"
  | "non-coffee"
  | "dessert";

/**
 * Data confidence marker — the concept site never presents unverified
 * information as fact. `verified-listing` = price/name confirmed via public
 * listings (2024–2025), `self-described` = claimed by the business itself,
 * `example` = illustrative concept content, replace before production.
 */
export type DataConfidence = "verified-listing" | "self-described" | "example";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  /** Undefined when the price could not be verified — UI must render fallback. */
  priceUzs?: number;
  volume?: string;
  signature?: boolean;
  badges?: string[];
}

// ---------- Find Your Cup (recommendation engine) ----------

export type FlavorKey =
  | "chocolate"
  | "fruity"
  | "floral"
  | "sweet"
  | "experimental";

export type BrewKey =
  | "espresso"
  | "filter"
  | "frenchpress"
  | "pourover"
  | "any";

export type DrinkTemperature = "hot" | "cold" | "either";
export type MilkOption = "with-milk" | "without-milk" | "either";

export interface FlavorVector {
  chocolate: number;
  fruity: number;
  floral: number;
  sweet: number;
  experimental: number;
}

export interface Drink {
  id: string;
  name: string;
  tagline: string;
  category: MenuCategory;
  temperature: DrinkTemperature;
  milk: MilkOption;
  /** 1 (gentle) … 5 (intense) */
  intensity: 1 | 2 | 3 | 4 | 5;
  /** 0…1 weights used by the recommendation engine. */
  flavors: FlavorVector;
  brews: BrewKey[];
  signature?: boolean;
}

export interface RecommendationAnswers {
  taste: FlavorKey;
  brew: BrewKey;
  milkOk: boolean;
  coldOk: boolean;
}

export interface Recommendation {
  drink: Drink;
  score: number;
  /** Human-readable reasons shown under the recommendation card. */
  reasons: string[];
}

// ---------- Inquiries (contact + wholesale) ----------

export type InquiryType = "contact" | "wholesale";

export interface InquiryResponse {
  ok: boolean;
  id?: string;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}
