"use client";

import { useState } from "react";
import { Bean, Cog, GraduationCap, LifeBuoy, Wrench, ArrowRight, Building2 } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/motion";
import { wholesaleOffers, wholesaleSteps } from "@/content/wholesale";
import { ruWholesaleOffers, ruWholesaleSteps } from "@/content/i18n-ru-content";
import { localize, trFieldErrors, trError } from "@/content/i18n";
import { useLang } from "@/lib/lang-context";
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

const businessTypeValues = ["cafe", "restaurant", "office", "hotel", "other"] as const;
const volumeValues = ["under-10kg", "10-50kg", "50-100kg", "over-100kg", "not-sure"] as const;
const interestValues = ["beans", "grinding", "equipment", "training", "barista-support"] as const;

export function WholesaleSection() {
  const { t, lang } = useLang();
  const offers = localize(lang, wholesaleOffers, ruWholesaleOffers);
  const steps =
    lang === "ru" ? ruWholesaleSteps : wholesaleSteps.map((s) => ({ ...s }));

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
    setFieldErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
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
        setFieldErrors(trFieldErrors(data.fieldErrors, lang) ?? {});
        setTopError(t.forms.topError);
      } else {
        setTopError(data.error ? trError(data.error, lang) : t.forms.genericError);
      }
    } catch {
      setTopError(t.forms.networkError);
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
          kicker={t.wholesale.kicker}
          title={
            <span id="wholesale-title">
              {t.wholesale.titlePre}
              <em className="font-light italic text-terracotta">{t.wholesale.titleEm}</em>
              {t.wholesale.titlePost}
            </span>
          }
          lede={t.wholesale.intro}
        />

        {/* Audiences */}
        <Reveal className="mt-6 flex flex-wrap gap-2">
          {t.wholesale.audiences.map((a) => (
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
          {offers.map((o) => {
            const Icon = offerIcons[o.icon as keyof typeof offerIcons];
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
            <p className="kicker text-terracotta">{t.wholesale.howItWorks}</p>
            <ol className="mt-6 space-y-8">
              {steps.map((s, i) => (
                <Reveal key={s.title}>
                  <li className="relative flex gap-5">
                    <span className="font-display text-3xl text-caramel/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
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
              <p className="font-display text-lg italic">{t.wholesale.quote}</p>
              <p className="mt-2 text-sm text-cream/70">{t.wholesale.quoteSub}</p>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal>
            <div className="rounded-lg border border-sand bg-card p-6 shadow-[0_2px_24px_rgba(33,23,17,0.06)] sm:p-8">
              {done ? (
                <FormSuccess
                  title={t.wholesale.successTitle}
                  body={t.wholesale.successBody}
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
                  <p className="kicker text-terracotta">{t.wholesale.formKicker}</p>
                  <h3 className="display-3 mt-2 text-espresso">{t.wholesale.formTitle}</h3>

                  <div className="relative mt-6 space-y-5">
                    <Honeypot id="w-website" value={form.website} onChange={(v) => set("website", v)} />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField
                        id="w-name"
                        label={t.forms.nameLabel}
                        required
                        value={form.name}
                        onChange={(v) => set("name", v)}
                        error={fieldErrors.name}
                        autoComplete="name"
                        placeholder={t.forms.namePhShort}
                      />
                      <TextField
                        id="w-business"
                        label={t.forms.businessNameLabel}
                        required
                        value={form.businessName}
                        onChange={(v) => set("businessName", v)}
                        error={fieldErrors.businessName}
                        placeholder={t.forms.businessNamePh}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-sm font-medium text-espresso" htmlFor="w-type">
                          {t.wholesale.businessLabel}<span className="ml-1 text-terracotta" aria-hidden>*</span>
                        </label>
                        <Select
                          value={form.businessType}
                          onValueChange={(v) => set("businessType", v)}
                        >
                          <SelectTrigger
                            id="w-type"
                            className="h-11 rounded-md border-sand-deep/50 bg-cream/60 data-[placeholder]:text-muted-foreground"
                          >
                            <SelectValue placeholder={t.wholesale.typePlaceholder} />
                          </SelectTrigger>
                          <SelectContent className="border-sand bg-cream">
                            {businessTypeValues.map((v) => (
                              <SelectItem key={v} value={v}>
                                {t.wholesale.businessTypes[v]}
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
                          {t.wholesale.volumeLabel}
                        </label>
                        <Select
                          value={form.estimatedMonthlyVolume}
                          onValueChange={(v) => set("estimatedMonthlyVolume", v)}
                        >
                          <SelectTrigger
                            id="w-volume"
                            className="h-11 rounded-md border-sand-deep/50 bg-cream/60 data-[placeholder]:text-muted-foreground"
                          >
                            <SelectValue placeholder={t.wholesale.volumePlaceholder} />
                          </SelectTrigger>
                          <SelectContent className="border-sand bg-cream">
                            {volumeValues.map((v) => (
                              <SelectItem key={v} value={v}>
                                {t.wholesale.volumes[v]}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <fieldset>
                      <legend className="text-sm font-medium text-espresso">
                        {t.wholesale.interestsQuestion}
                      </legend>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {interestValues.map((v) => {
                          const active = form.interests.includes(v);
                          return (
                            <button
                              key={v}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleInterest(v)}
                              className={
                                active
                                  ? "rounded-full border border-espresso bg-espresso px-3.5 py-1.5 text-xs font-medium text-cream"
                                  : "rounded-full border border-sand-deep/50 bg-cream/50 px-3.5 py-1.5 text-xs font-medium text-espresso/70 hover:border-espresso/40"
                              }
                            >
                              {t.wholesale.interests[v]}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField
                        id="w-email"
                        label={t.forms.emailLabel}
                        type="email"
                        required
                        value={form.email}
                        onChange={(v) => set("email", v)}
                        error={fieldErrors.email}
                        autoComplete="email"
                        placeholder={t.forms.businessEmailPh}
                      />
                      <TextField
                        id="w-phone"
                        label={t.forms.phoneLabel}
                        type="tel"
                        value={form.phone}
                        onChange={(v) => set("phone", v)}
                        error={fieldErrors.phone}
                        autoComplete="tel"
                        placeholder={t.forms.phonePhShort}
                      />
                    </div>

                    <TextAreaField
                      id="w-message"
                      label={t.wholesale.aboutSetupLabel}
                      required
                      value={form.message}
                      onChange={(v) => set("message", v)}
                      error={fieldErrors.message}
                      rows={4}
                      placeholder={t.wholesale.aboutSetupPh}
                    />

                    <ConsentCheckbox
                      id="w-consent"
                      checked={form.consent}
                      onChange={(v) => set("consent", v)}
                      error={fieldErrors.consent}
                    />

                    {topError && <FormError message={topError} />}

                    <div className="flex flex-wrap items-center gap-4">
                      <SubmitButton pending={pending}>
                        {t.wholesale.sendCta}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </SubmitButton>
                      <p className="text-xs text-muted-foreground">{t.wholesale.directNote}</p>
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
