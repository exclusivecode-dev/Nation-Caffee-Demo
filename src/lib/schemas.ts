/**
 * Coffee Nation — zod validation schemas for the API layer.
 *
 * These schemas are the single validation contract shared by the frontend
 * forms and the route handlers: the client can reuse them for inline
 * validation, the server trusts nothing else.
 */
import { z } from "zod";
import type { BrewKey, FlavorKey } from "@/lib/types";

// ---------- Shared field rules ----------

/** Optional "tel:" prefix, optional "+", then 5–20 of digits/spaces/parens/hyphens. */
const PHONE_RE = /^(tel:)?\+?[0-9 ()-]{5,20}$/;

/**
 * Phone: trimmed before validation, empty string is treated as "not provided"
 * and normalized to `undefined`.
 */
const phoneField = z
  .string()
  .max(30, "Phone must be 30 characters or fewer")
  .optional()
  .transform((v) => (typeof v === "string" ? v.trim() : undefined))
  .refine((v) => v === undefined || v === "" || PHONE_RE.test(v), {
    message: "Enter a valid phone number, e.g. +998 90 123 45 67",
  })
  .transform((v) => (!v ? undefined : v));

/**
 * Honeypot: hidden field that real users never fill. Must stay empty —
 * a non-empty value is treated as spam before it ever reaches this schema.
 */
const honeypotField = z.string().max(0, "This field must remain empty").optional();

const consentField = z.literal(true, {
  message: "Please confirm you agree to be contacted about your inquiry",
});

const nameField = z
  .string()
  .trim()
  .min(2, "Please tell us your name (at least 2 characters)")
  .max(80, "Name must be 80 characters or fewer");

const emailField = z
  .string()
  .trim()
  .email("Enter a valid email address");

const messageField = z
  .string()
  .trim()
  .min(10, "Tell us a little more (at least 10 characters)")
  .max(2000, "Message must be 2000 characters or fewer");

// ---------- Contact inquiry ----------

export const contactInquirySchema = z.object({
  type: z.literal("contact"),
  name: nameField,
  email: emailField,
  phone: phoneField,
  topic: z.enum(["general", "wholesale", "events", "collaboration", "shop"], {
    message: "Choose what your message is about",
  }),
  message: messageField,
  website: honeypotField,
  consent: consentField,
});

// ---------- Wholesale inquiry ----------

export const wholesaleInquirySchema = z.object({
  type: z.literal("wholesale"),
  name: nameField,
  email: emailField,
  phone: phoneField,
  businessName: z
    .string()
    .trim()
    .min(2, "Please tell us your business name (at least 2 characters)")
    .max(120, "Business name must be 120 characters or fewer"),
  businessType: z.enum(["cafe", "restaurant", "office", "hotel", "other"], {
    message: "Choose your business type",
  }),
  estimatedMonthlyVolume: z
    .enum(["under-10kg", "10-50kg", "50-100kg", "over-100kg", "not-sure"])
    .optional(),
  interests: z
    .array(
      z.enum(["beans", "grinding", "equipment", "training", "barista-support"], {
        message: "Unknown area of interest",
      }),
    )
    .max(5, "Choose up to 5 areas of interest"),
  message: messageField,
  website: honeypotField,
  consent: consentField,
});

// ---------- Find Your Cup request ----------

/** Kept in lockstep with `FlavorKey` in src/lib/types.ts via satisfies. */
const FLAVOR_KEYS = [
  "chocolate",
  "fruity",
  "floral",
  "sweet",
  "experimental",
] as const satisfies readonly FlavorKey[];

/** Kept in lockstep with `BrewKey` in src/lib/types.ts via satisfies. */
const BREW_KEYS = [
  "espresso",
  "filter",
  "frenchpress",
  "pourover",
  "any",
] as const satisfies readonly BrewKey[];

export const recommendationRequestSchema = z.object({
  taste: z.enum(FLAVOR_KEYS, { message: "Pick a taste direction" }),
  brew: z.enum(BREW_KEYS, { message: "Pick a brew method" }),
  milkOk: z.boolean({ message: "milkOk must be true or false" }),
  coldOk: z.boolean({ message: "coldOk must be true or false" }),
  /** Response language for reason copy — defaults to "en". */
  lang: z.enum(["en", "ru", "uz"]).optional(),
});

// ---------- Inferred types ----------

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
export type WholesaleInquiryInput = z.infer<typeof wholesaleInquirySchema>;
export type RecommendationRequest = z.infer<typeof recommendationRequestSchema>;

// ---------- Helpers ----------

/**
 * Flatten a ZodError into `Record<field, messages[]>` — the shape returned by
 * the API as `fieldErrors` and consumed by the forms. Issues without a path
 * (form-level) are collected under `"_form"`.
 */
export function formatZodErrors(err: z.ZodError): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of err.issues) {
    const key = issue.path.length > 0 ? issue.path.map(String).join(".") : "_form";
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return fieldErrors;
}
