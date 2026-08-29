/**
 * Coffee lexicon — short, generic definitions of terms used across the
 * site and at any specialty bar. Deliberately GENERIC coffee knowledge
 * (the kind covered in any SCA-style introduction), so nothing here is
 * a Coffee Nation-specific claim. Flip-cards live in the Learn section.
 */

export interface LexiconEntry {
  id: string;
  term: string;
  definition: string;
}

export const lexiconEntries: LexiconEntry[] = [
  {
    id: "espresso",
    term: "Espresso",
    definition:
      "A small, concentrated coffee made by forcing hot water through finely ground coffee under pressure. The base most café drinks are built on.",
  },
  {
    id: "crema",
    term: "Crema",
    definition:
      "The golden-brown foam on a fresh espresso — emulsified oils and carbon dioxide from roasting. A sign of fresh beans, not of quality by itself.",
  },
  {
    id: "batch-brew",
    term: "Batch brew",
    definition:
      "Filter coffee brewed by the pot rather than the cup. Consistent, fast to serve, and — done well — every bit as nuanced as a hand-poured cup.",
  },
  {
    id: "pour-over",
    term: "Pour over",
    definition:
      "Hot water poured slowly by hand over ground coffee in a filter. One cup at a time, prized for clarity and a clean finish.",
  },
  {
    id: "french-press",
    term: "French press",
    definition:
      "Coarse grounds steeped in hot water, then separated by pressing a mesh plunger. Full-bodied — fine particles carry extra flavor.",
  },
  {
    id: "cupping",
    term: "Cupping",
    definition:
      "The professional tasting ritual: coffee brewed in small glasses, then smelled, slurped and scored side by side to compare lots fairly.",
  },
  {
    id: "single-origin",
    term: "Single origin",
    definition:
      "Coffee from one farm, region or country. It bottles the taste of one place and one season instead of averaging several origins in a blend.",
  },
  {
    id: "roast-level",
    term: "Roast level",
    definition:
      "How far beans are taken in the roaster. Lighter roasts keep more of the origin's character; darker roasts build more roast flavor and body.",
  },
];
