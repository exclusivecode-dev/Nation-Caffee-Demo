/**
 * Reviews — real customer reviews from Coffee Nation's Google Maps
 * listing, quoted as written. Nothing invented: every name, rating and
 * word below comes from the source list supplied by the business.
 *
 * Rules kept here:
 *  - No invented names, ratings, dates or quotes.
 *  - Long reviews may appear as excerpts; `excerpt: true` marks the
 *    ones trimmed for length (ellipsis preserved from the source).
 *  - Reviews stay in the language they were written in (English) —
 *    authenticity over localisation.
 */

export interface Review {
  id: string;
  name: string;
  /** All supplied reviews are 5-star. Kept explicit for honesty. */
  rating: 5;
  quote: string;
  excerpt?: boolean;
}

export const REVIEWS: Review[] = [
  {
    id: "michael-sturmer",
    name: "Michael Sturmer",
    rating: 5,
    quote:
      "There are many excellent coffee shops in this neighborhood but this was my favorite due to the quality of the drinks and atmosphere. They do their own roasting and the pour overs and batch brews were some of the best I’ve had anywhere in …",
    excerpt: true,
  },
  {
    id: "alberto-balam",
    name: "Alberto Balam Navarro-Medina",
    rating: 5,
    quote:
      "Best coffee in Tashkent. They roast their own beans and have everything from a V60 to the best mochi cookies you’ll find to accompany their excellent cappuccinos.",
  },
  {
    id: "alvaro-castro",
    name: "Álvaro Castro-Castilla",
    rating: 5,
    quote:
      "Great place. Best flat white in Tashkent, good music at a low volume, and solid internet. I like the atmosphere.",
  },
  {
    id: "matthew-swanson",
    name: "Matthew Swanson",
    rating: 5,
    quote:
      "Great selection of beans to choose from. Barista was helpful in selecting something to try. I had a V60 and while waiting I was offered to taste their batch filter brew which was excellent.",
  },
  {
    id: "tazman-osborne",
    name: "Tazman Osborne",
    rating: 5,
    quote: "Best coffee I’ve had in Central Asia.",
  },
  {
    id: "reem-ha",
    name: "reem ha",
    rating: 5,
    quote:
      "The only coffee shop I found with V60 in all of Uzbekistan! And it turned out to be amazing!",
  },
  {
    id: "julien-serra",
    name: "Julien Serra",
    rating: 5,
    quote:
      "Excellent coffee, excellent banana bread. Small, quiet terrace under the trees. Nothing to complain about 👌",
  },
  {
    id: "drounaym",
    name: "drounaym",
    rating: 5,
    quote:
      "It has air conditioning, power outlets, and WiFi; the macarons and coffee are quite good.",
  },
  {
    id: "chihiro-komoike",
    name: "chihiro komoike",
    rating: 5,
    quote:
      "Cute interior, friendly staff, delicious coffee and cake! Thank you! They were able to provide oat milk, which was great!",
  },
  {
    id: "hasan-safarov",
    name: "Hasan Safarov",
    rating: 5,
    quote:
      "So, so delicious! I ordered V60-coffee, and have tasted the descriptors for the first time. The staff is very friendly and communicative. Recommend for sure.",
  },
  {
    id: "polina-dolgopolova",
    name: "Polina Dolgopolova",
    rating: 5,
    quote:
      "What a wonderful coffee shop! It's very cozy, the coffee is delicious, the internet is great for work, and there are plenty of books on the shelves. The baristas are all friendly.",
  },
  {
    id: "vladimir-shchichko",
    name: "Владимир Щичко",
    rating: 5,
    quote:
      "An excellent coffee shop with European-standard coffee preparation. They roast their own beans well, and they also offer specialty coffee. Coffee accessories are available for purchase.",
  },
];

/** Search link — never a fabricated listing URL. */
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Coffee+Nation+Afrosiab+14%2F1+Tashkent";
