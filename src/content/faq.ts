/**
 * FAQ — honest answers only. Every answer is grounded in verified facts
 * (beans for home brewing, masterclasses, wholesale, address, published
 * prices as indicative). Feeds both the accordion UI and FAQPage JSON-LD.
 */

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const faqEntries: FaqEntry[] = [
  {
    id: "home-brewing",
    question: "Can I buy your coffee to brew at home?",
    answer:
      "Yes — that's half the idea. Beans are sold at the counter, freshly roasted, and we grind them for your exact method: espresso, moka, french press, pour over. If you're unsure which grind you need, tell us how you brew and we'll match it.",
  },
  {
    id: "masterclasses",
    question: "Do you really run masterclasses?",
    answer:
      "Regularly — for curious beginners and for working professionals. Each session runs about three hours in a lecture-plus-practice format at the café. Dates are announced on Instagram, or ask us directly and we'll tell you what's coming up.",
  },
  {
    id: "wholesale",
    question: "Do you supply cafés, offices and restaurants?",
    answer:
      "Yes. Wholesale is a real part of the business: our own roast delivered on a schedule, grinding matched to your equipment, devices, and training for your team. The Wholesale section on this page has the details and an inquiry form.",
  },
  {
    id: "work-study",
    question: "Can I work or study in the café?",
    answer:
      "Many guests do — the room was practically built for long visits: laptop-friendly tables, sockets within reach, and coffee that doesn't rush you. Mornings tend to be the quietest.",
  },
  {
    id: "where",
    question: "Where exactly are you?",
    answer:
      "Afrosiab Street 14/1, Mirabad district — a short walk from Oybek metro, just behind the former Hotel Russia. Honestly, the smell of the roast helps more than any map.",
  },
  {
    id: "prices",
    question: "How much does a cup cost?",
    answer:
      "According to public delivery listings (2024–2025), espresso-based drinks run from about 30,000 UZS for an Americano to 40,000 UZS for a cappuccino or flat white. Prices change — treat those numbers as indicative and confirm in store.",
  },
];
