/**
 * Learn / education content.
 * ─────────────────────────────────────────────────────────────
 * Verified facts:
 *   • Coffee Nation runs masterclasses for amateurs AND professionals
 *     ("МК для любителей/профи" — Instagram bio).
 *   • A past masterclass (announced on Facebook for Nov 29) ran ~3 hours
 *     in a lecture + practice format at the café.
 *   • Reviews describe staff walking guests through brewing methods and
 *     brewing coffee in front of them.
 * NOT verified: current schedule, fixed prices, seat counts. The cards
 * below present FORMATS, not dated events — dates live with the client.
 */

export interface LearnFormat {
  id: string;
  title: string;
  audience: "curious" | "home barista" | "professional";
  duration: string;
  structure: string;
  description: string;
  topics: string[];
  difficulty: "First cup" | "Getting serious" | "Professional";
}

export const learnIntro =
  "Masterclasses are a regular part of the week here — for people who are simply curious and for people who pull shots for a living. Formats below are real; dates are announced on Instagram.";

export const learnFormats: LearnFormat[] = [
  {
    id: "brewing-foundations",
    title: "Brewing Foundations",
    audience: "curious",
    duration: "~3 hours",
    structure: "Lecture + hands-on brewing",
    description:
      "The masterclass we'd hand to a friend: what specialty coffee actually is, why grind and water matter, and how to brew a genuinely good cup at home.",
    topics: ["What 'specialty' means", "Grind size & water", "Home brewing methods"],
    difficulty: "First cup",
  },
  {
    id: "espresso-milk",
    title: "Espresso & Milk",
    audience: "home barista",
    duration: "~3 hours",
    structure: "Lecture + bar practice",
    description:
      "Dial in an espresso, steam milk properly, pour your first latte-art heart — with feedback from the people who do it hundreds of times a week.",
    topics: ["Dialing in", "Milk texture", "Latte art basics"],
    difficulty: "Getting serious",
  },
  {
    id: "tasting-lab",
    title: "Tasting & Roasting Lab",
    audience: "curious",
    duration: "~2–3 hours",
    structure: "Cupping-style tasting at the roastery",
    description:
      "Taste the same coffee side by side, talk about how roast decisions change the cup, and leave with vocabulary you'll actually use.",
    topics: ["Cupping basics", "Roast profiles", "Flavor language"],
    difficulty: "First cup",
  },
  {
    id: "professional-track",
    title: "Professional Track",
    audience: "professional",
    duration: "By arrangement",
    structure: "Structured program for café teams",
    description:
      "Training for baristas and café owners — from machine workflow to consistency standards. Often combined with our wholesale setups.",
    topics: ["Bar workflow", "Recipe consistency", "Equipment handling"],
    difficulty: "Professional",
  },
];

export const learnCta =
  "Dates and seats are announced on Instagram — or just ask and we'll tell you what's coming up.";
