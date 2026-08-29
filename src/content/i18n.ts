/**
 * Coffee Nation — trilingual dictionary (EN / RU / UZ).
 * ─────────────────────────────────────────────────────────────
 * The site launches in English and switches fully to Russian or
 * Uzbek: navigation, hero, menu, quiz, forms, story, FAQ, footer —
 * everything. RU matters because the business's own Instagram voice
 * is Russian; UZ because it is the national language of the café's
 * home city (Tashkent / Toshkent).
 *
 * Design rules:
 *  - `en` defines the SHAPE (source of truth); `ru` and `uz` must
 *    match it exactly (enforced at type level, incl. array lengths).
 *  - Long-form content bodies (menu items, FAQ, chapters, …) live in
 *    their own content files; translations are overrides by `id` in
 *    i18n-ru-content.ts / i18n-uz-content.ts, merged by `localize()`.
 *  - The dictionary may hold formatting functions (prices, pluralized
 *    lines) so components never branch on language.
 *  - Uzbek orthography: Latin script with oʻ / gʻ (U+02BB, covered by
 *    the standard Google-fonts latin subset — no extra subsets needed).
 */

export type Lang = "en" | "ru" | "uz";

import { uz } from "@/content/i18n-uz";

/** Literal→primitive widening so `ru` can differ in copy, not in shape. */
type Widen<T> = T extends readonly unknown[]
  ? { -readonly [K in keyof T]: Widen<T[K]> }
  : T extends string
    ? string
    : T extends number
      ? number
      : T extends boolean
        ? boolean
        : T extends (...args: never[]) => unknown
          ? T
          : { -readonly [K in keyof T]: Widen<T[K]> };

const en = {
  docTitle: "Coffee Nation — Specialty coffee, roasted in Tashkent",

  langSwitch: {
    label: "Language",
    en: "EN",
    ru: "РУ",
    uz: "UZ",
  },

  nav: {
    labels: {
      coffee: "Coffee",
      "find-your-cup": "Find your cup",
      "bean-to-cup": "Craft",
      roastery: "Beans",
      space: "Space",
      reviews: "Reviews",
      story: "Story",
      learn: "Learn",
      wholesale: "Wholesale",
      faq: "FAQ",
      visit: "Visit",
    },
    planVisit: "Plan a visit",
    sheetTagline: "Tashkent · Est. craft",
    menuOpenAria: "Open menu",
    callAria: (phone: string) => `Call Coffee Nation at ${phone}`,
    phoneNote: "Afrosiab 14/1",
  },

  hero: {
    kicker: "Tashkent · Specialty coffee roastery & café",
    titlePre: "Coffee worth ",
    titleEm: "exploring",
    sub: "Roasted in small batches on Afrosiab Street. Poured in a room built for slow mornings, long conversations and curious palates.",
    ctaPrimary: "Explore the coffee",
    ctaSecondary: "Meet Coffee Nation",
    scrollHint: "Scroll for the full story",
    daysMonSat: "Mon–Sat",
    daysSun: "Sun",
    greeting: {
      morning: "Good morning from Tashkent",
      afternoon: "Good afternoon from Tashkent",
      evening: "Good evening from Tashkent",
      night: "Still up? So is the espresso machine",
    },
  },

  film: {
    kicker: "The room, in motion",
    titlePre: "Three short takes from ",
    titleEm: "the room",
    titlePost: ".",
    lede: "Filmed inside Coffee Nation — the pour, the shelves, the corner sofa. Scroll, and the film plays with you.",
    scrollHint: "Scroll to play",
    chapters: [
      {
        label: "01 · The pour",
        caption: "Filter coffee, off the brew bar, into the house cup.",
      },
      {
        label: "02 · The shelves",
        caption: "Books, yellow walls and a long wooden table.",
      },
      {
        label: "03 · The corner",
        caption: "The sofa corner where afternoons run long.",
      },
    ],
    filmNote: "Filmed in the café · no sound",
    endNote: "That is the room. The rest is taste.",
  },

  reviews: {
    kicker: "Reviews",
    titlePre: "What people ",
    titleEm: "write",
    titlePost: ".",
    lede: "Real reviews from the café's Google Maps listing — quoted as written, lightly trimmed for length.",
    sourceLabel: "Google Maps reviews",
    viewOnGoogle: "Open in Google Maps",
  },

  coffee: {
    kicker: "The Coffee",
    titlePre: "Start with the ",
    titleEm: "cup",
    titlePost: ".",
    lede: "Espresso classics, slow filter methods, cold builds and one citrus signature the regulars keep coming back for. This is the board, more or less as it hangs behind the bar.",
    filters: {
      all: "All",
      espresso: "Espresso",
      filter: "Filter",
      cold: "Cold",
      signature: "Signature",
      "non-coffee": "Not coffee",
      dessert: "Dessert",
    },
    blurbs: {
      all: "The full board — pick a mood on the left if you already have one.",
      espresso: "The core of the house roast, pulled short and honest.",
      filter: "Slow methods for beans that have something to say.",
      cold: "Cold-built drinks for Tashkent afternoons.",
      signature: "The experimental side of the bar.",
      "non-coffee": "For the person across the table who orders cacao.",
      dessert: "Something small to finish the cup with.",
    },
    searchPlaceholder: "Search the menu — “latte”, “tonic”…",
    searchLabel: "Search the menu",
    clearSearch: "Clear search",
    save: "Save to tray",
    saved: "In your tray",
    saveAria: (name: string) => `Save ${name} to your tray`,
    savedAria: (name: string) => `${name} is in your tray — remove`,
    savedNote: "Saved. Open the tray (bottom-left) to ask about everything at once.",
    resultsFound: (n: number) => `Found: ${n}`,
    emptyState: "Nothing matches that — try another word or category.",
    emptyFilter: "Nothing on this shelf yet — try another category.",
    priceNote:
      "Prices collected from public listings (2024–2025) — confirm current prices in store.",
    askInStore: "Ask in store",
    priceK: (k: number) => `${k}k UZS`,
    signatureChip: "Signature",
    verifiedBadge: "verified listing",
    verifiedTitle:
      "Name, size and price confirmed in public listings (2024–2025)",
    detailsAria: (name: string) => `Details: ${name}`,
    dialog: {
      priceLabel: "Price",
      volumeLabel: "Volume",
      categoryLabel: "Category",
      findSimilar: "Find a similar cup",
      askCta: "Ask about this drink",
      askMessage: (name: string) =>
        `Hello! I'd like to ask about "${name}" — current price and availability, please.`,
    },
  },

  fyc: {
    kicker: "Find your cup",
    titlePre: "Not sure? Let the bar ",
    titleEm: "read you",
    titlePost: ".",
    lede: "Three small questions. Our engine matches your answers against the actual menu — the same way a barista would steer you after one look at your face.",
    bullets: [
      "Built on the real menu, not a marketing gimmick",
      "Honest about intensity, milk and temperature",
      "Every answer stays in your browser session only",
    ],
    stepOf: (step: string, total: string) => `Step ${step} / ${total}`,
    tasteQuestion: "What should the cup lean towards?",
    tastes: {
      chocolate: { label: "Rich & chocolatey", hint: "Cocoa, nuts, round body" },
      fruity: { label: "Fruity & bright", hint: "Berries, citrus, sparkle" },
      floral: { label: "Floral & delicate", hint: "Jasmine, honey, tea-like" },
      sweet: { label: "Sweet & balanced", hint: "Caramel, gentle, easy" },
      experimental: { label: "Something unusual", hint: "Surprise me, I'm curious" },
    },
    brewQuestion: "How do you like it brewed?",
    brews: {
      espresso: { label: "Espresso-based", hint: "Machine at the counter" },
      filter: { label: "Filter / batch", hint: "Brewed by the pot" },
      frenchpress: { label: "French press", hint: "Immersed & full-bodied" },
      pourover: { label: "Pour over", hint: "One slow cup" },
      any: { label: "Doesn't matter", hint: "Taste decides, not method" },
    },
    finalQuestion: "Two last things.",
    milkQuestion: "Where do you stand on milk?",
    milkYes: "Yes to milk",
    milkNo: "Black, please",
    tempQuestion: "Temperature?",
    tempHot: "Hot is fine",
    tempCold: "Something cold",
    back: "Back",
    continue: "Continue",
    findCta: "Find my cup",
    loadingTitle: "Reading the roast logs…",
    loadingSub: "Matching your answers against the menu.",
    error:
      "The taste engine didn't answer. Check your connection and try again — or just ask at the bar, we love this game.",
    yourMatch: "Your match",
    startOver: "Start over",
    topMatch: (score: string) => `Top match · ${score} pts`,
    metaTemp: { cold: "Cold", hot: "Hot", either: "Hot or cold" },
    metaMilk: { with: "Milk-forward", either: "Milk optional", without: "No milk needed" },
    intensity: ["Very gentle", "Gentle", "Medium", "Bold", "Intense"],
    comeTaste: "Come taste it",
    seeBoard: "See the full board",
    copyMyMatch: "Copy my match",
    copied: "Copied — see you at the bar",
    copyLink: "Copy link",
    linkCopied: "Link copied — results included",
    saveMatch: "Save my match",
    savedMatch: "In your tray",
    alsoWorth: "Also worth trying",
    profileTitle: "Its actual flavor profile",
    profileHint:
      "The same numbers the engine matched against — straight from the board dataset.",
    yourPick: "your pick",
    copyText: (name: string, tagline: string, alternates: string) =>
      [
        `My Coffee Nation match: ${name} — ${tagline}.`,
        alternates ? `Also worth trying: ${alternates}.` : "",
        `Find yours at Coffee Nation, Afrosiab 14/1, Tashkent ☕`,
      ]
        .filter(Boolean)
        .join(" "),
  },

  btc: {
    kicker: "From bean to cup",
    titlePre: "Five steps. ",
    titleEm: "Zero shortcuts.",
    lede: "The distance between a green seed and the cup in your hands is the whole craft. Here is how Coffee Nation walks it — every day, in that order.",
    stages: {
      "01": {
        title: "Source",
        heading: "Green coffee, chosen by taste",
        body: "Lots are picked the slow way — cupped, compared, argued over — never ordered off a price list. If a harvest doesn't taste like the last one, we say so and adjust.",
      },
      "02": {
        title: "Roast",
        heading: "Small batches, honest profiles",
        body: "Roasting happens in-house, in batches small enough to correct mid-run. Every profile is drawn around the lot in the drum — not around a fixed number.",
      },
      "03": {
        title: "Grind",
        heading: "Ground for the method",
        body: "Espresso, moka, press, pour over — grind size decides everything. Buy beans to take home and we grind them for exactly the way you brew.",
      },
      "04": {
        title: "Brew",
        heading: "Recipes, dialed in daily",
        body: "Every morning starts the same way: dial in, taste, adjust. The bar runs on recipes written in grams and seconds — so your cup tastes the same on Tuesday as it did on Saturday.",
      },
      "05": {
        title: "Cup",
        heading: "And then — the point",
        body: "All of that craft exists for one quiet moment: the first sip. Warm cup, right room, no rush. That part has been the plan all along.",
      },
    },
  },

  roastery: {
    kicker: "Roastery & shop",
    titlePre: "Take the roast ",
    titleEm: "home",
    titlePost: ".",
    lede: "Everything we pour at the bar, you can carry out the door — beans ground to your method, brew gear from the shelf, and advice that comes free with both.",
    bannerKicker: "The roastery · same room as the bar",
    principles: [
      {
        title: "Small batches",
        body: "Roasted in-house, in batches small enough to taste-correct every single run.",
      },
      {
        title: "Ground to order",
        body: "Buy beans for home and we grind them for your exact method — espresso, moka, press, pour over.",
      },
      {
        title: "Rotating roast",
        body: "The batch brew and filter selection change as new lots come in. Ask what's on the bar this week.",
      },
    ],
    filters: { all: "Everything", beans: "Beans", equipment: "Equipment" },
    productTypeAria: "Product type",
    grindLegend: "Pick your grind",
    grinds: {
      whole: "Whole beans",
      espresso: "For espresso",
      filter: "For filter",
      press: "For french press",
      moka: "For moka",
    },
    askAboutThis: "Ask about this",
    shopNote:
      "Stock rotates with the roast schedule. Current origins and prices are confirmed in store or over the phone.",
    askBeans: (name: string, grind: string) =>
      `Hello! I'd like to ask about "${name}" — ${grind.toLowerCase()}. Current price and availability, please.`,
    askOther: (name: string, availability: string) =>
      `Hello! I'd like to ask about "${name}" (${availability.toLowerCase()}) — current price and availability, please.`,
  },

  space: {
    kicker: "The Space",
    titlePre: "A room that lets you ",
    titleEm: "stay",
    titlePost: ".",
    lede: "Wooden tables under big light, bookshelves that actually get read, plants that clearly belong to someone. People come to drink well — and stay to think, talk, study or do absolutely nothing.",
    quoteSource: "— how the team describes the place on Instagram",
    moods: [
      {
        title: "Read something",
        body: "Shelves of books by the wall — bring yours back, swap one, or lose an afternoon in someone else's.",
      },
      {
        title: "Work calmly",
        body: "Tables that welcome laptops, sockets within reach, and coffee refills that understand deadlines.",
      },
      {
        title: "Sit with plants",
        body: "Greenery everywhere the light lands. It changes the acoustics of a room, honestly.",
      },
      {
        title: "Talk to strangers",
        body: "The counter is close to the tables. Coffee questions get real answers, and answers become conversations.",
      },
    ],
  },

  story: {
    kicker: "Our story",
    titlePre: "It started with a ",
    titleEm: "question",
    titlePost: ".",
    lede: "Coffee Nation wasn't designed in a boardroom. It grew the way good coffee does — slowly, with attention, one honest decision at a time.",
    figcaption: "Tastings at the roastery — where every roast decision gets argued out.",
    signalsNote:
      "Numbers above are real and dated. We believe sources belong next to statistics.",
  },

  learn: {
    kicker: "Learn",
    titlePre: "Coffee is a skill. ",
    titleEm: "Borrow ours.",
    intro:
      "Masterclasses are a regular part of the week here — for people who are simply curious and for people who pull shots for a living. Formats below are real; dates are announced on Instagram.",
    eventSlot: "Next dates: announced on Instagram — spots are limited per group.",
    askDates: "Ask about dates",
    cta: "Dates and seats are announced on Instagram — or just ask and we'll tell you what's coming up.",
    lexiconKicker: "Coffee lexicon",
    lexiconTitle: "Words you'll hear at the bar",
    lexiconHint: "Tap a card to flip it",
    brew: {
      kicker: "Brew math",
      title: "Dial in your cup at home",
      intro:
        "Industry-standard starting ratios — the same arithmetic the bar dials in with every morning. Weigh, taste, adjust, repeat.",
      methodLabel: "Method",
      sliderWater: "Water in the brew",
      sliderDose: "Coffee in the basket",
      coffeeOut: "Coffee",
      waterOut: "Water",
      yieldOut: "Yield",
      grindOut: "Grind",
      timeOut: "Time",
      tempOut: "Water temp",
      cupsOut: (n: number) => `≈ ${n} cup${n === 1 ? "" : "s"} (250 ml)`,
      doubleShot: "≈ 1 double shot",
      disclaimer:
        "Generic starting points, not commandments — every bean pulls differently. The bar re-dials its recipes daily.",
      methods: {
        "pour-over": {
          label: "Pour over (V60)",
          grind: "Medium-fine",
          time: "3 – 3.5 min",
          temp: "92 – 96 °C",
          note: "Bloom with twice the coffee's weight in water, then pour in slow spirals.",
        },
        "french-press": {
          label: "French press",
          grind: "Coarse",
          time: "4 min",
          temp: "92 – 96 °C",
          note: "Break the crust at four minutes, skim the foam, wait, then pour.",
        },
        espresso: {
          label: "Espresso",
          grind: "Fine",
          time: "25 – 30 s",
          temp: "92 – 94 °C",
          note: "The 1:2 rule: 18 g in, 36 g out, in under half a minute.",
        },
        moka: {
          label: "Moka pot",
          grind: "Fine-medium",
          time: "4 – 5 min",
          temp: "Just off the boil",
          note: "Fill to the valve, keep the heat medium, pull it off early.",
        },
        "cold-brew": {
          label: "Cold brew",
          grind: "Extra coarse",
          time: "12 – 16 h",
          temp: "Cold, in the fridge",
          note: "Steep cold, strain, then dilute 1:1 and pour over ice.",
        },
      },
    },
    audiences: {
      curious: "For the curious",
      "home barista": "Home baristas",
      professional: "Professionals",
    },
    difficulties: {
      "First cup": "First cup",
      "Getting serious": "Getting serious",
      Professional: "Professional",
    },
    askMessage: (title: string) =>
      `Hello! I'd like to know about the next "${title}" masterclass — dates, spots and price, please.`,
  },

  wholesale: {
    kicker: "Wholesale",
    titlePre: "Your counter, ",
    titleEm: "our roast",
    titlePost: ".",
    intro:
      "We supply roasted coffee, equipment knowledge and barista training to cafés, restaurants and offices across Tashkent.",
    audiences: ["Cafés", "Restaurants", "Offices", "Hotels & hospitality"],
    howItWorks: "How it works",
    quote: "“We answer during opening hours.”",
    quoteSub: "Urgent? Call the bar directly — a human picks up, not a menu.",
    formKicker: "Wholesale inquiry",
    formTitle: "Tell us about your business.",
    businessTypes: {
      cafe: "Café / coffee shop",
      restaurant: "Restaurant",
      office: "Office",
      hotel: "Hotel / hospitality",
      other: "Something else",
    },
    volumes: {
      "under-10kg": "Under 10 kg / month",
      "10-50kg": "10 – 50 kg / month",
      "50-100kg": "50 – 100 kg / month",
      "over-100kg": "Over 100 kg / month",
      "not-sure": "Not sure yet",
    },
    typePlaceholder: "Choose one",
    volumePlaceholder: "Roughly how much coffee?",
    businessLabel: "Business type",
    volumeLabel: "Expected volume",
    interestsQuestion: "What are you interested in?",
    interests: {
      beans: "Beans",
      grinding: "Grinding",
      equipment: "Equipment",
      training: "Training",
      "barista-support": "Barista support",
    },
    aboutSetupLabel: "About your setup",
    aboutSetupPh:
      "Your machine(s), how many cups a day, what you pour now — anything helps.",
    directNote: "Straight to the roastery's inbox — no call centers involved.",
    sendCta: "Send inquiry",
    successTitle: "Inquiry received.",
    successBody:
      "Thank you — it's in our book. Expect a reply during opening hours, usually within the day. Want to speed things up? Call the bar directly.",
  },

  faq: {
    kicker: "Good to know",
    titlePre: "Questions people ",
    titleEm: "actually ask",
    titlePost: ".",
    lede: "The short version of what we answer at the counter every day. Anything missing — call, DM, or use the form below.",
  },

  visit: {
    kicker: "Visit",
    titlePre: "Come as you are. ",
    titleEm: "Leave caffeinated.",
    lede: "One address, one room, one roastery. Behind the former Hotel Russia, a short walk from Oybek metro — look for the smell of roast in the morning.",
    addressLabel: "Address",
    hoursLabel: "Hours",
    days: {
      "Monday — Saturday": "Monday — Saturday",
      Sunday: "Sunday",
    },
    callUs: "Call us",
    faster: "Faster than any form",
    dmsOpen: "DMs open during opening hours",
    localTimeLabel: "Local time in Tashkent",
    todayChip: "Today",
    transitNote: (transit: string) => transit,
  },

  contact: {
    kicker: "Contact",
    titlePre: "Write to us. ",
    titleEm: "We actually read.",
    lede: "A question about beans, an event idea, a collaboration, or just a thank-you note for the barista — it all lands in the same attentive inbox.",
    whatsThis: "What's this about?",
    topics: {
      general: "General",
      wholesale: "Wholesale",
      events: "Events & masterclasses",
      collaboration: "Collaboration",
      shop: "Coffee & shop",
    },
    sendCta: "Send message",
    successTitle: "Message sent.",
    successBody:
      "Thank you — it's in our book and we'll reply during opening hours, usually within the day. If it's urgent, the phone is faster.",
  },

  forms: {
    nameLabel: "Your name",
    namePh: "How should we address you?",
    namePhShort: "Marat",
    emailLabel: "Email",
    businessEmailPh: "you@business.uz",
    phoneLabel: "Phone",
    phonePh: "+998 … (if you prefer a call back)",
    phonePhShort: "+998 …",
    messageLabel: "Message",
    messagePh: "Write freely — we read everything.",
    businessNameLabel: "Business name",
    businessNamePh: "Café on the corner",
    consent:
      "I agree that this inquiry and my contact details may be stored so the team can answer me. Nothing is shared with third parties.",
    optional: "optional",
    sending: "Sending…",
    sendAnother: "Send another message",
    topError: "A couple of fields need attention — see the marks below.",
    networkError:
      "Network trouble — your message didn't leave the building. Try again, or call us.",
    genericError: "Something went wrong. Please try again.",
    responseNote: "We answer during opening hours — usually within the day.",
  },

  status: {
    openShort: "Open now",
    closedShort: "Closed",
    open: (time: string) => `Open now — closes at ${time}`,
    closingSoon: (time: string) => `Open now — last pour before ${time}`,
    opensToday: (time: string) => `Opens today at ${time}`,
    opensTomorrow: (time: string) => `Opens tomorrow at ${time}`,
    title: "Computed from published opening hours · Asia/Tashkent",
  },

  footer: {
    explore: "Explore",
    hours: "Hours",
    findUs: "Find us",
    yandexLink: "Open in Yandex Maps",
    builtLine: "Concept v1 · Built with care in Tashkent",
    colophon: "Set in Fraunces, Inter & JetBrains Mono · photography & film: Coffee Nation's own",
    aboutLine:
      "Specialty coffee, roasted in Tashkent. Your ideal place for coffee experiments and enjoyment — Afrosiab Street 14/1.",
    conceptShort: "Independent design concept — not the official website.",
  },

  tray: {
    label: "Your tray",
    openAria: (n: number) => `Your tray — ${n} saved item${n === 1 ? "" : "s"}`,
    emptyTitle: "Nothing on the tray yet",
    emptyBody:
      "Tap the bookmark on any drink on the board, a quiz match or a bag of beans — they gather here so you can ask about everything in one message.",
    removeAria: (name: string) => `Remove ${name} from your tray`,
    askAll: "Ask about all of these",
    askMessage: (names: string) =>
      `Hello! I'd like to ask about: ${names} — availability and current prices, please.`,
    clear: "Clear the tray",
    countLine: (n: number) => `${n} item${n === 1 ? "" : "s"} set aside`,
  },

  concept: {
    trigger: "About this concept",
    title: "About this concept",
    intro:
      "This website is an independent design concept created for demonstration. It is not an official Coffee Nation website, and no partnership or approval is implied. It was built as a proposal: “here is what a more immersive digital experience for Coffee Nation could feel like.”",
    imagery: {
      kicker: "Imagery",
      body: "Photography and video on this site were provided by Coffee Nation — real shots of the room, the drinks and the menu boards, shown at their native sizes. They can be replaced with commissioned photography as it becomes available.",
    },
    facts: {
      kicker: "Facts & prices",
      body: "Address, phone, hours, social profiles and menu items were collected from public listings and the business's own profiles (2024–2025). Prices are indicative and marked as such. No testimonials, awards or statistics were invented.",
    },
    custom: {
      kicker: "Customization",
      body: "Menu, products, story, contact details, colors and imagery live in a single structured content layer — the whole site can be re-skinned or updated without redesigning it.",
    },
  },

  mobileBar: {
    label: "Quick actions",
    findCup: "Find your cup",
    call: "Call",
    map: "Map",
  },

  a11y: {
    skipToContent: "Skip to content",
    backToTop: "Back to top",
    printMenu: "Print the menu",
  },
} as const;

export type UiStrings = Widen<typeof en>;

// ────────────────────────────────────────────────────────────────────────
//  Russian dictionary — the brand's own audience speaks RU
// ────────────────────────────────────────────────────────────────────────

const ru: UiStrings = {
  docTitle: "Coffee Nation — спешелти-кофе, обжаренный в Ташкенте",

  langSwitch: {
    label: "Язык",
    en: "EN",
    ru: "РУ",
    uz: "UZ",
  },

  nav: {
    labels: {
      coffee: "Кофе",
      "find-your-cup": "Своя чашка",
      "bean-to-cup": "Ремесло",
      roastery: "Зерно",
      space: "Пространство",
      reviews: "Отзывы",
      story: "История",
      learn: "Мастер-классы",
      wholesale: "Опт",
      faq: "Вопросы",
      visit: "Визит",
    },
    planVisit: "Как нас найти",
    sheetTagline: "Ташкент · ремесло в основе",
    menuOpenAria: "Открыть меню",
    callAria: (phone: string) => `Позвонить в Coffee Nation: ${phone}`,
    phoneNote: "Афросиаб, 14/1",
  },

  hero: {
    kicker: "Ташкент · спешелти-обжарка и кофейня",
    titlePre: "Кофе, который хочется ",
    titleEm: "исследовать",
    sub: "Обжариваем малыми партиями на Афросиаб, 14/1. Наливаем в зале, созданном для медленных утр, долгих разговоров и любопытных вкусов.",
    ctaPrimary: "Смотреть кофе",
    ctaSecondary: "Познакомиться ближе",
    scrollHint: "Листайте — вся история ниже",
    daysMonSat: "Пн–Сб",
    daysSun: "Вс",
    greeting: {
      morning: "Доброе утро из Ташкента",
      afternoon: "Добрый день из Ташкента",
      evening: "Добрый вечер из Ташкента",
      night: "Не спится? Кофемашина тоже",
    },
  },

  film: {
    kicker: "Комната в движении",
    titlePre: "Три коротких кадра из ",
    titleEm: "зала",
    titlePost: ".",
    lede: "Снято внутри Coffee Nation — налив, полки, угловой диван. Листайте — и фильм проигрывается вместе с вами.",
    scrollHint: "Листайте, чтобы включить",
    chapters: [
      {
        label: "01 · Налив",
        caption: "Фильт-кофе с барной стойки — в фирменную жёлтую чашку.",
      },
      {
        label: "02 · Полки",
        caption: "Книги, жёлтые стены и длинный деревянный стол.",
      },
      {
        label: "03 · Уголок",
        caption: "Диван в углу, где послеполуденные разговоры затягиваются.",
      },
    ],
    filmNote: "Снято в кофейне · без звука",
    endNote: "Это — зал. Дальше — вкус.",
  },

  reviews: {
    kicker: "Отзывы",
    titlePre: "Что пишут ",
    titleEm: "гости",
    titlePost: ".",
    lede: "Настоящие отзывы из карточки кофейни в Google Maps — цитируются как написаны, немного сокращены по длине.",
    sourceLabel: "Отзывы из Google Maps",
    viewOnGoogle: "Открыть в Google Maps",
  },

  coffee: {
    kicker: "Кофе",
    titlePre: "Начните с ",
    titleEm: "чашки",
    titlePost: ".",
    lede: "Классика на эспрессо, медленные фильтры, холодные сборки и один цитрусовый фирменный, за которым возвращаются постоянники. Это доска — примерно как она висит за баром.",
    filters: {
      all: "Всё",
      espresso: "Эспрессо",
      filter: "Фильтр",
      cold: "Холод",
      signature: "Фирменные",
      "non-coffee": "Не кофе",
      dessert: "Десерты",
    },
    blurbs: {
      all: "Вся доска — выберите настроение слева, если оно у вас уже есть.",
      espresso: "Основа хаус-обжарки — коротко и честно.",
      filter: "Медленные методы для зерна, которому есть что сказать.",
      cold: "Холодные сборки для ташкентских послеобедий.",
      signature: "Экспериментальная сторона стойки.",
      "non-coffee": "Для человека напротив, который заказывает какао.",
      dessert: "Что-то маленькое на финише чашки.",
    },
    searchPlaceholder: "Найти в меню — «латте», «тоник»…",
    save: "Сохранить в поднос",
    saved: "На подносе",
    saveAria: (name: string) => `Сохранить «${name}» на поднос`,
    savedAria: (name: string) => `«${name}» на подносе — убрать`,
    savedNote: "Готово. Откройте поднос (внизу слева), чтобы спросить обо всём сразу.",
    searchLabel: "Поиск по меню",
    clearSearch: "Сбросить поиск",
    resultsFound: (n: number) => `Найдено: ${n}`,
    emptyState: "По запросу ничего не нашлось — попробуйте другое слово или категорию.",
    emptyFilter: "На этой полке пока пусто — попробуйте другую категорию.",
    priceNote: "Цены собраны из публичных листингов (2024–2025) — актуальные уточняйте в зале.",
    askInStore: "Спросите в зале",
    priceK: (k: number) => `${k} тыс. сум`,
    signatureChip: "Фирменный",
    verifiedBadge: "подтверждено листингом",
    verifiedTitle: "Название, объём и цена подтверждены публичными листингами (2024–2025)",
    detailsAria: (name: string) => `Подробнее: ${name}`,
    dialog: {
      priceLabel: "Цена",
      volumeLabel: "Объём",
      categoryLabel: "Категория",
      findSimilar: "Подобрать похожую чашку",
      askCta: "Спросить об этом напитке",
      askMessage: (name: string) =>
        `Здравствуйте! Хочу спросить про «${name}» — актуальную цену и наличие, пожалуйста.`,
    },
  },

  fyc: {
    kicker: "Своя чашка",
    titlePre: "Не уверены? Пусть стойка ",
    titleEm: "прочтёт вас",
    titlePost: ".",
    lede: "Три коротких вопроса. Наш движок сверяет ответы с настоящим меню — как бариста, который с одного взгляда понимает, что вам налить.",
    bullets: [
      "Построено на реальном меню, без маркетинговых трюков",
      "Честно про крепость, молоко и температуру",
      "Ответы остаются только в вашей сессии браузера",
    ],
    stepOf: (step: string, total: string) => `Шаг ${step} / ${total}`,
    tasteQuestion: "К чему должна тяготеть чашка?",
    tastes: {
      chocolate: { label: "Насыщенный и шоколадный", hint: "Какао, орехи, округлое тело" },
      fruity: { label: "Фруктовый и яркий", hint: "Ягоды, цитрус, искра" },
      floral: { label: "Цветочный и деликатный", hint: "Жасмин, мёд, чайность" },
      sweet: { label: "Сладкий и сбалансированный", hint: "Карамель, мягко, просто" },
      experimental: { label: "Что-нибудь необычное", hint: "Удивите меня — я любопытный" },
    },
    brewQuestion: "Как любите заваривать?",
    brews: {
      espresso: { label: "На эспрессо", hint: "Машина за стойкой" },
      filter: { label: "Фильтр / капельница", hint: "Заварено объёмом" },
      frenchpress: { label: "Френч-пресс", hint: "Настаивается, плотное тело" },
      pourover: { label: "Пуровер", hint: "Одна неспешная чашка" },
      any: { label: "Не важно", hint: "Решает вкус, а не метод" },
    },
    finalQuestion: "И два последних вопроса.",
    milkQuestion: "Как вы относитесь к молоку?",
    milkYes: "С молоком",
    milkNo: "Чёрный, пожалуйста",
    tempQuestion: "Температура?",
    tempHot: "Горячее — отлично",
    tempCold: "Что-нибудь холодное",
    back: "Назад",
    continue: "Дальше",
    findCta: "Найти мою чашку",
    loadingTitle: "Сверяемся с журналами обжарки…",
    loadingSub: "Подбираем по настоящему меню.",
    error:
      "Движок вкуса не отвечает. Проверьте связь и попробуйте ещё раз — или спросите у стойки, мы обожаем эту игру.",
    yourMatch: "Ваше совпадение",
    startOver: "Начать заново",
    topMatch: (score: string) => `Топ-совпадение · ${score} балла`,
    metaTemp: { cold: "Холодный", hot: "Горячий", either: "Горячий или холодный" },
    metaMilk: { with: "Молочный", either: "Молоко по желанию", without: "Без молока" },
    intensity: ["Очень мягкий", "Мягкий", "Средний", "Насыщенный", "Интенсивный"],
    comeTaste: "Прийти попробовать",
    seeBoard: "Вся кофейная доска",
    copyMyMatch: "Скопировать совпадение",
    copyLink: "Скопировать ссылку",
    linkCopied: "Ссылка скопирована — с результатом",
    saveMatch: "Сохранить совпадение",
    savedMatch: "На подносе",
    copied: "Скопировано — ждём у стойки",
    alsoWorth: "Ещё стоит попробовать",
    profileTitle: "Его настоящий вкусовой профиль",
    profileHint:
      "Те же числа, с которыми движок сверял ответы — прямо из датасета меню.",
    yourPick: "ваш выбор",
    copyText: (name: string, tagline: string, alternates: string) =>
      [
        `Моё совпадение в Coffee Nation: ${name} — ${tagline}.`,
        alternates ? `Ещё стоит попробовать: ${alternates}.` : "",
        `Найдите своё: Coffee Nation, Афросиаб 14/1, Ташкент ☕`,
      ]
        .filter(Boolean)
        .join(" "),
  },

  btc: {
    kicker: "От зерна к чашке",
    titlePre: "Пять шагов. ",
    titleEm: "Ноль коротких путей.",
    lede: "Расстояние между зелёным зерном и чашкой в ваших руках — это всё ремесло. Вот как Coffee Nation проходит его — каждый день и именно в этом порядке.",
    stages: {
      "01": {
        title: "Отбор",
        heading: "Зелёное зерно, выбранное вкусом",
        body: "Лоты отбираем медленно — каппинг, сравнение, споры — никогда «по прайсу». Если новый урожай не похож на прошлый по вкусу, мы говорим об этом вслух и корректируемся.",
      },
      "02": {
        title: "Обжарка",
        heading: "Малые партии, честные профили",
        body: "Обжариваем сами, партиями, достаточно малыми, чтобы править прямо в процессе. Каждый профиль рисуется вокруг лота в барабане — а не вокруг фиксированной цифры.",
      },
      "03": {
        title: "Помол",
        heading: "Помол под способ",
        body: "Эспрессо, мока, пресс, пуровер — размер помола решает всё. Покупаете зерно домой — смелем ровно под то, как вы варите.",
      },
      "04": {
        title: "Заваривание",
        heading: "Рецепты, настроенные ежедневно",
        body: "Каждое утро начинается одинаково: настройка, дегустация, правка. Стойка живёт по рецептам в граммах и секундах — чтобы ваша чашка во вторник была как в субботу.",
      },
      "05": {
        title: "Чашка",
        heading: "И дальше — ради чего всё",
        body: "Всё это ремесло существует ради одного тихого момента: первого глотка. Тёплая чашка, правильный зал, никакой спешки. Это и был план с самого начала.",
      },
    },
  },

  roastery: {
    kicker: "Обжарка и магазин",
    titlePre: "Заберите обжарку ",
    titleEm: "домой",
    titlePost: ".",
    lede: "Всё, что наливаем за стойкой, можно унести с собой: зерно с помолом под ваш метод, девайсы с полки и советы — бесплатно в комплекте к обоим.",
    bannerKicker: "Обжарка · в одном зале с баром",
    principles: [
      {
        title: "Малые партии",
        body: "Обжариваем сами, партиями, достаточно малыми, чтобы пробовать и править каждый запуск.",
      },
      {
        title: "Помол под заказ",
        body: "Покупаете зерно домой — смелем ровно под ваш способ: эспрессо, мока, пресс, пуровер.",
      },
      {
        title: "Обжарка по сезону",
        body: "Батч-брю и фильтр-выбор меняются с приходом новых лотов. Спросите, что на стойке на этой неделе.",
      },
    ],
    filters: { all: "Всё", beans: "Зерно", equipment: "Оборудование" },
    productTypeAria: "Тип товара",
    grindLegend: "Выберите помол",
    grinds: {
      whole: "В зерне",
      espresso: "Для эспрессо",
      filter: "Для фильтра",
      press: "Для френч-пресса",
      moka: "Для моки",
    },
    askAboutThis: "Спросить об этом",
    shopNote:
      "Ассортимент меняется вместе с графиком обжарки. Актуальные происхождения и цены подтверждаем в зале или по телефону.",
    askBeans: (name: string, grind: string) =>
      `Здравствуйте! Хочу спросить про «${name}» — ${grind.toLowerCase()}. Актуальная цена и наличие, пожалуйста.`,
    askOther: (name: string, availability: string) =>
      `Здравствуйте! Хочу спросить про «${name}» (${availability.toLowerCase()}) — актуальная цена и наличие, пожалуйста.`,
  },

  space: {
    kicker: "Пространство",
    titlePre: "Зал, в котором хочется ",
    titleEm: "остаться",
    titlePost: ".",
    lede: "Деревянные столы под большим светом, книжные полки, которыми правда пользуются, растения, у которых явно есть хозяин. Люди приходят пить хорошо — и остаются думать, болтать, учиться или совершенно ничего не делать.",
    quoteSource: "— как команда описывает место в Instagram",
    moods: [
      {
        title: "Почитать",
        body: "Полки книг у стены — принесите свою обратно, обменяйте или потеряйте вечер в чужой истории.",
      },
      {
        title: "Поработать спокойно",
        body: "Столы, дружелюбные к ноутбукам, розетки в пределах руки и кофе, который понимает дедлайны.",
      },
      {
        title: "Посидеть с растениями",
        body: "Зелень всюду, куда падает свет. Она, честно, меняет акустику зала.",
      },
      {
        title: "Поговорить с незнакомцами",
        body: "Стойка близко к столам. Вопросы о кофе получают настоящие ответы, а ответы превращаются в разговоры.",
      },
    ],
  },

  story: {
    kicker: "Наша история",
    titlePre: "Всё началось с ",
    titleEm: "вопроса",
    titlePost: ".",
    lede: "Coffee Nation не придумали в переговорке. Он вырос, как растёт хороший кофе — медленно, со вниманием, по одному честному решению за раз.",
    figcaption:
      "Дегустации у обжарки — здесь каждое решение по профилю доказывают на вкус.",
    signalsNote:
      "Числа выше — настоящие, с датами и источниками. Мы верим, что источник живёт рядом со статистикой.",
  },

  learn: {
    kicker: "Мастер-классы",
    titlePre: "Кофе — это навык. ",
    titleEm: "Пользуйтесь нашим.",
    intro:
      "Мастер-классы — регулярная часть недели у нас: и для тех, кто просто любопытен, и для тех, кто тянет шоты на жизнь. Форматы ниже — настоящие; даты анонсируем в Instagram.",
    eventSlot: "Ближайшие даты: анонсируем в Instagram — мест в группе немного.",
    askDates: "Спросить о датах",
    cta: "Даты и места объявляем в Instagram — или просто спросите, расскажем, что готовится.",
    lexiconKicker: "Кофейный лексикон",
    lexiconTitle: "Слова, которые звучат у барной стойки",
    lexiconHint: "Нажмите на карточку, чтобы перевернуть",
    brew: {
      kicker: "Математика заваривания",
      title: "Настройте чашку дома",
      intro:
        "Стандартные стартовые пропорции индустрии — та же арифметика, с которой мы настраиваемся каждое утро. Взвесьте, попробуйте, поправьте, повторите.",
      methodLabel: "Способ",
      sliderWater: "Воды на заваривание",
      sliderDose: "Кофе в корзинке",
      coffeeOut: "Кофе",
      waterOut: "Вода",
      yieldOut: "Выход",
      grindOut: "Помол",
      timeOut: "Время",
      tempOut: "Температура",
      cupsOut: (n: number) =>
        n === 1 ? "≈ 1 чашка (250 мл)" : `≈ ${n} чашки (250 мл)`,
      doubleShot: "≈ 1 двойной шот",
      disclaimer:
        "Общие стартовые точки, а не догма — каждое зерно ведёт себя по-своему. Бар перенастраивает рецепты ежедневно.",
      methods: {
        "pour-over": {
          label: "Пуровер (V60)",
          grind: "Средне-мелкий",
          time: "3 – 3,5 мин",
          temp: "92 – 96 °C",
          note: "Блум водой вдвое больше веса кофе, затем лейте медленными спиралями.",
        },
        "french-press": {
          label: "Френч-пресс",
          grind: "Крупный",
          time: "4 мин",
          temp: "92 – 96 °C",
          note: "На четвёртой минуте разбейте корку, снимите пену, подождите и наливайте.",
        },
        espresso: {
          label: "Эспрессо",
          grind: "Мелкий",
          time: "25 – 30 с",
          temp: "92 – 94 °C",
          note: "Правило 1:2 — 18 г входит, 36 г выходит, меньше чем за полминуты.",
        },
        moka: {
          label: "Гейзер",
          grind: "Мелко-средний",
          time: "4 – 5 мин",
          temp: "Едва кипит",
          note: "Заливайте до клапана, держите средний огонь, снимайте чуть раньше.",
        },
        "cold-brew": {
          label: "Колд брю",
          grind: "Очень крупный",
          time: "12 – 16 ч",
          temp: "Холод, в холодильнике",
          note: "Настаивайте на холоде, процедите, разбавьте 1:1 и лейте на лёд.",
        },
      },
    },
    audiences: {
      curious: "Для любопытных",
      "home barista": "Домашним бариста",
      professional: "Профи",
    },
    difficulties: {
      "First cup": "Первая чашка",
      "Getting serious": "Углубляемся",
      Professional: "Профи",
    },
    askMessage: (title: string) =>
      `Здравствуйте! Хочу узнать о ближайшем мастер-классе «${title}» — даты, места и цена, пожалуйста.`,
  },

  wholesale: {
    kicker: "Опт",
    titlePre: "Ваша стойка, ",
    titleEm: "наша обжарка",
    titlePost: ".",
    intro:
      "Поставляем обжаренный кофе, знания по оборудованию и обучение бариста кофейням, ресторанам и офисам по всему Ташкенту.",
    audiences: ["Кофейни", "Рестораны", "Офисы", "Отели и гостеприимство"],
    howItWorks: "Как это работает",
    quote: "«Отвечаем в часы работы.»",
    quoteSub: "Срочно? Позвоните напрямую в бар — трубку возьмёт человек, а не меню.",
    formKicker: "Оптовая заявка",
    formTitle: "Расскажите о вашем заведении.",
    businessTypes: {
      cafe: "Кофейня",
      restaurant: "Ресторан",
      office: "Офис",
      hotel: "Отель / гостеприимство",
      other: "Другое",
    },
    volumes: {
      "under-10kg": "Меньше 10 кг / мес",
      "10-50kg": "10 – 50 кг / мес",
      "50-100kg": "50 – 100 кг / мес",
      "over-100kg": "Больше 100 кг / мес",
      "not-sure": "Пока не знаем",
    },
    typePlaceholder: "Выберите",
    volumePlaceholder: "Примерно сколько кофе?",
    businessLabel: "Тип заведения",
    volumeLabel: "Ожидаемый объём",
    interestsQuestion: "Что вам интересно?",
    interests: {
      beans: "Зерно",
      grinding: "Помол",
      equipment: "Оборудование",
      training: "Обучение",
      "barista-support": "Поддержка бариста",
    },
    aboutSetupLabel: "О вашей точке",
    aboutSetupPh:
      "Ваша машина(-ы), сколько чашек в день, что наливаете сейчас — любая деталь поможет.",
    directNote: "Напрямую в почту обжарки — без колл-центров.",
    sendCta: "Отправить заявку",
    successTitle: "Заявка получена.",
    successBody:
      "Спасибо — она у нас в книге. Ответим в часы работы, обычно в течение дня. Хотите быстрее? Позвоните напрямую в бар.",
  },

  faq: {
    kicker: "Полезно знать",
    titlePre: "Вопросы, которые у нас ",
    titleEm: "спрашивают по-настоящему",
    titlePost: ".",
    lede: "Короткая версия того, что мы отвечаем у стойки каждый день. Чего-то не хватает — позвоните, напишите в директ или воспользуйтесь формой ниже.",
  },

  visit: {
    kicker: "Визит",
    titlePre: "Приходите как есть. ",
    titleEm: "Уйдёте бодрыми.",
    lede: "Один адрес, один зал, одна обжарка. За бывшей гостиницей «Россия», в паре минут от метро Ойбек — утром ищите запах свежей обжарки.",
    addressLabel: "Адрес",
    hoursLabel: "Часы",
    days: {
      "Monday — Saturday": "Понедельник — суббота",
      Sunday: "Воскресенье",
    },
    callUs: "Позвонить",
    faster: "Быстрее любой формы",
    dmsOpen: "Директ открыт в часы работы",
    localTimeLabel: "Местное время в Ташкенте",
    todayChip: "Сегодня",
    transitNote: (transit: string) => transit,
  },

  contact: {
    kicker: "Контакт",
    titlePre: "Пишите. ",
    titleEm: "Мы правда читаем.",
    lede: "Вопрос про зерно, идея события, коллаборация или просто спасибо бариста — всё попадает в одну и ту же внимательную почту.",
    whatsThis: "О чём речь?",
    topics: {
      general: "Просто вопрос",
      wholesale: "Опт",
      events: "События и МК",
      collaboration: "Коллаборация",
      shop: "Кофе и магазин",
    },
    sendCta: "Отправить сообщение",
    successTitle: "Сообщение отправлено.",
    successBody:
      "Спасибо — оно в нашей книге, ответим в часы работы, обычно в течение дня. Если срочно — телефон быстрее.",
  },

  forms: {
    nameLabel: "Ваше имя",
    namePh: "Как к вам обращаться?",
    namePhShort: "Марат",
    emailLabel: "Email",
    businessEmailPh: "you@business.uz",
    phoneLabel: "Телефон",
    phonePh: "+998 … (если удобнее, чтобы позвонили вам)",
    phonePhShort: "+998 …",
    messageLabel: "Сообщение",
    messagePh: "Пишите свободно — мы читаем всё.",
    businessNameLabel: "Название заведения",
    businessNamePh: "Кофейня на углу",
    consent:
      "Согласен(на) на хранение обращения и контактных данных, чтобы команда могла ответить. Ничего не передаётся третьим лицам.",
    optional: "опционально",
    sending: "Отправляем…",
    sendAnother: "Написать ещё одно",
    topError: "Проверьте форму — часть полей заполнена неверно.",
    networkError:
      "Проблемы со связью — сообщение не улетело. Попробуйте ещё раз или позвоните нам.",
    genericError: "Что-то пошло не так. Попробуйте ещё раз.",
    responseNote: "Отвечаем в часы работы — обычно в течение дня.",
  },

  status: {
    openShort: "Открыто",
    closedShort: "Закрыто",
    open: (time: string) => `Открыто сейчас — до ${time}`,
    closingSoon: (time: string) => `Открыто — последний налив до ${time}`,
    opensToday: (time: string) => `Сегодня откроемся в ${time}`,
    opensTomorrow: (time: string) => `Завтра откроемся в ${time}`,
    title: "Вычислено по опубликованным часам работы · Asia/Tashkent",
  },

  footer: {
    explore: "Смотреть",
    hours: "Часы",
    findUs: "Найти нас",
    yandexLink: "Открыть в Яндекс Картах",
    builtLine: "Концепт v1 · Сделано с заботой в Ташкенте",
    colophon: "Набрано шрифтами Fraunces, Inter и JetBrains Mono · фото и видео — из самой кофейни",
    aboutLine:
      "Спешелти-кофе, обжаренный в Ташкенте. Твоё идеальное место для экспериментов и наслаждения кофе — Афросиаб, 14/1.",
    conceptShort: "Независимый дизайн-концепт — не официальный сайт.",
  },

  tray: {
    label: "Ваш поднос",
    openAria: (n: number) =>
      n === 1 ? "Ваш поднос — 1 сохранённый напиток" : `Ваш поднос — сохранено: ${n}`,
    emptyTitle: "Поднос пока пуст",
    emptyBody:
      "Нажмите на закладку у любого напитка на доске, у совпадения из теста или у пачки зерна — они соберутся здесь, чтобы можно было спросить обо всём одним сообщением.",
    removeAria: (name: string) => `Убрать «${name}» с подноса`,
    askAll: "Спросить обо всём сразу",
    askMessage: (names: string) =>
      `Здравствуйте! Хочу спросить про: ${names} — наличие и актуальные цены, пожалуйста.`,
    clear: "Очистить поднос",
    countLine: (n: number) =>
      n === 1 ? "1 напиток отложен" : `Отложено: ${n}`,
  },

  concept: {
    trigger: "Об этом концепте",
    title: "Об этом концепте",
    intro:
      "Этот сайт — независимый дизайн-концепт, созданный для демонстрации. Это не официальный сайт Coffee Nation, и никакого партнёрства или одобрения не подразумевается. Собран как предложение: «вот как мог бы ощущаться более иммерсивный цифровой опыт Coffee Nation».",
    imagery: {
      kicker: "Изображения",
      body: "Фотографии и видео на сайте предоставлены самой Coffee Nation — реальные кадры зала, напитков и меню, показанные в исходных форматах. Их можно заменить на студийную съёмку, когда она появится.",
    },
    facts: {
      kicker: "Факты и цены",
      body: "Адрес, телефон, часы, соцсети и позиции меню собраны из публичных листингов и профилей бизнеса (2024–2025). Цены ориентировочные и помечены как таковые. Ни один отзыв, награда или статистика не выдуманы.",
    },
    custom: {
      kicker: "Кастомизация",
      body: "Меню, товары, история, контакты, цвета и изображения живут в едином контент-слое — сайт перекрашивается и обновляется без редизайна.",
    },
  },

  mobileBar: {
    label: "Быстрые действия",
    findCup: "Найти чашку",
    call: "Позвонить",
    map: "Карта",
  },

  a11y: {
    skipToContent: "К содержимому",
    backToTop: "Наверх",
    printMenu: "Распечатать меню",
  },
};

export const dictionaries: Record<Lang, UiStrings> = { en: en as UiStrings, ru, uz };

// ────────────────────────────────────────────────────────────────────────
//  Helpers
// ────────────────────────────────────────────────────────────────────────

/**
 * Merge language overrides into a typed content array by `id`.
 * EN files stay the single source of truth for data (prices, flags);
 * translation files only carry translatable copy. Pass every language
 * you have: `localize(lang, menuItems, { ru: ruMenuItems, uz: uzMenuItems })`.
 */
export function localize<T extends { id: string }>(
  lang: Lang,
  items: readonly T[],
  overrides: Partial<Record<Lang, Record<string, Partial<T>>>>,
): T[] {
  const byId = overrides[lang];
  if (!byId) return [...items];
  return items.map((item) => ({ ...item, ...(byId[item.id] ?? {}) }));
}

/**
 * Same idea for un-keyed arrays (wholesale steps, story values, …):
 * pick the language's array or fall back to the EN source, always as a
 * fresh copy so callers can mutate safely.
 */
export function localizeList<T>(
  lang: Lang,
  fallback: readonly T[],
  overrides: Partial<Record<Lang, readonly T[]>>,
): T[] {
  return [...(overrides[lang] ?? fallback)];
}

/**
 * Translate API/zod validation messages (which arrive in EN from the
 * shared schemas) into the active language. Exact matches first, then
 * prefix rules for messages with dynamic parts (rate limiter).
 */
const VALIDATION_RU: Record<string, string> = {
  "Phone must be 30 characters or fewer": "Телефон — не длиннее 30 символов",
  "Enter a valid phone number, e.g. +998 90 123 45 67":
    "Введите корректный номер телефона, например +998 90 123 45 67",
  "Please confirm you agree to be contacted about your inquiry":
    "Подтвердите согласие на контакт по вашему обращению",
  "Please tell us your name (at least 2 characters)":
    "Как к вам обращаться? (минимум 2 символа)",
  "Name must be 80 characters or fewer": "Имя — не длиннее 80 символов",
  "Enter a valid email address": "Введите корректный email",
  "Tell us a little more (at least 10 characters)":
    "Расскажите чуть подробнее (минимум 10 символов)",
  "Message must be 2000 characters or fewer":
    "Сообщение — не длиннее 2000 символов",
  "Choose what your message is about": "Выберите, о чём сообщение",
  "Please tell us your business name (at least 2 characters)":
    "Название заведения (минимум 2 символа)",
  "Business name must be 120 characters or fewer":
    "Название — не длиннее 120 символов",
  "Choose your business type": "Выберите тип заведения",
  "Unknown area of interest": "Неизвестное направление",
  "Choose up to 5 areas of interest": "Выберите до 5 направлений",
  "Pick a taste direction": "Выберите направление вкуса",
  "Pick a brew method": "Выберите способ заваривания",
  "This field must remain empty": "Это поле должно остаться пустым",
  "A couple of fields need attention — see the marks below.":
    "Проверьте форму — часть полей заполнена неверно.",
  "Validation failed": "Проверка не прошла — проверьте форму.",
  "Something went wrong. Please try again.":
    "Что-то пошло не так. Попробуйте ещё раз.",
};

const VALIDATION_UZ: Record<string, string> = {
  "Phone must be 30 characters or fewer": "Telefon — 30 belgidan oshmasligi kerak",
  "Enter a valid phone number, e.g. +998 90 123 45 67":
    "Toʻgʻri telefon raqamini kiriting, masalan +998 90 123 45 67",
  "Please confirm you agree to be contacted about your inquiry":
    "Murojaatingiz boʻyicha aloqa uchun rozilik bering",
  "Please tell us your name (at least 2 characters)":
    "Ismingizni ayting (kamida 2 belgi)",
  "Name must be 80 characters or fewer": "Ism — 80 belgidan oshmasligi kerak",
  "Enter a valid email address": "Toʻgʻri email manzilini kiriting",
  "Tell us a little more (at least 10 characters)":
    "Biroq batafsil yozing (kamida 10 belgi)",
  "Message must be 2000 characters or fewer":
    "Xabar — 2000 belgidan oshmasligi kerak",
  "Choose what your message is about": "Xabar nima haqida ekanini tanlang",
  "Please tell us your business name (at least 2 characters)":
    "Biznes nomingizni yozing (kamida 2 belgi)",
  "Business name must be 120 characters or fewer":
    "Nomi — 120 belgidan oshmasligi kerak",
  "Choose your business type": "Biznes turini tanlang",
  "Unknown area of interest": "Nomaʼlum yoʻnalish",
  "Choose up to 5 areas of interest": "Koʻpi bilan 5 ta yoʻnalish tanlang",
  "Pick a taste direction": "Taʼm yoʻnalishini tanlang",
  "Pick a brew method": "Tayyorlash usulini tanlang",
  "This field must remain empty": "Bu maydon boʻsh qolishi kerak",
  "A couple of fields need attention — see the marks below.":
    "Bir nechta maydonni tekshiring — pastdagi belgilarni koʻring.",
  "Validation failed": "Tekshiruvdan oʻtmadi — formani koʻrib chiqing.",
  "Something went wrong. Please try again.":
    "Xatolik yuz berdi. Yana bir urinib koʻring.",
};

export function trError(message: string, lang: Lang): string {
  if (lang === "en") return message;
  const exact = lang === "ru" ? VALIDATION_RU[message] : VALIDATION_UZ[message];
  if (exact) return exact;
  const rate = message.match(/^Too many requests.*?(\d+)s?\.$/);
  if (rate) {
    return lang === "ru"
      ? `Слишком много запросов — попробуйте через ${rate[1]} сек.`
      : `Soʻrovlar juda koʻp — ${rate[1]} soniyadan keyin urinib koʻring.`;
  }
  return message;
}

export function trFieldErrors(
  fieldErrors: Record<string, string[]> | undefined,
  lang: Lang,
): Record<string, string[]> | undefined {
  if (!fieldErrors || lang === "en") return fieldErrors;
  const out: Record<string, string[]> = {};
  for (const [key, msgs] of Object.entries(fieldErrors)) {
    out[key] = msgs.map((m) => trError(m, lang));
  }
  return out;
}
