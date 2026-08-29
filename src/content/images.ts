/**
 * Media registry — the ONLY place media paths are referenced.
 * ─────────────────────────────────────────────────────────────
 * SOURCES OF TRUTH
 *  - `videos` and `photos` are REAL Coffee Nation assets provided by
 *    the business (shot inside the café on Afrosiab Street): the pour,
 *    the room, the corner sofa, the cups, the dessert case, the
 *    handwritten menu boards.
 *  - Everything is portrait / small-format phone photography. That is
 *    a feature, not a bug: components must present these assets at
 *    near-native sizes (editorial frames), never upscaled to hero
 *    backdrops.
 *  - The former AI-generated concept visuals have been retired.
 *
 * Video notes (all muted on the web, audio stripped at build time):
 *  - craft-pour.mp4   5.7s  — filter coffee poured into the house cup
 *  - room-shelves.mp4 8.7s  — bookshelf wall, yellow paint, long table
 *  - room-lounge.mp4  11.6s — sofa corner, framed art, archway to the bar
 */

export interface RealPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** What the photo actually shows — honest captions live with the data. */
  subject: string;
}

export interface SiteVideo {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  /** Native duration in seconds. */
  duration: number;
}

export const videos = {
  craftPour: {
    src: "/videos/craft-pour.mp4",
    poster: "/images/real/poster-pour.jpg",
    alt: "Filter coffee poured from a glass jug into the yellow Coffee Nation cup",
    width: 360,
    height: 640,
    duration: 5.7,
  },
  roomShelves: {
    src: "/videos/room-shelves.mp4",
    poster: "/images/real/poster-shelves.jpg",
    alt: "Pan across the bookshelf wall, yellow paint and the long wooden table",
    width: 360,
    height: 640,
    duration: 8.7,
  },
  roomLounge: {
    src: "/videos/room-lounge.mp4",
    poster: "/images/real/poster-lounge.jpg",
    alt: "Pan across the sofa corner with framed art and the archway to the bar",
    width: 360,
    height: 640,
    duration: 11.6,
  },
} as const satisfies Record<string, SiteVideo>;

export const photos = {
  cupTiramisuBooks: {
    src: "/images/real/cup-tiramisu-books.jpg",
    alt: "Cappuccino in the yellow house cup and a tiramisu glass, bookshelves behind",
    width: 215,
    height: 280,
    subject: "House cappuccino and tiramisu by the bookshelf wall",
  },
  cappuccinoMacaron: {
    src: "/images/real/cappuccino-macaron.jpg",
    alt: "Yellow cup of cappuccino with a pink macaron on a yellow saucer",
    width: 215,
    height: 280,
    subject: "Cappuccino and macaron on the yellow saucers",
  },
  glassLatte: {
    src: "/images/real/glass-latte.jpg",
    alt: "Milk coffee with a swirl of foam served in a ribbed glass",
    width: 215,
    height: 280,
    subject: "Latte in glass",
  },
  icedLatteTerrace: {
    src: "/images/real/iced-latte-terrace.jpg",
    alt: "Iced latte in a takeaway cup and a macaron on the terrace table",
    width: 215,
    height: 280,
    subject: "Iced coffee on the terrace",
  },
  cappuccinoTerrace: {
    src: "/images/real/cappuccino-terrace.jpg",
    alt: "Yellow cup of cappuccino on a terrace table with the street behind",
    width: 215,
    height: 280,
    subject: "Cappuccino on the terrace",
  },
  dessertTiramisu: {
    src: "/images/real/dessert-tiramisu.jpg",
    alt: "Tiramisu dusted with cocoa, served in a glass on the wooden counter",
    width: 215,
    height: 280,
    subject: "House tiramisu",
  },
  boardLeft: {
    src: "/images/real/board-left.jpg",
    alt: "The café's handwritten menu board, left sheet",
    width: 140,
    height: 140,
    subject: "Menu board, left sheet",
  },
  boardRight: {
    src: "/images/real/board-right.jpg",
    alt: "The café's handwritten menu board, right sheet",
    width: 140,
    height: 140,
    subject: "Menu board, right sheet",
  },
  stillShelves: {
    src: "/images/real/poster-shelves.jpg",
    alt: "The bookshelf wall in yellow, framed certificates and the hanging lamp",
    width: 360,
    height: 640,
    subject: "Bookshelf wall",
  },
  stillTable: {
    src: "/images/real/still-table.jpg",
    alt: "Long wooden table and chairs under framed artwork",
    width: 360,
    height: 640,
    subject: "Communal table and art wall",
  },
  stillSofa: {
    src: "/images/real/poster-lounge.jpg",
    alt: "The yellow sofa corner with red cushions and plants",
    width: 360,
    height: 640,
    subject: "Sofa corner",
  },
  stillArchway: {
    src: "/images/real/still-archway.jpg",
    alt: "The white archway leading to the bar, pendant lamp overhead",
    width: 360,
    height: 640,
    subject: "Archway to the bar",
  },
} as const satisfies Record<string, RealPhoto>;

export type PhotoKey = keyof typeof photos;
export type VideoKey = keyof typeof videos;
