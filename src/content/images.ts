/**
 * Image registry — the ONLY place image paths are referenced.
 * ─────────────────────────────────────────────────────────────
 * IMPORTANT LICENSING NOTE
 * All images below are AI-generated concept visuals created for this
 * design proposal. They are NOT photographs of Coffee Nation or its
 * people, and must be replaced with the business's own licensed
 * photography before any production use.
 *
 * To swap an image: replace the file in /public/images (or point src
 * elsewhere) and update `alt`. Nothing else needs to change.
 */

export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Always "ai-concept" in this proposal. */
  source: "ai-concept";
  /** Where the client's real photo should come from. */
  replacementHint: string;
}

export const images = {
  hero: {
    src: "/images/hero.jpg",
    alt: "Barista pulling an espresso shot behind the counter in warm light",
    width: 1344,
    height: 768,
    source: "ai-concept",
    replacementHint: "Coffee Nation's own bar / espresso photography",
  },
  beansMacro: {
    src: "/images/beans-macro.jpg",
    alt: "Close-up of freshly roasted coffee beans",
    width: 1344,
    height: 768,
    source: "ai-concept",
    replacementHint: "Roastery bean macro photo",
  },
  pourover: {
    src: "/images/brew-pourover.jpg",
    alt: "Water being poured over coffee in a dripper",
    width: 864,
    height: 1152,
    source: "ai-concept",
    replacementHint: "Filter brewing at the brew bar",
  },
  roastDrum: {
    src: "/images/roast-drum.jpg",
    alt: "Coffee beans tumbling in the roaster drum",
    width: 1344,
    height: 768,
    source: "ai-concept",
    replacementHint: "Coffee Nation's own roaster in action",
  },
  handsBeans: {
    src: "/images/hands-beans.jpg",
    alt: "Hands holding freshly roasted coffee beans",
    width: 864,
    height: 1152,
    source: "ai-concept",
    replacementHint: "Hands with a fresh roast batch",
  },
  bagKraft: {
    src: "/images/bag-kraft.jpg",
    alt: "Kraft paper bag of coffee beans on a wooden counter",
    width: 1024,
    height: 1024,
    source: "ai-concept",
    replacementHint: "Coffee Nation retail bag packaging",
  },
  spaceMain: {
    src: "/images/space-main.jpg",
    alt: "Warm café interior with wooden tables, bookshelves and plants",
    width: 1344,
    height: 768,
    source: "ai-concept",
    replacementHint: "Coffee Nation interior photography (public photos exist on their profiles)",
  },
  spaceDetail: {
    src: "/images/space-detail.jpg",
    alt: "An open book and cappuccino on a wooden table by the window",
    width: 1152,
    height: 864,
    source: "ai-concept",
    replacementHint: "Table detail near the window",
  },
  community: {
    src: "/images/community.jpg",
    alt: "People reading and working together in a cozy café",
    width: 1344,
    height: 768,
    source: "ai-concept",
    replacementHint: "Guests in the room (with consent)",
  },
  tonic: {
    src: "/images/tonic.jpg",
    alt: "Iced coffee tonic with citrus on a dark wooden bar",
    width: 864,
    height: 1152,
    source: "ai-concept",
    replacementHint: "Coffee tonic / signature drink photo",
  },
  latteArt: {
    src: "/images/latte-art.jpg",
    alt: "Latte art rosetta in a white cup seen from above",
    width: 1024,
    height: 1024,
    source: "ai-concept",
    replacementHint: "House latte art",
  },
  cupping: {
    src: "/images/cupping.jpg",
    alt: "Cupping table with glasses of brewed coffee and spoons",
    width: 1344,
    height: 768,
    source: "ai-concept",
    replacementHint: "Masterclass / cupping session photo",
  },
  espressoExtract: {
    src: "/images/espresso-extract.jpg",
    alt: "Espresso streaming from a bottomless portafilter",
    width: 864,
    height: 1152,
    source: "ai-concept",
    replacementHint: "Extraction close-up at the bar",
  },
  grinder: {
    src: "/images/grinder.jpg",
    alt: "Grinder dispensing fresh coffee grounds into a portafilter",
    width: 1152,
    height: 864,
    source: "ai-concept",
    replacementHint: "Grinder at work",
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
