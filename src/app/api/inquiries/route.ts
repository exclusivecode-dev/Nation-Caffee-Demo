/**
 * POST /api/inquiries — store contact & wholesale form submissions.
 * GET  /api/inquiries — smoke-test only: returns the row count, no personal data.
 */
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { contactInquirySchema, formatZodErrors, wholesaleInquirySchema } from "@/lib/schemas";

const RATE_LIMIT = 10; // per IP per minute — forms are not for hammering
const RATE_WINDOW_MS = 60_000;

export async function POST(request: Request) {
  // 1. Parse the body safely.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  // 2. Rate-limit per IP before touching validation or the database.
  const ip = getClientIp(request);
  const { allowed, retryAfterSec } = checkRateLimit(`inquiry:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests — please wait ${retryAfterSec}s and try again, or call us at +998 99 222 50 49.`,
      },
      { status: 429, headers: { "Retry-After": String(retryAfterSec) } },
    );
  }

  // 3. Honeypot: the hidden `website` field is only filled by bots.
  //    Answer 200 {ok:true} silently and store nothing — no validation
  //    feedback, no rate-limit learning signal beyond the bucket above.
  const record = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : null;
  const website = record?.website;
  if (website !== undefined && website !== null && website !== "") {
    return NextResponse.json({ ok: true });
  }

  // 4. Branch on `type` and validate.
  const type = record?.type;
  if (type !== "contact" && type !== "wholesale") {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        fieldErrors: { type: ["Type must be \"contact\" or \"wholesale\""] },
      },
      { status: 400 },
    );
  }

  const parsed = type === "contact"
    ? contactInquirySchema.safeParse(body)
    : wholesaleInquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", fieldErrors: formatZodErrors(parsed.error) },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // 5. Persist. Flat columns for the shared fields; structured extras go into
  //    the `meta` JSON string. For wholesale, `topic` mirrors the business type.
  const meta: Record<string, unknown> = {
    consent: data.consent,
    userAgent: request.headers.get("user-agent") ?? undefined,
  };
  if (data.type === "wholesale") {
    meta.businessName = data.businessName;
    meta.businessType = data.businessType;
    if (data.estimatedMonthlyVolume) {
      meta.estimatedMonthlyVolume = data.estimatedMonthlyVolume;
    }
    if (data.interests.length > 0) {
      meta.interests = data.interests;
    }
  }

  try {
    const inquiry = await db.inquiry.create({
      data: {
        type: data.type,
        name: data.name,
        email: data.email,
        phone: data.phone ?? null,
        topic: data.type === "contact" ? data.topic : data.businessType,
        message: data.message,
        meta: JSON.stringify(meta),
      },
    });
    return NextResponse.json({ ok: true, id: inquiry.id }, { status: 201 });
  } catch (error) {
    console.error("[api/inquiries] failed to save inquiry:", error);
    return NextResponse.json(
      { ok: false, error: "Could not save your inquiry. Please try again or contact us directly." },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const count = await db.inquiry.count();
    return NextResponse.json({ ok: true, count });
  } catch (error) {
    console.error("[api/inquiries] GET failed:", error);
    return NextResponse.json(
      { ok: false, error: "Could not read inquiries count." },
      { status: 500 },
    );
  }
}
