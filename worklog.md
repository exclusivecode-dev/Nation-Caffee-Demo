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
- NEW FEATURE — mobile quick-action bar: fixed bottom bar (<lg) after 75% hero scroll with call/map/quiz actions, iOS safe-area padding, and context awareness — the quiz CTA collapses (width-animated) while #find-your-cup/#contact/#wholesale are in view (IntersectionObserver). Back-to-top repositioned above it via a safe-area-aware bottom offset. NOTE: never write literal Tailwind arbitrary-class syntax (e.g. bracket/calc/env classes) in this worklog — Tailwind 4's scanner extracts candidates from .md files and an invalid one breaks the CSS build (caused a site-wide 500 in round r4).
- NEW FEATURE — live Tashkent clock chip in Visit ("Местное время в Ташкенте · 16:19", 30s refresh, hydration-safe) next to the open/closed pill; `tashkentTime()` exported from cafe-status.
- Refactor: cafe-status.ts now returns semantic `{open, short, variant, time}`; the pill localizes copy (verified "Открыто сейчас — до 21:00").
- SEO: file-convention `src/app/opengraph-image.jpg` + `twitter-image.jpg` (og:image/twitter:image meta verified); robots.ts (200, Disallow /api/); FAQPage + CafeOrCoffeeShop JSON-LD re-verified.
- A11y/print: SkipLink component (first Tab stop → #main, styled on focus); print stylesheet — header/footer/marquee/[data-noprint] hidden, only #coffee prints as a clean board with break-inside:avoid rows.
- QA (agent-browser): EN+RU across desktop 1440 and mobile 390 — language persistence across reloads; RU search "латте"→1; RU quiz full flow (localized reasons); RU dialog; RU wholesale submit → "Заявка получена." + DB row; EN contact submit → "Message sent." + DB row; RU empty-submit shows all 7 validation errors in Russian; copy-match button gained execCommand fallback (headless-safe); console clean; lint clean; robots/sitemap/og/home all 200; QA test rows deleted after (DB count 0 for handoff).

Stage Summary:
- Site is now truly bilingual (EN/RU) with language-appropriate typography, a localized recommendation engine and localized validation; menu gained search + detail dialogs; mobile gained a context-aware action bar; Visit gained a live local clock; SEO/print/a11y details rounded out. Three real bugs fixed (fonts, duplicate ids, robots conflict) plus a navbar overflow.
- Files: new — content/i18n.ts, content/i18n-ru-content.ts, lib/lang-context.tsx, components/site/{skip-link,mobile-action-bar}.tsx, app/robots.ts, app/opengraph-image.jpg, app/twitter-image.jpg; edited — globals.css, layout.tsx (fonts), page.tsx (provider/skip/main id), all 18 site components, schemas.ts (+lang), recommendation-engine.ts (RU), api/recommend/route.ts, cafe-status.ts; deleted public/robots.txt.
- Unresolved / next ideas: UZ dictionary (third language — structure ready), email delivery for inquiries (needs client SMTP), real event dates + licensed photography slot-in (unchanged), EN FAQ JSON-LD only (RU FAQPage variant would need per-lang metadata), consider splitting routes when multi-route preview becomes possible.
---
Task ID: review-r4 — Critical CSS fix + tray/lexicon/deep-link features (completed)
Agent: main agent (webDevReview round 4)

Status assessment first: found the site DOWN — GET / returned 500.

Work Log:
- BUG FIX (critical, site-wide 500): globals.css failed to parse — an invalid CSS rule with an empty env() was being emitted by Tailwind. Root cause chain: Tailwind 4's scanner extracts candidates from EVERY project file including .md — this worklog contained the r2 back-to-top class written out literally (a bracketed calc+env arbitrary class, missing its safe-area argument) and Tailwind compiled it as a real utility; Lightning CSS then died parsing the broken env() rule. NOTE: the r4 entry you are reading originally re-quoted that literal and RE-BROKE the build within the same round — proof of how easy this trap is. Fix: (a) registered a real `@utility bottom-above-mobilebar` in globals.css and used it in back-to-top.tsx instead of any arbitrary calc+env class, (b) scrubbed ALL bracket-class literals from worklog.md and the globals.css comment. LESSON for all future rounds: describe classes in prose in this file; NEVER write literal Tailwind arbitrary-class syntax (square brackets with calc/env or any arbitrary value) anywhere in .md files inside the project — the scanner will try to compile them.
- Ops note: the dev server process had died during the round (repeated "Fast Refresh … runtime error" then exit); restarted with nohup bun run dev, appended to dev.log.
- BUG FIX: Link2Check does not exist in installed lucide-react → replaced with Link2 + Check states; fixed a duplicated Check import introduced in the same edit.
- BUG FIX: story-section.tsx used cn() without importing it (runtime crash on /) → import added.
- BUG FIX (React): ShortlistProvider's useSyncExternalStore getSnapshot returned a fresh array per call → "getSnapshot should be cached" infinite loop + error overlay on every load. Store now caches raw string + parsed array (and returns a stable EMPTY singleton for the empty tray).
- NEW FEATURE — "Your tray" shortlist (the round's headline): src/lib/shortlist-context.tsx (localStorage-backed store, same external-store pattern as language, max 12 items, only {kind,id} persisted so names re-localize on language switch; resolveTrayItems drops ids that no longer exist in the content layer); src/components/site/tray.tsx (floating pill bottom-LEFT with count badge, appears only when count>0, above the mobile action bar via the new utility; dialog lists items with kind chips (Coffee/Beans/Find your cup), per-item remove with layout animation, Clear, and ONE honest CTA: "Ask about all of these" → prefillContact(topic shop, names listed) → real inquiry; explicitly NOT a cart, nothing totaled); src/components/site/save-button.tsx (shared pill + icon variants). Save entry points: menu item detail dialog (Save to tray + explainer line), roastery product cards (floating bookmark over the photo), quiz result (Save my match). All EN/RU. trackEvent tray_add/tray_remove/tray_ask_all wired.
- NEW FEATURE — shareable quiz deep link: results encode answers as ?cup=taste-brew-milk-cold (encodeCup/decodeCup with full validation); "Copy link" button copies the URL (clipboard + execCommand fallback); on load a ?cup= param restores answers, auto-runs /api/recommend, then history.replaceState strips the param (refresh doesn't pin someone else's answers). Verified: /?cup=fruity-pourover-1-0 → "Top match · 5.0 pts — Pour Over", param stripped, math matches engine hand-check.
- NEW FEATURE — coffee lexicon: src/content/lexicon.ts (8 GENERIC specialty-coffee definitions — espresso/crema/batch brew/pour over/french press/cupping/single origin/roast level; no Coffee Nation claims → honesty-safe) + ruLexiconEntries overrides; flip-card grid (2×4, lg 4×2) in the Learn section: tap/Enter flips, aria-pressed + full definition as aria-label, reduced-motion-safe opacity swap.
- NEW FEATURE — time-aware hero greeting chip: tashkentGreeting() in cafe-status.ts buckets the real Asia/Tashkent clock (05–11 morning / 11–17 afternoon / 17–23 evening / else night); chip above the hero kicker with Sun/Sunrise/Moon/MoonStar icon + local HH:MM, 30 s refresh, client-only (hydration-safe). Verified EN "Good evening from Tashkent 17:03" and RU "Добрый день из Ташкента 16:53".
- STYLE details: marquee pauses on hover (animation-play-state rule verified in served CSS) + will-change; slow Ken Burns drift on the hero backdrop (22 s alternate scale 1→1.08, killed by the global reduced-motion guard); faint coffee-ring stain ornament (imperfect double-ring inline SVG, opacity .05/.07 dark) behind every SectionHeading — the site's quiet signature; story chapter 1 gets an editorial drop cap (::first-letter Fraunces 3.1em terracotta, computed 46.5px verified); menu board rows alternate a parchment stripe (odd:bg-parchment/40) and reveal a small "+" affordance on hover; menu filter chips + option buttons got active:scale press feedback; footer colophon line ("Set in Fraunces, Inter & JetBrains Mono · imagery: AI concept visuals", EN+RU).
- i18n: all new strings added to BOTH dictionaries (hero.greeting, coffee.save/saved/saveAria/savedAria/savedNote, fyc.copyLink/linkCopied/saveMatch/savedMatch, tray.* block, learn.lexiconKicker/Title/Hint, footer.colophon); RU lexicon overrides appended to i18n-ru-content.ts.
- QA (agent-browser, 1440×900 + 390×844, EN+RU): tray save→storage→button toggle→badge→dialog list→remove (storage + live count update)→ask-all prefill ("Hello! I'd like to ask about: "Latte" — availability and current prices, please.") ✓; persistence across reload ✓ (badge "сохранено: 2" after seeded reload); RU tray dialog fully localized ✓; deep link restore + param strip ✓; 8 lexicon cards flip, RU definitions ✓; greeting chips EN/RU ✓; drop cap/stain/colophon/marquee-pause verified via computed styles + served CSS ✓; mobile: tray pill + back-to-top sit above the action bar, no overlap ✓; POST /api/inquiries smoke → 201, row deleted after (DB count 0 for handoff) ✓; console clean after clearing stale crash-window entries ✓; lint clean ✓.

Stage Summary:
- Site upgraded from "stable" to "stable + 4 new honest features" (tray, shareable quiz, lexicon, greeting) and 6 styling details; 5 real bugs fixed incl. one that took the whole site down.
- Files: new — content/lexicon.ts, lib/shortlist-context.tsx, components/site/{tray,save-button,lexicon}.tsx; edited — globals.css (@utility bottom-above-mobilebar, kenburns/drop-cap/stain/marquee-pause), worklog.md (class literals removed!), back-to-top.tsx, find-your-cup.tsx, coffee-section.tsx, roastery.tsx, learn-section.tsx, story-section.tsx, section-heading.tsx, hero.tsx, footer.tsx, cafe-status.ts, i18n.ts, i18n-ru-content.ts, page.tsx (ShortlistProvider + Tray), lib/cafe-status.ts (greeting helper).
- Known limitations / next ideas: clipboard-dependent buttons ("Copy link", "Copy my match") show feedback only where the clipboard API is permitted (headless blocks it — real browsers fine); UZ dictionary still open; email delivery for inquiries still needs client SMTP; licensed photography swap unchanged; the tray is intentionally not a cart — if a real order flow is ever requested, it needs pricing confirmation from the client first.
- ADDENDUM (same round): after scrubbing the literals, / 500'd ONE more time — the broken rule was still being emitted from Turbopack's stale candidate cache even though sources were clean. `rm -rf .next node_modules/.cache` + dev-server restart cleared it; verified the served CSS now contains zero empty env() rules and the bottom-above-mobilebar utility. So the full recovery recipe for this failure class: (1) remove the offending candidate from ALL files incl. .md, (2) delete .next + node_modules/.cache, (3) restart the dev server.

---
Task ID: review-r5 — Taste map, brew calculator, explainable quiz, today highlight + type-safety sweep (completed)
Agent: main agent (webDevReview round 5)

Status assessment first: server 200, lint clean, console clean, all 12 sections + footer render, APIs healthy → stable, so this round = 4 new features + styling details + a type-safety sweep.

Work Log:
- NEW FEATURE — "The taste map" (headline): interactive SVG scatter in the coffee section plotting ALL 10 drinks by their REAL flavor vectors from src/content/drinks.ts (the same numbers /api/recommend scores): x = bright-fruity ↔ rich-chocolatey, y = classic ↔ experimental, bubble size = intensity, color = serving temperature. Positioned from data, not invented. Dense milky-espresso cluster (honest consequence of the data) gets editorial leader lines with hand-tuned label offsets (fixed a real collision bug found in QA where Latte/Cappuccino labels merged). Hover/focus ring + live caption (name + tagline); click/Enter scrolls the board to that drink and flashes its row (one-shot caramel keyframe, id menu-row-*); RU names/taglines localized via localize() + ruDrinks; axis labels/legend/hint localized; trackEvent taste_map_pick. Files: new components/site/taste-map.tsx; coffee-section.tsx (row ids + flash state + TasteMap mount); 5 new dictionary keys in both languages.
- NEW FEATURE — "Brew math" calculator in Learn: generic industry starting ratios (pour over 1:16, french press 1:15, espresso 1:2, moka 1:10, cold brew 1:8) — language-neutral numbers in new src/content/brew.ts, all copy in the i18n dictionaries (EN+RU). Real instant math both directions: water-mode (coffee = water / ratio) and espresso dose-mode (yield = dose × ratio); verified 250ml→15.5g (pour over) and 18g→36g / slider 20g→40g (espresso) in-browser. Method chips with ratio badges, slider, big tabular-num readouts, recipe card (grind/time/temp/ratio), per-method note, honesty disclaimer ("generic starting points, not commandments"). trackEvent brew_calc_method. Files: new components/site/brew-calculator.tsx; learn-section.tsx mounts it between formats and lexicon.
- NEW FEATURE — explainable quiz result: FlavorBars block inside the top-match card renders the winning drink's actual 5-dimension vector as animated bars with exact dataset values (0.30/0.80/0.70/0.35/0.40 verified for Pour Over) + "your pick" marker on the visitor's chosen taste + honest caption ("the same numbers the engine matched against"). Reduced-motion safe. Files: find-your-cup.tsx (+FlavorBars), fyc.profileTitle/profileHint/yourPick keys EN+RU.
- NEW FEATURE — "Today" highlight in Visit hours: real Asia/Tashkent clock (new tashkentDow() helper in cafe-status.ts) drives a sage background + localized chip (Today/Сегодня) on the current hours row; hydration-safe (client-only set via the same indirection pattern as the existing clock). Verified EN+RU.
- STYLE — ghost section numerals: giant italic display numerals (opacity .05/.08 dark) now sit behind every SectionHeading on the left, balancing the coffee-ring stain on the right — 11 rendered across the site, verified in screenshots (works with Fraunces and Playfair). Plus display-2 gained text-wrap balance. globals.css: .ghost-numeral(-dark), cn-row-flash keyframes, .row-flash.
- BUG/type sweep — ran tsc for the first time this project and found 27 pre-existing src errors (+3 new from this round); fixed ALL of them: AnalyticsEvent union now includes every event actually emitted (quiz_shared_open, quiz_share_link, taste_map_pick, brew_calc_method, contact_click, language_switch, tray_add, tray_remove, tray_ask_all); Widen type gained a readonly-tuple branch (marquee.phrases was the blocker) + en-side cast at the dictionaries assignment; setFieldErrors updaters now delete keys instead of writing undefined (contact + wholesale); FindYourCup submit onClick wrapped; StaggerGroup accepts role/ariaLabel passthrough. Result: 0 TypeScript errors in src (examples/ and skills/ folders have their own unrelated pre-existing errors, out of site scope).
- BUG (env) — "attempt to write a readonly database" 500s on POST /api/inquiries mid-round: my git stash push/pop (used to compare pre-existing tsc errors) replaced db/custom.db's inode while the running Prisma engine held stale fds. Diagnosis via dev.log (PrismaClientUnknownRequestError, SqliteError 1032), fix = dev server restart. Ops note: the sandbox reaps servers spawned with plain nohup/background &; the reliable recipe here is a double-fork subshell: (setsid bun run dev >> dev.log 2>&1 &) — verified alive at t+60s and serving writes after.
- QA (agent-browser, desktop 1440×900 + mobile 390×844, EN+RU): taste map 10 bubbles/labels render EN+RU, no label collisions, hover caption + focus ring ✓, Bubble click → scroll + row-flash class verified ✓; brew calculator all 5 methods, slider math both modes ✓, RU strings ✓; quiz deep link ?cup=fruity-pourover-1-0 → Pour Over 5.0 + profile bars with correct vector + your-pick chip ✓; Visit today row (Понедельник — суббота + Сегодня chip) ✓; ghost numerals ×11 ✓; mobile: no horizontal overflow, map/brew cards render, action bar intact ✓; browser form e2e re-verified after restart (Message sent. + DB row 1, cleaned to 0) ✓; honeypot incidentally re-proven (a stray programmatic fill of the hidden field swallowed a submit silently) ✓; robots/sitemap/health 200 ✓; lint clean ✓; tsc 0 src errors ✓; test rows all deleted (inquiries count = 0 for handoff).

Stage Summary:
- The concept now has a data-visualization layer (taste map + flavor bars) and a utility layer (brew calculator) that are all derived from the same honest dataset as the recommendation engine — the site's "transparency" story is now interactive, not just textual.
- Known limitations / next ideas: UZ dictionary still the big open item (structure ready); map labels are ~8px on mobile (acceptable; caption + tap-to-board carry the detail); brew calculator intentionally uses generic ratios, not Coffee Nation recipes; email delivery + licensed photography unchanged; pre-existing tsc errors in examples/ and skills/ folders are out of scope (reference material, not part of the Next build).
- Files: new — src/content/brew.ts, src/components/site/{taste-map,brew-calculator}.tsx; edited — src/content/i18n.ts (tasteMap/brew/todayChip/profile* keys EN+RU, Widen tuple branch, dictionaries cast), src/components/site/{coffee-section,find-your-cup,visit-section,learn-section,section-heading,motion,contact-section,wholesale-section}.tsx, src/lib/{analytics,cafe-status}.ts, src/app/globals.css, worklog.md (this entry).

---
Task ID: F1-uz
Agent: i18n translator subagent
Task: Create src/content/i18n-uz.ts — full Uzbek UI dictionary

Work Log:
- Read worklog.md (research + i18n design rules) and src/content/i18n.ts in full (1386 lines): `en` shape (source of truth), `ru` as meaning/copy reference, Widen/UiStrings contract, localize/localizeList helpers, and the VALIDATION_* maps (left untouched — those stay in i18n.ts per spec).
- Baseline `bunx tsc --noEmit` captured: TS2307 "Cannot find module '@/content/i18n-uz'" at src/content/i18n.ts(24,20) plus pre-existing errors in examples/, skills/, src/app/api/recommend/route.ts, src/components/site/marquee-band.tsx, src/components/site/tray.tsx.
- Created src/content/i18n-uz.ts (~640 lines): `import type { UiStrings } from "./i18n"; export const uz: UiStrings = {...}` — every nested key, array length (bullets 3, chapters 3, moods 4, principles 3, wholesale.audiences 4, intensity 5) and function signature mirrored (callAria, saveAria/savedAria, resultsFound, priceK, detailsAria, dialog.askMessage, tasteMap.findOnBoard, stepOf, topMatch, copyText, askBeans/askOther, learn.askMessage, cupsOut, transitNote (identity), status.* fns, tray.openAria/removeAria/askMessage/countLine).
- Orthography: Latin script; oʻ/gʻ use U+02BB (204×) and glottal ʼ uses U+02BC (taʼm, eʼlon, maʼlumot…, 28×); zero ASCII/U+2019 apostrophes in copy (audited programmatically; also caught & removed one stray U+00AD soft hyphen). Kept as loanwords per Tashkent specialty usage: espresso, cappuccino, latte, flat white, V60, pour over, batch, filter, cold brew, signature, bloom, "specialty kofe", master-klass; kept verbatim: Coffee Nation, phone numbers, you@business.uz, +998 …, Afrosiab 14/1, Oybek, Fraunces/Inter/JetBrains Mono, Asia/Tashkent, prices as data. Warm idiomatic choices: "Assalomu alaykum!" openers in all DM/call templates, tray → "podnos", board → "doska", roastery → "qovurxona", coffee shop → "kofey", café room → "zal", Space → "Makon", Visit → "Tashrif", Craft → "Hunar", Beans → "Don", Wholesale → "Ulgurji"; no plural suffix after numerals (cupsOut → "≈ 2 chashka", countLine conditional like RU).
- Verify: `bunx tsc --noEmit` → ZERO errors in src/content/i18n-uz.ts (full shape/type enforcement passed, incl. tuple lengths); the i18n.ts(24) TS2307 is gone. Runtime smoke via `bun -e "import('./src/content/i18n-uz.ts')"`: module loads, arrays 3/5/3/4/3/4, template fns render correctly ("Coffee Nation raqamiga qoʻngʻiroq qiling: +998 99 222 50 49", "25 ming soʻm", "1-qadam / 3", "≈ 2 chashka (250 ml)"). No other files modified; no dev server, no builds.

Stage Summary:
- Produced: src/content/i18n-uz.ts — complete, type-safe Uzbek dictionary (en/ru/uz now all present; `dictionaries` record in i18n.ts is fully populated, so the 500 from the missing module import is resolved at the type/source level).
- Choices worth a human glance: "kofey" for coffee shop (vs traditional "qahvaxona"), "Makon" for Space, "podnos"/"doska" Russian-era loanwords that read naturally in Uzbek, "Taʼm tizimi" for "taste engine", "Don" for the Beans nav label, "sobiq «Rossiya» mehmonxonasi" for the former Hotel Russia landmark; "specialty kofe" left half-loanword deliberately. VALIDATION_UZ strings were NOT duplicated — they live in i18n.ts.
- tsc --noEmit after: 0 errors in src/content/i18n-uz.ts; remaining errors are all pre-existing and unrelated to this file — src/app/api/recommend/route.ts(50,65) (recommendDrinks expects ReasonLang "en"|"ru", receives Lang incl. "uz"), src/components/site/marquee-band.tsx(19,10) (reads t.marquee.phrases but no `marquee` key exists in ANY dictionary — the key is missing from `en` itself, so components and dictionary drifted apart after the review-r5 round), src/components/site/tray.tsx(57,35) (resolveTrayItems still typed "en"|"ru"), plus unrelated examples/websocket/* and skills/* type errors (out of site scope). These need an owner: widen ReasonLang/resolveTrayItems for "uz" and re-add a `marquee` key (EN/RU/UZ) to the dictionaries.
---
Task ID: F6
Agent: frontend section-refinement specialist
Task: De-AI sections, integrate real photography, section renumbering

Work Log:
- Read worklog (context), the rebuilt media registry (photos/videos, no images export), all six target sections, SectionHeading, motion helpers, beans/menu/i18n content, and the orchestrator's film-section + reviews-section for the new frame conventions (rounded frames, hairline ring, mono subject captions).
- bean-to-cup.tsx: full rewrite. Removed the 5 stage images and the entire image/text alternating spine layout (and the framer scroll/spring plumbing that only served it). Now a purely typographic timeline: hairline rules above/below and between the five rows (divide + border), each row a 12-col grid with a caramel mono step number, the stage title as a mono kicker, display heading, and body copy. All copy still comes from t.btc.stages; section id/aria unchanged; index stays 03.
- space-section.tsx: rebuilt the collage as an asymmetric editorial gallery of the four real portrait stills (stillShelves, stillTable, stillSofa, stillArchway). Desktop: 12-col grid with a tall 9/16 anchor on the left, a mid frame pushed down (starting at column 6), a smaller frame pushed further down (columns 10-12), and a fourth still on a second row under the middle — staggered offsets for generous whitespace. Mobile: 2-col with the anchor full-width and the archway full-width in a calmer landscape crop. Every frame: rounded corners, espresso-tinted hairline ring, soft shadow, next/image fill with object-cover inside a fixed-ratio box, sensible sizes, lazy, and a tiny mono uppercase caption taken verbatim from the photo's subject field. Kept the brand Instagram quote and the four mood cards untouched; index now 06.
- story-section.tsx: replaced the retired cupping figure with photos.cupTiramisuBooks as one small near-native portrait frame (native-ratio box, hairline ring, mono subject caption) in the sticky side rail; values + honest signals untouched; index now 08.
- learn-section.tsx: removed the cupping banner entirely — the heading row is now typographic-only (full-width SectionHeading), letting the real format cards below carry the section. No photo added: the only suggested anchor photo also appears in the coffee proof strip, and duplicating it on one page read as clutter. Formats/brew calc/lexicon logic untouched; index now 09.
- roastery.tsx: removed the wide roaster banner and all four product photos (files were referenced directly, bypassing the registry). ProductCard is now a confident typographic data sheet: mono kind microlabel (reuses the existing roastery filter words for beans/equipment), display name with the tray bookmark chip now inline in the header, description, hairline-ruled details rows (divide rules, mono microlabels), availability chip, format chips, the real grind picker (all ids/labels/CTA messages unchanged), and the prefilled inquiry CTA. Filters + AnimatePresence animation untouched; index stays 04. The now-unused banner kicker string remains in the dictionaries (content files off-limits).
- coffee-section.tsx: menu list, filters, search, dialogs, taste map, tray saves all untouched. Added one quiet proof strip at the very end: hairline top rule, then the two real handwritten boards at 150-160px square and three small cup stills (glass latte, cappuccino + macaron, iced latte) at 140px, separated from the boards by a vertical hairline on desktop. NO heading — no suitable dictionary key exists, so per the honesty rules the strip runs caption-only, each caption being the photo's actual subject. Wrapping flex keeps it orderly on mobile.
- Renumbering (SectionHeading index only): space 05→06, story 06→08, learn 07→09, wholesale 08→10, faq 09→11, visit 10→12, contact 11→13. Coffee 01, find-your-cup 02, bean-to-cup 03, roastery 04, film 05, reviews 07 already correct; find-your-cup itself untouched. No numbering exists in content/site.ts, so no content edits.
- Verified in rendered HTML (curl, server untouched): GET / returns 200; all ten subject captions present; kicker numerals form a clean 01→13 sequence, each exactly once; zero retired AI file paths served.

Stage Summary:
- All six remaining AI-image sections are now typographic-first or real-photo-first; the page's imagery is 100% the café's own photography/video. Editorial system unified: rounded frames with hairline rings, soft shadows, near-native display sizes, mono subject captions as the only captions, hairline rules as connectors, no invented facts or dictionary strings anywhere (unused banner/figcaption keys left in place).
- Files changed: bean-to-cup.tsx, space-section.tsx, story-section.tsx, learn-section.tsx, roastery.tsx, coffee-section.tsx (+index-only edits in wholesale-section.tsx, faq-section.tsx, visit-section.tsx, contact-section.tsx). No content files, no hero/film/reviews/page/navbar/footer/tray/quiz changes.
- Verification: tsc zero errors under src (examples/ and skills/ pre-existing only); lint zero problems in touched files (2 pre-existing react-hooks/static-components errors remain in hero.tsx — flagged for owner, file off-limits to me); both retired-imagery greps zero hits across src; dev.log shows only the pre-existing marquee-band error from before this session and clean compiles since; live page 200 with correct captions/numbering.
- For the orchestrator: (1) hero.tsx currently fails lint (a component defined during render in the rebuilt hero) — one-line refactor needed by whoever owns that file; (2) the footer colophon and the concept dialog still say imagery is AI concept visuals (strings in the i18n dictionaries + footer/concept-dialog components — all outside my scope) and are now factually wrong since the swap to real photography; (3) unused dictionary keys after this round: roastery.bannerKicker, story.figcaption; (4) photos.cappuccinoTerrace and photos.dessertTiramisu are currently unused by design (restraint over coverage).

---
Task ID: review-r6 — Taste map removed per user decision (completed)
Agent: main agent (webDevReview round 6)

Status assessment first: server 200, tsc 0 src errors, lint clean (the F1-uz/F6 handoff debts — hero lint, marquee key, tray/recommend uz widening — were all already resolved by later rounds; marquee-band.tsx no longer exists). Stable → this round executes the user's explicit design decision: **the taste map (SVG scatter chart) is unnecessary — remove it**. "Find Your Cup" keeps the conversational quiz → explainable result cards; no 2D flavor scatter anywhere.

Work Log:
- REMOVED src/components/site/taste-map.tsx entirely (the interactive SVG scatter plotting all 10 drinks by flavor vector).
- coffee-section.tsx: removed the TasteMap import + mount, the pickFromMap handler, the flashed/flashTimer state, the MenuRow `flashed` prop and its row-flash class branch, and the now-unused useRef import. The section now flows menu board → price note → real-photo proof strip with no orphan gap.
- Dictionaries: removed `coffee.tasteMap` blocks from i18n.ts (EN + RU) and i18n-uz.ts (UZ) — 13 keys each incl. the findOnBoard() template fn.
- analytics.ts: dropped the `taste_map_pick` event from the AnalyticsEvent union.
- globals.css: removed the cn-row-flash keyframes and .row-flash class (served only the map's pick highlight).
- Verification: rg for taste-map|TasteMap|tasteMap|taste_map|row-flash|tm-ring across src → ZERO hits; `bunx tsc --noEmit` → 0 errors under src; `bun run lint` → clean; dev.log compiles clean (only benign Fast Refresh full-reload warnings from dictionary edits).
- QA (agent-browser): `/` 200; body contains no "taste map"/«карта вкуса»/"taʼm xaritasi" strings; menu board intact (11 menu-row rows); proof strip intact (5 real-photo figures); #find-your-cup present; no horizontal overflow on 390×844 and 1440×900; console clean (HMR logs only, no errors).
- Golden path re-verified after removal: quiz in UZ (fruity → pour over → black + cold) → POST /api/recommend 200 → Pour Over 5.0 with localized tagline, reason bullets (EN copy per documented uz fallback), real vector bars 0.30/0.80/0.70/0.35/0.40 + "SIZNING TANLOVINGIZ" marker. API spot-checks in EN and UZ both ok:true.
- Ops note: a stale background `gen-images.sh` run from the old Task-2 era was found re-entering and re-creating retired AI jpgs in public/images/ (the site now uses real photography only); killed the process, deleted the stray files, left public/images/real/ untouched.

Stage Summary:
- The data-viz layer added in review-r5 is now down to the quiz's own explainable FlavorBars; the board + quiz remain the taste-discovery path. Decision recorded: do not reintroduce any flavor scatter/map visualization.
- Files: deleted src/components/site/taste-map.tsx; edited coffee-section.tsx, i18n.ts, i18n-uz.ts, analytics.ts, globals.css.
- Known limitations unchanged: /api/recommend reason copy falls back to EN for lang=uz (structured data + UI fully localized); email delivery + licensed photography still open items; examples/ and skills/ folders carry pre-existing tsc errors out of site scope.
