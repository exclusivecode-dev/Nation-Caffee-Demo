"use client";

import { useState } from "react";
import { Bean, Cog, GraduationCap, LifeBuoy, Wrench, ArrowRight, Building2 } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
import {
  wholesaleOffers,
  wholesaleAudiences,
  wholesaleSteps,
  wholesaleIntro,
} from "@/content/wholesale";
import {
  TextField,
  TextAreaField,
  ConsentCheckbox,
  Honeypot,
  SubmitButton,
  FormSuccess,
  FormError,
} from "@/components/site/form-parts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { InquiryResponse } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";

const offerIcons = {
  beans: Bean,
  grind: Cog,
  device: Wrench,
  training: GraduationCap,
  support: LifeBuoy,
} as const;

const businessTypes = [
  { value: "cafe", label: "Café / coffee shop" },
  { value: "restaurant", label: "Restaurant" },
  { value: "office", label: "Office" },
  { value: "hotel", label: "Hotel / hospitality" },
  { value: "other", label: "Something else" },
] as const;

const volumes = [
  { value: "under-10kg", label: "Under 10 kg / month" },
  { value: "10-50kg", label: "10 – 50 kg / month" },
  { value: "50-100kg", label: "50 – 100 kg / month" },
  { value: "over-100kg", label: "Over 100 kg / month" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

const interests = [
  { value: "beans", label: "Beans" },
  { value: "grinding", label: "Grinding" },
  { value: "equipment", label: "Equipment" },
  { value: "training", label: "Training" },
  { value: "barista-support", label: "Barista support" },
] as const;

export function WholesaleSection() {
  const [form, setForm] = useState({
    name: "",
    businessName: "",
    businessType: "",
    estimatedMonthlyVolume: "",
    interests: [] as string[],
    email: "",
    phone: "",
    message: "",
    consent: false,
    website: "", // honeypot
  });
  const [pending, setPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [topError, setTopError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setFieldErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };

  const toggleInterest = (v: string) => {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(v)
        ? f.interests.filter((i) => i !== v)
        : [...f.interests, v],
    }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setTopError(null);
    setFieldErrors({});
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "wholesale",
          name: form.name,
          businessName: form.businessName,
          businessType: form.businessType || undefined,
          estimatedMonthlyVolume: form.estimatedMonthlyVolume || undefined,
          interests: form.interests,
          email: form.email,
          phone: form.phone || undefined,
          message: form.message,
          consent: form.consent,
          website: form.website,
        }),
      });
      const data = (await res.json()) as InquiryResponse;
      if (res.ok && data.ok) {
        setDone(true);
        trackEvent("wholesale_inquiry", { source: "wholesale-form" });
      } else if (data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
        setTopError("A couple of fields need attention — see the marks below.");
      } else {
        setTopError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setTopError("Network trouble — your message didn't leave the building. Try again, or call us.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      id="wholesale"
      aria-labelledby="wholesale-title"
      className="section-pad scroll-mt-20 border-y border-sand/80 bg-parchment/70"
    >
      <div className="container-x">
        <SectionHeading
          index="08"
          kicker="Wholesale"
          title={
            <span id="wholesale-title">
              Your counter,{" "}
              <em className="font-light italic text-terracotta">our roast</em>.
            </span>
          }
          lede={wholesaleIntro}
        />

        {/* Audiences */}
        <Reveal className="mt-6 flex flex-wrap gap-2">
          {wholesaleAudiences.map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-1.5 rounded-full border border-sand-deep/50 bg-card px-3.5 py-1.5 text-xs font-medium text-espresso/80"
            >
              <Building2 className="h-3.5 w-3.5 text-caramel" aria-hidden />
              {a}
            </span>
          ))}
        </Reveal>

        {/* Offers */}
        <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {wholesaleOffers.map((o) => {
            const Icon = offerIcons[o.icon];
            return (
              <StaggerItem
                key={o.id}
                className="rounded-lg border border-sand bg-card p-5 transition-shadow duration-500 hover:shadow-[0_10px_30px_rgba(33,23,17,0.08)]"
              >
                <Icon className="h-5 w-5 text-terracotta" aria-hidden />
                <h3 className="mt-3 text-[0.9375rem] font-semibold text-espresso">{o.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{o.body}</p>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Process + form */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Steps */}
          <div>
            <p className="kicker text-terracotta">How it works</p>
            <ol className="mt-6 space-y-8">
              {wholesaleSteps.map((s) => (
                <Reveal key={s.step}>
                  <li className="relative flex gap-5">
                    <span className="font-display text-3xl text-caramel/70">{s.step}</span>
                    <div>
                      <h3 className="font-display text-xl text-espresso">{s.title}</h3>
                      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                        {s.body}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.1} className="mt-10 rounded-lg bg-espresso p-6 text-cream">
              <p className="font-display text-lg italic">“We answer during opening hours.”</p>
              <p className="mt-2 text-sm text-cream/70">
                Urgent? Call the bar directly — a human picks up, not a menu.
              </p>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal>
            <div className="rounded-lg border border-sand bg-card p-6 shadow-[0_2px_24px_rgba(33,23,17,0.06)] sm:p-8">
              {done ? (
                <FormSuccess
                  title="Inquiry received."
                  body="Thank you — it's in our book. Expect a reply during opening hours, usually within the day. Want to speed things up? Call the bar directly."
                  onReset={() => {
                    setDone(false);
                    setForm({
                      name: "",
                      businessName: "",
                      businessType: "",
                      estimatedMonthlyVolume: "",
                      interests: [],
                      email: "",
                      phone: "",
                      message: "",
                      consent: false,
                      website: "",
                    });
                  }}
                />
              ) : (
                <form onSubmit={submit} noValidate>
                  <p className="kicker text-terracotta">Wholesale inquiry</p>
                  <h3 className="display-3 mt-2 text-espresso">Tell us about your business.</h3>

                  <div className="relative mt-6 space-y-5">
                    <Honeypot value={form.website} onChange={(v) => set("website", v)} />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField
                        id="w-name"
                        label="Your name"
                        required
                        value={form.name}
                        onChange={(v) => set("name", v)}
                        error={fieldErrors.name}
                        autoComplete="name"
                        placeholder="Marat"
                      />
                      <TextField
                        id="w-business"
                        label="Business name"
                        required
                        value={form.businessName}
                        onChange={(v) => set("businessName", v)}
                        error={fieldErrors.businessName}
                        placeholder="Café on the corner"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-sm font-medium text-espresso" htmlFor="w-type">
                          Business type<span className="ml-1 text-terracotta" aria-hidden>*</span>
                        </label>
                        <Select
                          value={form.businessType}
                          onValueChange={(v) => set("businessType", v)}
                        >
                          <SelectTrigger
                            id="w-type"
                            className="h-11 rounded-md border-sand-deep/50 bg-cream/60 data-[placeholder]:text-muted-foreground"
                          >
                            <SelectValue placeholder="Choose one" />
                          </SelectTrigger>
                          <SelectContent className="border-sand bg-cream">
                            {businessTypes.map((t) => (
                              <SelectItem key={t.value} value={t.value}>
                                {t.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {fieldErrors.businessType && (
                          <p className="text-xs font-medium text-destructive" role="alert">
                            {fieldErrors.businessType[0]}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-sm font-medium text-espresso" htmlFor="w-volume">
                          Expected volume
                        </label>
                        <Select
                          value={form.estimatedMonthlyVolume}
                          onValueChange={(v) => set("estimatedMonthlyVolume", v)}
                        >
                          <SelectTrigger
                            id="w-volume"
                            className="h-11 rounded-md border-sand-deep/50 bg-cream/60 data-[placeholder]:text-muted-foreground"
                          >
                            <SelectValue placeholder="Roughly how much coffee?" />
                          </SelectTrigger>
                          <SelectContent className="border-sand bg-cream">
                            {volumes.map((t) => (
                              <SelectItem key={t.value} value={t.value}>
                                {t.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <fieldset>
                      <legend className="text-sm font-medium text-espresso">
                        What are you interested in?
                      </legend>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {interests.map((i) => {
                          const active = form.interests.includes(i.value);
                          return (
                            <button
                              key={i.value}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleInterest(i.value)}
                              className={
                                active
                                  ? "rounded-full border border-espresso bg-espresso px-3.5 py-1.5 text-xs font-medium text-cream"
                                  : "rounded-full border border-sand-deep/50 bg-cream/50 px-3.5 py-1.5 text-xs font-medium text-espresso/70 hover:border-espresso/40"
                              }
                            >
                              {i.label}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField
                        id="w-email"
                        label="Email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(v) => set("email", v)}
                        error={fieldErrors.email}
                        autoComplete="email"
                        placeholder="you@business.uz"
                      />
                      <TextField
                        id="w-phone"
                        label="Phone"
                        type="tel"
                        value={form.phone}
                        onChange={(v) => set("phone", v)}
                        error={fieldErrors.phone}
                        autoComplete="tel"
                        placeholder="+998 …"
                      />
                    </div>

                    <TextAreaField
                      id="w-message"
                      label="About your setup"
                      required
                      value={form.message}
                      onChange={(v) => set("message", v)}
                      error={fieldErrors.message}
                      rows={4}
                      placeholder="Your machine(s), how many cups a day, what you pour now — anything helps."
                    />

                    <ConsentCheckbox
                      checked={form.consent}
                      onChange={(v) => set("consent", v)}
                      error={fieldErrors.consent}
                    />

                    {topError && <FormError message={topError} />}

                    <div className="flex flex-wrap items-center gap-4">
                      <SubmitButton pending={pending}>
                        Send inquiry
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </SubmitButton>
                      <p className="text-xs text-muted-foreground">
                        Straight to the roastery&apos;s inbox — no call centers involved.
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
