/**
 * Coffee Nation — "Find Your Cup" recommendation engine.
 *
 * Pure, deterministic scoring over the drink dataset in src/content/drinks.ts:
 * same answers always produce the same ranking, and every recommendation
 * carries reasons derived from the actual matching conditions (no random
 * copy). Keep this file free of route/io imports so the UI can reuse it.
 */
import type {
  BrewKey,
  Drink,
  FlavorKey,
  Recommendation,
  RecommendationAnswers,
} from "@/lib/types";

// ---------- Weights (single source of truth for the scoring model) ----------

const FLAVOR_WEIGHT = 3; // base score: 3 × flavor vector value (0…1) → 0…3
const BREW_MATCH_BONUS = 2.5; // exact brew method match
const BREW_ANY_BONUS = 1; // "any" brew: small uniform nudge, method agnostic
const MILK_MATCH_BONUS = 1.5; // drink is milky AND the drinker wants milk
const MILK_MISMATCH_PENALTY = 2.5; // drink is milky AND the drinker avoids milk
const COLD_MATCH_BONUS = 1.5; // drink is cold AND the drinker is ok with cold
const COLD_MISMATCH_PENALTY = 2.5; // drink is cold AND the drinker wants hot
const SIGNATURE_EXPERIMENTAL_BONUS = 0.75; // signature drinks for adventurers
const TIE_BREAKER_STEP = 0.01; // deterministic: dataset order breaks ties

const STRONG_FLAVOR_THRESHOLD = 0.55; // flavor weight above this = headline reason

// ---------- Reason copy (derived from real conditions, never random) ----------

const TASTE_REASONS: Record<FlavorKey, string> = {
  chocolate: "Built around chocolatey depth",
  fruity: "Leads with bright, fruity character",
  floral: "Full of delicate floral aromatics",
  sweet: "Sweet and comforting by design",
  experimental: "An experimental cup you won't find everywhere",
};

const SOFT_TASTE_REASONS: Record<FlavorKey, string> = {
  chocolate: "Carries a quiet chocolate undertone",
  fruity: "Carries a quiet fruity undertone",
  floral: "Carries a quiet floral undertone",
  sweet: "Carries a quiet sweet undertone",
  experimental: "Has a small unexpected twist in it",
};

const BREW_REASONS: Record<Exclude<BrewKey, "any">, string> = {
  espresso: "Pulls a gorgeous espresso shot",
  filter: "Shines as a filter brew",
  frenchpress: "Made for the french press",
  pourover: "Works beautifully as a pour over",
};

// ---------- Scoring ----------

function scoreDrink(
  answers: RecommendationAnswers,
  drink: Drink,
  index: number,
): number {
  let score = FLAVOR_WEIGHT * drink.flavors[answers.taste];

  // Brew method.
  if (answers.brew !== "any") {
    if (drink.brews.includes(answers.brew)) score += BREW_MATCH_BONUS;
  } else {
    score += BREW_ANY_BONUS;
  }

  // Milk preference.
  if (drink.milk === "with-milk") {
    score += answers.milkOk ? MILK_MATCH_BONUS : -MILK_MISMATCH_PENALTY;
  }

  // Temperature preference.
  if (drink.temperature === "cold") {
    score += answers.coldOk ? COLD_MATCH_BONUS : -COLD_MISMATCH_PENALTY;
  }

  // Signature picks resonate with experimental drinkers.
  if (answers.taste === "experimental" && drink.signature) {
    score += SIGNATURE_EXPERIMENTAL_BONUS;
  }

  // Deterministic tie-breaker: dataset order (later-listed drinks edge out
  // earlier ones by one step, keeping the sort total and reproducible).
  score += index * TIE_BREAKER_STEP;

  return score;
}

// ---------- Reasons ----------

function buildReasons(answers: RecommendationAnswers, drink: Drink): string[] {
  const reasons: string[] = [];

  // 1. Taste alignment — the most personal signal, leads the story.
  const flavorWeight = drink.flavors[answers.taste];
  if (flavorWeight >= STRONG_FLAVOR_THRESHOLD) {
    reasons.push(TASTE_REASONS[answers.taste]);
  } else if (flavorWeight > 0) {
    reasons.push(SOFT_TASTE_REASONS[answers.taste]);
  }

  // 2. Brew method fit.
  if (answers.brew !== "any") {
    if (drink.brews.includes(answers.brew)) {
      reasons.push(BREW_REASONS[answers.brew]);
    }
  } else if (drink.brews.length > 1) {
    reasons.push("Flexible across brew methods");
  }

  // 3. Milk preference — praise a fit, or note the drink steers clear.
  if (answers.milkOk && drink.milk === "with-milk") {
    reasons.push("Milk-forward, like you asked");
  } else if (!answers.milkOk && drink.milk !== "with-milk") {
    reasons.push("Easy to enjoy milk-free");
  }

  // 4. Temperature preference.
  if (answers.coldOk && drink.temperature === "cold") {
    reasons.push("Served cold — perfect over ice");
  } else if (!answers.coldOk && drink.temperature !== "cold") {
    reasons.push("Comes hot, just how you like it");
  }

  // 5. Signature pick for adventurous palates.
  if (answers.taste === "experimental" && drink.signature) {
    reasons.push("A signature experiment from our roastery");
  }

  // Guarantee at least one honest, data-derived reason.
  if (reasons.length === 0) {
    reasons.push(`A ${describeIntensity(drink.intensity)} cup — ${drink.tagline}`);
  }

  return reasons.slice(0, 3);
}

// ---------- Public API ----------

/**
 * Score every drink against the visitor's answers and return the top 3,
 * sorted by score (descending). Fully deterministic for a given dataset.
 */
export function recommendDrinks(
  answers: RecommendationAnswers,
  dataset: Drink[],
): Recommendation[] {
  return dataset
    .map((drink, index) => ({
      drink,
      score: scoreDrink(answers, drink, index),
      reasons: buildReasons(answers, drink),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

/** Human-friendly intensity label for a 1–5 scale. */
export function describeIntensity(n: 1 | 2 | 3 | 4 | 5): string {
  switch (n) {
    case 1:
      return "gentle";
    case 2:
      return "medium";
    case 3:
      return "medium";
    case 4:
      return "bold";
    case 5:
      return "intense";
  }
}
