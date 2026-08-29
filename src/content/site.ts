/**
 * Coffee Nation — central site settings.
 * ─────────────────────────────────────────────────────────────
 * Everything a client would need to change (name, contacts, hours,
 * socials, map links, legal text) lives HERE, not in components.
 *
 * Data hygiene: values with `source` comments were verified against
 * public listings/social profiles (2024–2025). Anything uncertain is
 * marked and must be confirmed before production use.
 */

export const siteSettings = {
  name: "Coffee Nation",
  shortName: "CN",
  legalName: 'OOO «Coffee Nation»',
  /** Self-description the brand uses on Instagram — paraphrased, not invented. */
  brandSelfDescription:
    "Your ideal place for coffee experiments and enjoyment",
  tagline: "Specialty coffee, roasted in Tashkent",
  metaDescription:
    "Coffee Nation is a specialty coffee roastery and café on Afrosiab Street in Tashkent — small-batch roasting, alternative brewing, masterclasses and a room built for slow mornings.",
  conceptNotice:
    "This website is an independent design concept created for demonstration. It is not an official Coffee Nation website, and no partnership or approval is implied.",
  conceptNoticeShort: "Independent design concept — not the official website.",
  /** Shown wherever prices from dated public listings appear. */
  priceDisclaimer:
    "Prices are indicative, collected from public delivery listings (2024–2025). Current prices may differ — please confirm in store.",
} as const;

export const contact = {
  /** Verified via Yandex Maps + Facebook page. */
  phoneDisplay: "+998 99 222 50 49",
  phoneHref: "tel:+998992225049",
  /**
   * No public email address could be verified, so the site intentionally
   * routes written inquiries through its own forms and Instagram DMs.
   */
  instagramDm: "https://instagram.com/coffeenation.uz",
  responseNote: "We answer during opening hours — usually within the day.",
} as const;

export const location = {
  street: "Afrosiab Street 14/1",
  city: "Tashkent",
  country: "Uzbekistan",
  district: "Mirabad district",
  transit: "Near Oybek metro station, just behind the former Hotel Russia",
  full: "Afrosiab Street 14/1, Tashkent, Uzbekistan",
  /**
   * Map links use name+address search so they stay correct even if our
   * approximate coordinates drift. Coordinates below are approximate
   * (Afrosiab / Oybek area) and only used for the map frame.
   */
  links: {
    yandex: "https://yandex.com/maps/?text=Coffee%20Nation%2C%20Afrosiab%2014%2F1%2C%20Tashkent",
    google:
      "https://www.google.com/maps/search/?api=1&query=Coffee+Nation+Afrosiab+14%2F1+Tashkent",
  },
  /** Approximate — neighborhood level only. */
  coordinatesApprox: { lat: 41.3117, lng: 69.2784 } as const,
} as const;

/** Verified: Instagram bio "08:00 – 21:00, вск 10:00–21:00" + ayle.ru listing agree. */
export const openingHours = [
  { days: "Monday — Saturday", time: "08:00 – 21:00" },
  { days: "Sunday", time: "10:00 – 21:00" },
] as const;

export const socials = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@coffeenation.uz",
    href: "https://instagram.com/coffeenation.uz",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Coffee Nation Uzbekistan",
    href: "https://www.facebook.com/coffeenation.uz",
  },
] as const;

/** Single-page navigation (anchored sections on `/`). */
export const navigation = [
  { id: "coffee", label: "Coffee" },
  { id: "find-your-cup", label: "Find your cup" },
  { id: "bean-to-cup", label: "Craft" },
  { id: "roastery", label: "Beans" },
  { id: "space", label: "Space" },
  { id: "reviews", label: "Reviews" },
  { id: "story", label: "Story" },
  { id: "learn", label: "Learn" },
  { id: "wholesale", label: "Wholesale" },
  { id: "faq", label: "FAQ" },
  { id: "visit", label: "Visit" },
] as const;

export type NavigationItem = (typeof navigation)[number];

/**
 * Primary navigation — the short, clear set shown in the desktop bar.
 * Everything else stays reachable by scroll, the mobile sheet and the
 * footer index. Six entries, no noise.
 */
export const primaryNavigation = [
  { id: "coffee", label: "Coffee" },
  { id: "find-your-cup", label: "Find your cup" },
  { id: "bean-to-cup", label: "Craft" },
  { id: "space", label: "Space" },
  { id: "reviews", label: "Reviews" },
  { id: "visit", label: "Visit" },
] as const;
