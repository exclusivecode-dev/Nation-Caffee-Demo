/**
 * Wholesale / B2B content.
 * ─────────────────────────────────────────────────────────────
 * Verified (Instagram bio + public listings):
 *   • own roasting ("обжарка кофе")
 *   • grinding for home / office / café ("помол для дома/офиса/кафе")
 *   • devices / equipment ("девайсы")
 *   • masterclasses for professionals ("МК для профи")
 *   • a wholesale link exists in their profile ("Опт")
 * NOT verified: price lists, minimums, delivery terms — left open.
 */

export interface WholesaleOffer {
  id: string;
  title: string;
  body: string;
  icon: "beans" | "grind" | "device" | "training" | "support";
}

export const wholesaleAudiences = [
  "Cafés",
  "Restaurants",
  "Offices",
  "Hotels & hospitality",
] as const;

export const wholesaleOffers: WholesaleOffer[] = [
  {
    id: "beans",
    title: "Freshly roasted beans",
    body: "Coffee roasted in our own Tashkent roastery, delivered on a schedule that matches how fast your team actually pours it.",
    icon: "beans",
  },
  {
    id: "grind",
    title: "Ground to your equipment",
    body: "We grind to your exact method — espresso machine, filter, moka, press — so every cup leaves your counter right.",
    icon: "grind",
  },
  {
    id: "device",
    title: "Equipment selection",
    body: "Grinders, drippers, scales and the boring-but-important parts, chosen from tools we use ourselves.",
    icon: "device",
  },
  {
    id: "training",
    title: "Team training",
    body: "Masterclasses for professional staff — from dialing in to consistent milk work, taught by working baristas.",
    icon: "training",
  },
  {
    id: "support",
    title: "Standing support",
    body: "A barista you can call when something tastes off. Recipes adjusted, questions answered, no call-center scripts.",
    icon: "support",
  },
];

export const wholesaleSteps = [
  {
    step: "01",
    title: "Write to us",
    body: "Two minutes with the form below. Tell us what you pour, for how many people, and on what equipment.",
  },
  {
    step: "02",
    title: "Taste together",
    body: "We meet — at our bar or yours — and match roast profiles to your menu and your guests.",
  },
  {
    step: "03",
    title: "Set the rhythm",
    body: "Roast schedule, grind specs, delivery days. Then we simply keep your shelf stocked and your cups consistent.",
  },
] as const;

export const wholesaleIntro =
  "We supply roasted coffee, equipment knowledge and barista training to cafés, restaurants and offices across Tashkent.";
