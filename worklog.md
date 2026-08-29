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

Task ID: 3-c
Agent: backend subagent (full-stack-developer)
Task: Prisma Inquiry model, /api/inquiries, /api/recommend, /api/menu, zod schemas, rate limiting, recommendation engine

Work Log:
- Read worklog.md + src/lib/types.ts (contract) before touching anything; confirmed .env has DATABASE_URL=file:/home/z/my-project/db/custom.db and zod 4.3.5 is installed.
- prisma/schema.prisma: added the `Inquiry` model exactly per spec (User/Post untouched); comments document `topic` = contact topic OR wholesale business type and `meta` = JSON string (businessName, businessType, estimatedMonthlyVolume, interests, consent, userAgent).
- `bun run db:push` → schema in sync, Prisma Client v6.19.2 regenerated; `bunx prisma validate` → valid.
- src/lib/schemas.ts: contactInquirySchema, wholesaleInquirySchema, recommendationRequestSchema (zod v4) + formatZodErrors → Record<string,string[]> ("_form" key for pathless issues). Phone: optional, max 30, trimmed, then regex ^(tel:)?\+?[0-9 ()-]{5,20}$, empty string normalized to undefined. Honeypot `website` = string max 0; `consent` = z.literal(true). FLAVOR_KEYS/BREW_KEYS use `as const satisfies readonly FlavorKey[]/BrewKey[]` so the zod enums cannot drift from the domain contract. Inferred types exported: ContactInquiryInput, WholesaleInquiryInput, RecommendationRequest.
- src/lib/rate-limit.ts: fixed-window in-memory limiter `checkRateLimit(key, limit=10, windowMs=60_000)` → {allowed, retryAfterSec}; lazy sweep every 30s + 10k-bucket hard cap; helper getClientIp(request) (first x-forwarded-for hop, fallback "local").
- src/lib/recommendation-engine.ts: pure, deterministic scoring — base 3×flavors[taste]; +2.5 exact brew match (brew "any" → +1 flat); milk +1.5 / −2.5; cold +1.5 / −2.5; +0.75 signature×experimental; tie-breaker index×0.01. recommendDrinks returns top 3 with 1–3 reasons derived from the real conditions (taste weight ≥0.55 → headline copy, soft undertone copy when >0, brew-method copy, "Milk-forward, like you asked" / "Easy to enjoy milk-free", "Served cold — perfect over ice" / "Comes hot, just how you like it", signature line, tagline fallback so reasons is never empty). describeIntensity: 1→gentle, 2/3→medium, 4→bold, 5→intense.
- Routes: /api/inquiries (POST: safe JSON parse → rate limit 10/min key `inquiry:{ip}` → honeypot non-empty ⇒ silent 200 {ok:true}, nothing stored → branch on type → zod validate → 201 {ok:true,id}; meta JSON stores consent/userAgent + wholesale extras; wholesale topic mirrors businessType; DB errors logged via console.error → 500. GET: {ok:true,count} only), /api/recommend (POST: validate → rate limit 30/min key `recommend:{ip}` → recommendDrinks over drinks from @/content/drinks → {ok:true,recommendations} with score rounded to 2 decimals), /api/menu (GET static {ok:true,categories,items} with `export const dynamic = "force-static"`).
- Verification (bun -e, no test files committed): zod schemas accept/trim/normalize as designed, formatZodErrors shape correct; engine hand-checked — answers {chocolate, pourover, milkOk:false, coldOk:true} over 3-fixture dataset gave a:5.20 / b:0.81 / c:0.02 exactly as computed by hand, output deterministic, intensity labels correct; Prisma runtime create/count/delete on Inquiry OK (status defaults "new").
- HTTP smoke test via dev server: GET 200 {ok:true,count:0}; invalid JSON → 400; honeypot → 200 {ok:true} with no insert; invalid contact → 400 + fieldErrors; valid contact & wholesale → 201 {ok:true,id}; count rose to 2; 12 rapid POSTs → exactly 10×201 then 429. All 12 smoke rows deleted afterwards, DB back to count 0.

Stage Summary:
- Files created/edited (ownership list only): prisma/schema.prisma (Inquiry added), src/lib/schemas.ts, src/lib/rate-limit.ts, src/lib/recommendation-engine.ts, src/app/api/inquiries/route.ts, src/app/api/recommend/route.ts, src/app/api/menu/route.ts.
- API contract (stable for the frontend agent):
  - POST /api/inquiries  req: {type:"contact", name, email, phone?, topic: "general"|"wholesale"|"events"|"collaboration"|"shop", message, website:"", consent:true} OR {type:"wholesale", name, email, phone?, businessName, businessType:"cafe"|"restaurant"|"office"|"hotel"|"other", estimatedMonthlyVolume?: "under-10kg"|"10-50kg"|"50-100kg"|"over-100kg"|"not-sure", interests: ("beans"|"grinding"|"equipment"|"training"|"barista-support")[] ≤5, message, website:"", consent:true} → 201 {ok:true,id} | 400 {ok:false,error:"Validation failed"|"Invalid JSON body",fieldErrors?} | 200 {ok:true} honeypot | 429 {ok:false,error} + Retry-After header | 500 {ok:false,error}.
  - POST /api/recommend  req: {taste:"chocolate"|"fruity"|"floral"|"sweet"|"experimental", brew:"espresso"|"filter"|"frenchpress"|"pourover"|"any", milkOk:boolean, coldOk:boolean} → 200 {ok:true, recommendations:[{drink: Drink, score:number(2dp), reasons:string[]} (≤3, sorted desc)]} | 400/429 as above.
  - GET /api/inquiries → {ok:true,count} · GET /api/menu → {ok:true,categories,items} (force-static).
- Known pending: routes import @/content/drinks and @/content/menu which Task 3-b is authoring in parallel — /api/recommend & /api/menu compile once those land (expected, per instructions). Reuse src/lib/schemas.ts on the client for inline form validation; honeypot `website` must stay a hidden input.
- Verification done: bun run db:push ✅ (client generated), bunx prisma validate ✅, runtime + HTTP smoke tests ✅ (see Work Log); dev.log shows `/` still serving 200, no backend errors.

Task ID: 3-a / 3-b / 4-a…4-e / 5 / 6 — Build + QA (completed)
Agent: main agent (frontend/design/integration) + backend subagent (3-c)

Work Log:
- Design tokens: full warm coffee palette in globals.css (cream/espresso/caramel/terracotta/sage), Fraunces + Inter + JetBrains Mono via next/font; custom type scale (.display-1/2/3, .kicker), grain utility, link-underline, img-frame; reduced-motion guard. Fixed Tailwind-4 var emission issue by using dedicated --cn-font-* stacks attached at <html>.
- Content layer (src/content/): site.ts (verified contacts/hours/socials/nav), menu.ts (11 items, verified prices with confidence badges + price disclaimer), drinks.ts (10-drink recommendation dataset), beans.ts (4 honest shop products), learn.ts (4 real formats, no fabricated dates), story.ts (5 chapters, 4 values, 3 sourced signals), wholesale.ts (5 offers, 3 steps), images.ts (14-image registry, all flagged ai-concept with replacement hints).
- Backend (subagent, task 3-c): Prisma Inquiry model + db:push; POST /api/inquiries (zod contact+wholesale schemas, honeypot, 10/min rate limit, 201/400/429/500 contract); POST /api/recommend (explainable scoring engine over drinks dataset); GET /api/menu; shared types in src/lib/types.ts.
- Sections built: Navbar (scroll-spy, mobile sheet), Hero (dark cinematic, entrance motion, quick facts), CoffeeSection (working filters + verified badges), FindYourCup (3-step quiz → real API engine, loading/error/success states), BeanToCup (scroll spine timeline, 5 stages), RoasterySection (banner, principles, product grid with honest CTAs + prefillContact), SpaceSection (collage + brand quote + mood notes), StorySection (chapter timeline + values + sourced signals), LearnSection (format cards with honest date slots), WholesaleSection (offers, steps, full working form), VisitSection (info card + OSM map embed + map links), ContactSection (topic chips, prefill bus, working form), Footer (4 columns + concept disclosure), ConceptNote dialog (imagery/facts/customization honesty cards).
- Integration: single-page narrative in page.tsx (sandbox serves / only), analytics stub lib, sitemap.ts, JSON-LD CafeOrCoffeeShop, OG metadata.
- Image pipeline: scripts/gen-images.sh — 14 cohesive AI concept images (rate-limit retries; size constraint: 32px multiples).
- QA via agent-browser (desktop 1440×900 + mobile 390×844): rendered all 10 sections + footer; menu Signature filter → only Bumble ✓; full quiz flow → Coffee Tonic 4.7 pts (matches hand-computed engine math) ✓; wholesale form: empty submit → 6 field errors ✓, full submit → "Inquiry received." + row in DB ✓; product "Ask about this" → prefills contact topic+message ✓; contact submit → "Message sent." (DB count 2) ✓; concept dialog opens ✓; OSM map renders ✓; console: warnings only, no errors ✓; lint clean ✓.

Stage Summary:
- Complete single-page premium concept shipped; all forms really persist to SQLite via validated APIs; zero fabricated facts (unverified values render as "Ask in store/ask us"); every image replaceable via src/content/images.ts.
- Known limitations: single route (sandbox), EN-only copy (content layer is localization-ready), indicative 2024–2025 prices marked as such, AI concept imagery awaiting licensed replacement, OSM iframe needs internet.
---
Task ID: review-r2 — Styling details + new features (completed)
Agent: main agent (webDevReview round 2)

Work Log:
- QA baseline: server 200, no page errors, console warnings only (benign framer-motion scroll-offset notices) → stable, proceeded to enhancements.
- NEW FEATURE — Live café status: src/lib/cafe-status.ts computes Open/Closed from the verified published hours (Asia/Tashkent UTC+5, Mon–Sat 08–21, Sun 10–21, incl. "closing soon" and next-opening variants); <OpenStatusPill> with pulsing dot in Hero quick-facts + Visit hours block; refreshes every 30 s; hydration-safe.
- NEW FEATURE — Grind picker on bean products: 5 grind chips (whole/espresso/filter/press/moka) on shop cards; selection flows into the prefilled contact message (verified "ground to order" offer).
- NEW FEATURE — FAQ section (id=faq, nav+footer wired): 6 honest Q&A in src/content/faq.ts, shadcn Accordion, FAQPage JSON-LD emitted from the same content file (verified: script tags = FAQPage + CafeOrCoffeeShop).
- NEW FEATURE — "Copy my match" on quiz result: real clipboard write with copied-state feedback.
- NEW DETAIL — MarqueeBand rhythm strip between hero and menu (6 craft phrases, bean icons, edge mask, seamless loop).
- NEW DETAIL — Menu dotted leaders: classic board typography (name … price) with caramel hover spine + name color shift; badges moved under description.
- NEW DETAIL — Scroll progress thread (caramel gradient, 2px under header) + BackToTop floating button (appears past hero).
- NEW DETAIL — Brand favicon: src/app/icon.svg (cup + steam mark, espresso/caramel), wired via metadata.icons.
- Renumbered section kickers (FAQ 09, Visit 10, Contact 11); FAQ added to navigation array in site.ts.
- Verification (agent-browser, desktop+mobile): status pill shows "OPEN NOW — CLOSES AT 21:00" ✓; menu leaders render ✓; FAQ accordion opens ✓; JSON-LD types ✓; grind pick → prefill "…— for french press…" ✓; quiz run (experimental/any/milk/hot) → Bumble 4.4 pts = hand-computed 4.37 ✓; copy button present ✓; progress bar transform animates ✓; back-to-top visible ✓; lint clean ✓; dev.log 200s ✓.

Stage Summary:
- Site now has 13 sections + marquee + FAQ + live status; all additions stay within the honesty rules (status derived from published hours, FAQ answers sourced, no new unverified claims).
- Unresolved/next ideas: email delivery for inquiries (needs client SMTP), localization activation (content layer ready), real event dates slot-in, licensed photography swap.
---
Task ID: review-r3 — Bilingual RU/EN launch + menu discovery layer (completed)
Agent: main agent (webDevReview round 3)

Status assessment first: server 200, lint clean, APIs healthy, console clean → stable, so this round = new features.

Work Log:
- BUG FIX (major, visual): Tailwind font utilities were never wired — `font-sans` (body!), `font-mono`, and the `font-display` class used Tailwind's DEFAULT stacks (system-ui / SFMono); only `.display-*` and `.kicker` used next/font. Fixed by adding `--font-sans/--font-display/--font-mono: var(--cn-font-*)` to `@theme inline` in globals.css. Verified in browser: body→Inter, font-display→Fraunces, font-mono→JetBrains Mono. The whole site finally renders its intended typography.
- BUG FIX (a11y): duplicate DOM ids across the two forms — both ConsentCheckbox (`id="consent"`) and Honeypot (`id="website"`) rendered twice; labels/`querySelector` hit the wholesale form's node first. Added `id` props: `c-consent`/`w-consent`, `c-website`/`w-website`.
- BUG FIX (build): added `src/app/robots.ts` → 500 "conflicting public file and page file" because `public/robots.txt` existed; deleted the public file (app route now serves robots with `/api/` disallowed, verified 200).
- BUG FIX (layout): desktop navbar overflowed its fixed 1072px container at 1440 (all 10 items + switcher + phone + CTA). Nav now shows at `min-[1360px]`, wordmark "Tashkent" chip at `min-[1536px]`, nav item padding tightened. RU labels are ~35% wider and cannot fit at any viewport (container is capped) → desktop nav is EN-only; RU uses the sheet menu (verified: RU burger visible, no overflow).
- NEW FEATURE — full RU/EN bilingual site (the headline feature; fulfills the original spec's "localization-ready"):
  - `src/content/i18n.ts`: EN dictionary (shape source of truth) + full RU dictionary, type-enforced to match exactly (literal-widening helper `Widen`, array lengths enforced); `localize()` merge helper; `trError`/`trFieldErrors` for zod/API message translation (18 mapped messages + rate-limit regex).
  - `src/lib/lang-context.tsx`: LanguageProvider via `useSyncExternalStore` over localStorage (lint-clean, hydration-safe, SSR=EN); syncs `<html lang>` + document title per language.
  - RU content overrides in `src/content/i18n-ru-content.ts` (menu 11 items, drinks 10, FAQ 6, learn 4, wholesale offers 5 + steps 3, story chapters 5 + values 4 + signals 3, shop products 4 + principles 3) — EN files stay the single source of truth for data/prices/flags.
  - EVERY component consumes the dictionary: navbar (+switcher), hero, marquee, coffee (filters/blurbs/search/dialog/price), quiz, bean-to-cup 5 stages, roastery (products/grinds/CTA messages), space (moods + the brand's real RU Instagram self-description quote), story, learn, wholesale, faq, visit, contact, form-parts (labels/consent/sending/success), footer, concept dialog, status pill, back-to-top, mobile bar, skip link.
  - Display font: Fraunces has no Cyrillic → Playfair Display (latin+cyrillic, italic) loaded in layout; `html[lang="ru"]` swaps `--cn-font-display`; Inter/JetBrains got the cyrillic subset. Verified: RU h1 renders in Playfair.
  - API: `/api/recommend` accepts optional `lang` (zod enum); route localizes the drink dataset (RU names/taglines) and the engine returns RU reasons (TASTE/SOFT/BREW/MISC templates, RU feminine intensity for the fallback). Math identical both languages (hand-checked: fruity/pourover/black/cold → Пуровер 4.96≈"5.0 балла"). No `lang` → EN (backward compatible, verified).
  - Price formatting localized via dictionary fn: "35k UZS" ↔ "35 тыс. сум"; "Ask in store" ↔ "Спросите в зале" (no invented numbers in either language).
  - Honesty rules preserved in RU: verified badges, disclaimers, signals sources all translated; no new claims.
- NEW FEATURE — menu search: real text matching (name+description, active language) combined with category filters; Esc/clear button; live result count ("Найдено: 1" verified) + honest empty states.
- NEW FEATURE — menu item detail dialog: every board row is now a keyboard-accessible button; dialog shows category kicker, description, volume, honest price/badges + CTAs "Find a similar cup" (→quiz) and "Ask about this drink" (→prefilled contact, localized message template). Verified RU dialog render + prefills.
- NEW FEATURE — mobile quick-action bar: fixed bottom bar (<lg) after 75% hero scroll with call/map/quiz actions, iOS safe-area padding, and context awareness — the quiz CTA collapses (width-animated) while #find-your-cup/#contact/#wholesale are in view (IntersectionObserver). Back-to-top repositioned above it (`bottom-[calc(4.5rem+env())]`). Verified at 390×844: no overlap, correct link set in each context.
- NEW FEATURE — live Tashkent clock chip in Visit ("Местное время в Ташкенте · 16:19", 30s refresh, hydration-safe) next to the open/closed pill; `tashkentTime()` exported from cafe-status.
- Refactor: cafe-status.ts now returns semantic `{open, short, variant, time}`; the pill localizes copy (verified "Открыто сейчас — до 21:00").
- SEO: file-convention `src/app/opengraph-image.jpg` + `twitter-image.jpg` (og:image/twitter:image meta verified); robots.ts (200, Disallow /api/); FAQPage + CafeOrCoffeeShop JSON-LD re-verified.
- A11y/print: SkipLink component (first Tab stop → #main, styled on focus); print stylesheet — header/footer/marquee/[data-noprint] hidden, only #coffee prints as a clean board with break-inside:avoid rows.
- QA (agent-browser): EN+RU across desktop 1440 and mobile 390 — language persistence across reloads; RU search "латте"→1; RU quiz full flow (localized reasons); RU dialog; RU wholesale submit → "Заявка получена." + DB row; EN contact submit → "Message sent." + DB row; RU empty-submit shows all 7 validation errors in Russian; copy-match button gained execCommand fallback (headless-safe); console clean; lint clean; robots/sitemap/og/home all 200; QA test rows deleted after (DB count 0 for handoff).

Stage Summary:
- Site is now truly bilingual (EN/RU) with language-appropriate typography, a localized recommendation engine and localized validation; menu gained search + detail dialogs; mobile gained a context-aware action bar; Visit gained a live local clock; SEO/print/a11y details rounded out. Three real bugs fixed (fonts, duplicate ids, robots conflict) plus a navbar overflow.
- Files: new — content/i18n.ts, content/i18n-ru-content.ts, lib/lang-context.tsx, components/site/{skip-link,mobile-action-bar}.tsx, app/robots.ts, app/opengraph-image.jpg, app/twitter-image.jpg; edited — globals.css, layout.tsx (fonts), page.tsx (provider/skip/main id), all 18 site components, schemas.ts (+lang), recommendation-engine.ts (RU), api/recommend/route.ts, cafe-status.ts; deleted public/robots.txt.
- Unresolved / next ideas: UZ dictionary (third language — structure ready), email delivery for inquiries (needs client SMTP), real event dates + licensed photography slot-in (unchanged), EN FAQ JSON-LD only (RU FAQPage variant would need per-lang metadata), consider splitting routes when multi-route preview becomes possible.
