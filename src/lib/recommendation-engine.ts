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

type ReasonLang = "en" | "ru";

const TASTE_REASONS: Record<ReasonLang, Record<FlavorKey, string>> = {
  en: {
    chocolate: "Built around chocolatey depth",
    fruity: "Leads with bright, fruity character",
    floral: "Full of delicate floral aromatics",
    sweet: "Sweet and comforting by design",
    experimental: "An experimental cup you won't find everywhere",
  },
  ru: {
    chocolate: "Построен вокруг шоколадной глубины",
    fruity: "Ведёт ярким фруктовым характером",
    floral: "Полон деликатных цветочных ароматов",
    sweet: "Сладкий и уютный по замыслу",
    experimental: "Экспериментальная чашка, которую не встретишь везде",
  },
};

const SOFT_TASTE_REASONS: Record<ReasonLang, Record<FlavorKey, string>> = {
  en: {
    chocolate: "Carries a quiet chocolate undertone",
    fruity: "Carries a quiet fruity undertone",
    floral: "Carries a quiet floral undertone",
    sweet: "Carries a quiet sweet undertone",
    experimental: "Has a small unexpected twist in it",
  },
  ru: {
    chocolate: "Несёт тихий шоколадный подтон",
    fruity: "Несёт тихий фруктовый подтон",
    floral: "Несёт тихий цветочный подтон",
    sweet: "Несёт тихий сладкий подтон",
    experimental: "В нём спрятан маленький неожиданный поворот",
  },
};

const BREW_REASONS: Record<ReasonLang, Record<Exclude<BrewKey, "any">, string>> = {
  en: {
    espresso: "Pulls a gorgeous espresso shot",
    filter: "Shines as a filter brew",
    frenchpress: "Made for the french press",
    pourover: "Works beautifully as a pour over",
  },
  ru: {
    espresso: "Красиво тянет шот эспрессо",
    filter: "Раскрывается в фильтре",
    frenchpress: "Создан для френч-пресса",
    pourover: "Прекрасно работает как пуровер",
  },
};

const MISC_REASONS: Record<
  ReasonLang,
  {
    flexible: string;
    milkMatch: string;
    milkFree: string;
    coldMatch: string;
    hotMatch: string;
    signature: string;
    fallback: (intensityFem: string, tagline: string) => string;
  }
> = {
  en: {
    flexible: "Flexible across brew methods",
    milkMatch: "Milk-forward, like you asked",
    milkFree: "Easy to enjoy milk-free",
    coldMatch: "Served cold — perfect over ice",
    hotMatch: "Comes hot, just how you like it",
    signature: "A signature experiment from our roastery",
    fallback: (intensity, tagline) => `A ${intensity} cup — ${tagline}`,
  },
  ru: {
    flexible: "Гибок в методах заваривания",
    milkMatch: "Молочный — как вы просили",
    milkFree: "Легко наслаждаться без молока",
    coldMatch: "Подаётся холодным — идеально со льдом",
    hotMatch: "Приходит горячим — как вы любите",
    signature: "Фирменный эксперимент нашей обжарки",
    fallback: (intensity, tagline) => `${intensity} чашка — ${tagline}`,
  },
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

function buildReasons(
  answers: RecommendationAnswers,
  drink: Drink,
  lang: ReasonLang = "en",
): string[] {
  const reasons: string[] = [];
  const misc = MISC_REASONS[lang];

  // 1. Taste alignment — the most personal signal, leads the story.
  const flavorWeight = drink.flavors[answers.taste];
  if (flavorWeight >= STRONG_FLAVOR_THRESHOLD) {
    reasons.push(TASTE_REASONS[lang][answers.taste]);
  } else if (flavorWeight > 0) {
    reasons.push(SOFT_TASTE_REASONS[lang][answers.taste]);
  }

  // 2. Brew method fit.
  if (answers.brew !== "any") {
    if (drink.brews.includes(answers.brew)) {
      reasons.push(BREW_REASONS[lang][answers.brew]);
    }
  } else if (drink.brews.length > 1) {
    reasons.push(misc.flexible);
  }

  // 3. Milk preference — praise a fit, or note the drink steers clear.
  if (answers.milkOk && drink.milk === "with-milk") {
    reasons.push(misc.milkMatch);
  } else if (!answers.milkOk && drink.milk !== "with-milk") {
    reasons.push(misc.milkFree);
  }

  // 4. Temperature preference.
  if (answers.coldOk && drink.temperature === "cold") {
    reasons.push(misc.coldMatch);
  } else if (!answers.coldOk && drink.temperature !== "cold") {
    reasons.push(misc.hotMatch);
  }

  // 5. Signature pick for adventurous palates.
  if (answers.taste === "experimental" && drink.signature) {
    reasons.push(misc.signature);
  }

  // Guarantee at least one honest, data-derived reason.
  if (reasons.length === 0) {
    reasons.push(misc.fallback(describeIntensity(drink.intensity, lang), drink.tagline));
  }

  return reasons.slice(0, 3);
}

// ---------- Public API ----------

/**
 * Score every drink against the visitor's answers and return the top 3,
 * sorted by score (descending). Fully deterministic for a given dataset.
 * `lang` only affects reason copy — the math is language-independent.
 */
export function recommendDrinks(
  answers: RecommendationAnswers,
  dataset: Drink[],
  lang: ReasonLang = "en",
): Recommendation[] {
  return dataset
    .map((drink, index) => ({
      drink,
      score: scoreDrink(answers, drink, index),
      reasons: buildReasons(answers, drink, lang),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

/** Human-friendly intensity label for a 1–5 scale. */
export function describeIntensity(
  n: 1 | 2 | 3 | 4 | 5,
  lang: ReasonLang = "en",
): string {
  if (lang === "ru") {
    // Feminine forms — the fallback template says "… чашка".
    switch (n) {
      case 1:
        return "Очень мягкая";
      case 2:
      case 3:
        return "Средняя";
      case 4:
        return "Насыщенная";
      case 5:
        return "Интенсивная";
    }
  }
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
