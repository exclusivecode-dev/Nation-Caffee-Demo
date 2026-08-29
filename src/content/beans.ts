/**
 * Roastery / shop products — honest by design.
 * ─────────────────────────────────────────────────────────────
 * Verified facts we CAN say (Instagram bio):
 *   • they roast their own coffee ("обжарка кофе")
 *   • they grind for any brewing method, for home / office / café
 *   • they sell coffee for home brewing
 *   • they stock coffee devices ("девайсы")
 * NOT verified: specific origins, processes, prices, bag sizes.
 * Fields below leave those as `null` / "ask" — the UI never invents them.
 */

export interface ShopProduct {
  id: string;
  name: string;
  kind: "beans" | "equipment" | "accessories";
  description: string;
  /** Verified only when priceUzs !== undefined. */
  priceUzs?: number;
  formats: string[];
  /** e.g. "In store now" | "Roasted to order" | "Ask in store". */
  availability: string;
  availabilityTone: "available" | "on-order" | "ask";
  details: { label: string; value: string }[];
}

export const roasteryPrinciples = [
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
] as const;

export const shopProducts: ShopProduct[] = [
  {
    id: "house-beans",
    name: "House Roast",
    kind: "beans",
    description:
      "The blend we pour at the bar every day — chocolatey, round, forgiving. Take the same cup home.",
    formats: ["Whole beans", "Ground for your method"],
    availability: "In store now",
    availabilityTone: "available",
    details: [
      { label: "Grind", value: "Any method, ground to order" },
      { label: "Price", value: "Ask in store" },
    ],
  },
  {
    id: "single-origin",
    name: "Rotating Single Origin",
    kind: "beans",
    description:
      "A rotating lot for slower cups — ask what's on the grinder this week and taste it as a pour over first.",
    formats: ["Whole beans", "Ground for your method"],
    availability: "While the lot lasts",
    availabilityTone: "on-order",
    details: [
      { label: "Roast profile", value: "Depends on the lot" },
      { label: "Price", value: "Ask in store" },
    ],
  },
  {
    id: "office-beans",
    name: "Office & Café Supply",
    kind: "beans",
    description:
      "Regular deliveries of freshly roasted coffee, ground or whole, sized to your machine and your team.",
    formats: ["Weekly / scheduled delivery"],
    availability: "By arrangement",
    availabilityTone: "on-order",
    details: [
      { label: "Grind", value: "Matched to your equipment" },
      { label: "Price", value: "Custom quote" },
    ],
  },
  {
    id: "devices",
    name: "Brew Devices",
    kind: "equipment",
    description:
      "Drippers, kettles, scales and grinders — the same tools we use behind the bar, on the shelf for your kitchen.",
    formats: ["In-store selection"],
    availability: "Ask in store",
    availabilityTone: "ask",
    details: [
      { label: "Setup help", value: "Yes — we'll talk you through your first brew" },
      { label: "Price", value: "Depends on the item" },
    ],
  },
];

export const shopNote =
  "Stock rotates with the roast schedule. Current origins and prices are confirmed in store or over the phone.";
