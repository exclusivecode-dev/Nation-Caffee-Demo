/**
 * POST /api/recommend — "Find Your Cup" endpoint.
 * Validates the answers, scores the drink dataset with the recommendation
 * engine and returns the top 3 with explainable reasons.
 */
import { NextResponse } from "next/server";
import { drinks } from "@/content/drinks";
import { ruDrinks } from "@/content/i18n-ru-content";
import { localize, type Lang } from "@/content/i18n";
import { recommendDrinks } from "@/lib/recommendation-engine";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { formatZodErrors, recommendationRequestSchema } from "@/lib/schemas";

const RATE_LIMIT = 30; // per IP per minute — the quiz is cheap but not free
const RATE_WINDOW_MS = 60_000;

export async function POST(request: Request) {
  // 1. Parse the body safely.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  // 2. Validate the quiz answers.
  const parsed = recommendationRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", fieldErrors: formatZodErrors(parsed.error) },
      { status: 400 },
    );
  }

  // 3. Rate-limit per IP.
  const ip = getClientIp(request);
  const { allowed, retryAfterSec } = checkRateLimit(`recommend:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!allowed) {
    return NextResponse.json(
      { ok: false, error: `Too many requests — please try again in ${retryAfterSec}s.` },
      { status: 429, headers: { "Retry-After": String(retryAfterSec) } },
    );
  }

  // 4. Localize the dataset (RU names/taglines) when asked, then score and
  //    round to 2 decimals for a stable wire format. The math is identical
  //    in both languages — only copy changes.
  const lang: Lang = parsed.data.lang ?? "en";
  const dataset = localize(lang, drinks, ruDrinks);
  const recommendations = recommendDrinks(parsed.data, dataset, lang === "uz" ? "en" : lang).map((rec) => ({
    drink: rec.drink,
    score: Math.round(rec.score * 100) / 100,
    reasons: rec.reasons,
  }));

  return NextResponse.json({ ok: true, recommendations });
}
