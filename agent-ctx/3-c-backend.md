# Task ID: 3-c — backend subagent (full-stack-developer)

Status: ✅ complete (full detail appended to /home/z/my-project/worklog.md)

## Delivered (ownership list respected exactly)
- `prisma/schema.prisma` — `Inquiry` model added (User/Post untouched); `bun run db:push` ✅ (client v6.19.2 regenerated), `bunx prisma validate` ✅.
- `src/lib/schemas.ts` — zod v4: `contactInquirySchema`, `wholesaleInquirySchema`, `recommendationRequestSchema` + `formatZodErrors` + inferred types (`ContactInquiryInput`, `WholesaleInquiryInput`, `RecommendationRequest`). Enums pinned to domain contract via `as const satisfies readonly FlavorKey[]/BrewKey[]`.
- `src/lib/rate-limit.ts` — `checkRateLimit(key, limit=10, windowMs=60_000)` → `{allowed, retryAfterSec}`, lazy sweep, bucket cap; `getClientIp(request)` helper.
- `src/lib/recommendation-engine.ts` — pure `recommendDrinks(answers, dataset)` (top 3, deterministic, explainable reasons) + `describeIntensity`.
- `src/app/api/inquiries/route.ts`, `src/app/api/recommend/route.ts`, `src/app/api/menu/route.ts` (`dynamic = "force-static"`).

## API contract (stable for frontend agent)
- `POST /api/inquiries` → `201 {ok:true,id}`; `400 {ok:false,error,fieldErrors?}`; `200 {ok:true}` honeypot; `429 {ok:false,error}` + `Retry-After`; `500 {ok:false,error}`. Contact & wholesale shapes per zod schemas; hidden honeypot field `website` must stay empty.
- `POST /api/recommend` → `200 {ok:true, recommendations:[{drink, score(2dp), reasons[]}]}` top-3 sorted desc.
- `GET /api/inquiries` → `{ok:true,count}` · `GET /api/menu` → `{ok:true,categories,items}`.

## Notes for next agents
- `/api/recommend` imports `@/content/drinks`, `/api/menu` imports `@/content/menu` (Task 3-b, parallel) — routes compile once those files land; expected, not an error.
- Reuse `src/lib/schemas.ts` client-side for inline form validation; phone is optional, trimmed, regex `^(tel:)?\+?[0-9 ()-]{5,20}$`, `""` → treated as absent.
- Verified: zod accept/reject paths, engine math hand-checked (5.20/0.81/0.02 fixture), Prisma create/count/delete, full HTTP smoke test (10 req/min limit fires exactly at the 11th request). Smoke rows cleaned; Inquiry count is 0.
