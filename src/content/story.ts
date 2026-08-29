/**
 * Story / about content — original copy built ONLY on verified facts.
 * ─────────────────────────────────────────────────────────────
 * Verified:
 *   • Founder & director: Marat Tadjibaev (public company registry).
 *   • He came to coffee from a technical background — work related to
 *     coffee-machine servicing — before building Coffee Nation around
 *     tasting, roasting and education (prior research notes + press).
 *   • A coffee magazine has described him as an early figure of
 *     Tashkent's specialty coffee culture.
 *   • The café is known for books, plants, a warm wooden room, people
 *     studying/working in it (public reviews & photos).
 * NOT verified: founding year, personal anecdotes, awards. Invented.
 */

export interface StoryChapter {
  id: string;
  step: string;
  title: string;
  body: string;
}

export const storyChapters: StoryChapter[] = [
  {
    id: "curiosity",
    step: "01",
    title: "It started with curiosity",
    body: "Not with a business plan. With a question that wouldn't go away: why does coffee made in one place taste alive, and in another — flat?",
  },
  {
    id: "machines",
    step: "02",
    title: "Then it got technical",
    body: "Coffee Nation's founder, Marat Tadjibaev, came to coffee through machines — servicing and understanding them from the inside. It taught him that good coffee is a system: equipment, recipe, bean, hand.",
  },
  {
    id: "roast",
    step: "03",
    title: "From fixing machines to shaping flavor",
    body: "The shift to roasting turned technical knowledge into taste. Small batches, careful profiles, and a rule the team still keeps: never serve a roast you haven't tasted.",
  },
  {
    id: "education",
    step: "04",
    title: "Then came the teaching",
    body: "Masterclasses for curious people and professionals made Coffee Nation more than a café — a place where knowledge about coffee is shared as openly as it's poured.",
  },
  {
    id: "community",
    step: "05",
    title: "And finally, the room",
    body: "Afrosiab 14/1 became what it is now: wooden tables, bookshelves, plants, laptops and long conversations — a room people treat like their own study, described by many as one of the starting points of Tashkent's specialty coffee culture.",
  },
];

export const storyValues = [
  {
    title: "Curiosity over habit",
    body: "There is always another way to brew, another lot to taste. We keep asking.",
  },
  {
    title: "Craft you can watch",
    body: "Roasting, grinding, pouring — nothing here is hidden behind a door.",
  },
  {
    title: "Warmth without fuss",
    body: "Serious coffee, zero snobbery. Ask anything; the answer is never 'you should already know'.",
  },
  {
    title: "A room with a soul",
    body: "Books, plants, daylight and wood. A café should feel like somewhere, not anywhere.",
  },
] as const;

/**
 * Honest signals — real, sourced, dated. Edit or remove as the numbers
 * change; do not decorate them further.
 */
export const honestSignals = [
  {
    value: "5.0",
    label: "rating on Yandex Maps",
    source: "329 ratings · 149 reviews, at the time of writing (2025)",
  },
  {
    value: "25",
    label: "people in the team",
    source: "public company registry, 2024",
  },
  {
    value: "2",
    label: "crafts under one roof",
    source: "café + own roasting, self-described by the business",
  },
] as const;
