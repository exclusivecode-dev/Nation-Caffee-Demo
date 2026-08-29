# Coffee Nation — Website Concept · Worklog

Project: independent design concept website for Coffee Nation (Tashkent specialty coffee).
Stack: Next.js 16 App Router · TypeScript · Tailwind 4 · shadcn/ui · Prisma/SQLite · framer-motion.

> NOTE (sandbox constraint): the preview only serves the `/` route, so the whole
> experience is a single-page narrative with anchored sections. The content layer
> and components are structured so they can be split into routes later.

---

## Task ID: 1 — Research (completed)
Agent: main

Verified public facts gathered via web search (Feb 2025-era listings; re-verify before production):

- Name: Coffee Nation (OOO «COFFEE NATION», INN 307590211, OKED 10830 tea/coffee processing, ~25 staff per public registry)
- Address: Afrosiab Street 14/1, Tashkent (Mirabad district; behind Hotel Russia; near Oybek metro)
- Phone: +998 99 222 50 49
- Hours: Mon–Sat 08:00–21:00, Sun 10:00–21:00 (Instagram bio + ayle.ru agree)
- Socials: instagram.com/coffeenation.uz · facebook.com/coffeenation.uz
- Instagram bio (self-description): "твое идеальное место для экспериментов и наслаждения кофе";
  services: обжарка кофе · помол для дома/офиса/кафе · кофе ту гоу · МК для любителей/профи · девайсы; link list includes "Опт" (wholesale)
- Founder/director: Marat Tadjibaev (Таджибаев Марат Эркинович); profiled by cafe-societe magazine as an early figure of Tashkent specialty coffee; technical background entering coffee via coffee-machine servicing (per prior research notes)
- Own careful roasting; regular masterclasses for amateurs and pros (e.g. past 3-hour lecture+practice MK); Yandex Maps rating 5.0 (329 ratings / 149 reviews at time of research)
- Menu items found in public delivery listings (2024–2025, UZS): Americano 200ml 30 000; Latte 200ml 35 000; Cappuccino 270ml 40 000; Flat White 200ml 40 000; Cacao ~40 000; Batch Brew ~40 000; "Bumble" citrus signature ~50 000; Coffee tonic 250ml; Tiramisu dessert. Prices marked indicative — must be confirmed by the client.
- NO verified data for: bean origins/processes, tea list, food list beyond tiramisu, event schedule, wholesale price list, opening year. All such fields are left honest/editable in the content layer.

## Task ID: 2 — Concept imagery (running in background)
Agent: main

- scripts/gen-images.sh generates 14 cohesive warm-editorial AI concept images into public/images/.
- All images are AI-generated concept visuals, NOT Coffee Nation photography. Documented in
  src/content/images.ts and disclosed in the site's "About this concept" dialog.
- Real Coffee Nation photos exist on their Instagram but are not licensed for reuse → replaceable asset system.

## Architecture decisions (Task 3 baseline)

- Single page `/` with section anchors: hero → coffee → find-your-cup → bean-to-cup →
  roastery/shop → space → story → learn → wholesale → visit → contact → footer.
- Content layer in `src/content/*.ts` (site, menu, beans, learn, story, wholesale, images, nav).
  All business-copy centralized; UI reads only from the content layer.
- Design tokens in globals.css: cream/sand paper, espresso dark, caramel + terracotta accents,
  sage green nod; Fraunces display serif + Inter body + JetBrains Mono meta labels.
- Backend: Prisma `Inquiry` model; POST /api/inquiries (contact + wholesale, zod-validated,
  honeypot spam trap); POST /api/recommend (real scoring engine over the drink dataset);
  GET /api/menu exposing the content layer.
- Analytics-ready: src/lib/analytics.ts trackEvent stub (no invasive tracking by default).
- Localization-ready: all strings in content layer; single EN launch language.

---
