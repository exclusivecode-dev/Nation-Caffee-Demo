"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Instagram, Phone, Facebook } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/motion";
import {
  TextField,
  TextAreaField,
  ConsentCheckbox,
  Honeypot,
  SubmitButton,
  FormSuccess,
  FormError,
} from "@/components/site/form-parts";
import { contact, socials } from "@/content/site";
import { useContactPrefill } from "@/lib/contact-bus";
import { trFieldErrors } from "@/content/i18n";
import { useLang } from "@/lib/lang-context";
import type { InquiryResponse } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const topicValues = ["general", "wholesale", "events", "collaboration", "shop"] as const;

/**
 * Contact — general inquiries, bilingual. Pre-fills itself from anywhere
 * on the page via the contact bus (shop products, learn formats, menu
 * dialogs, …) and really sends: POST /api/inquiries → validated →
 * stored → confirmed honestly.
 */
export function ContactSection() {
  const prefill = useContactPrefill();
  const { t, lang } = useLang();

  const [form, setForm] = useState({
    topic: "general",
    name: "",
    email: "",
    phone: "",
    message: "",
    consent: false,
    website: "",
  });
  const [pending, setPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [topError, setTopError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  // Sync prefill coming from other sections
  useEffect(() => {
    if (prefill.nonce === 0) return;
    setForm((f) => ({
      ...f,
      topic: prefill.topic ?? f.topic,
      message: prefill.message ?? f.message,
    }));
    setDone(false);
  }, [prefill.nonce]);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setFieldErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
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
          type: "contact",
          name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          topic: form.topic,
          message: form.message,
          consent: form.consent,
          website: form.website,
        }),
      });
      const data = (await res.json()) as InquiryResponse;
      if (res.ok && data.ok) {
        setDone(true);
        trackEvent("contact_submit", { topic: form.topic });
      } else if (data.fieldErrors) {
        setFieldErrors(trFieldErrors(data.fieldErrors, lang) ?? {});
        setTopError(t.forms.topError);
      } else {
        setTopError(data.error || t.forms.genericError);
      }
    } catch {
      setTopError(t.forms.networkError);
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-pad scroll-mt-20 border-t border-sand/80 bg-parchment/70"
    >
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* Side info */}
          <div>
            <SectionHeading
              index="11"
              kicker={t.contact.kicker}
              title={
                <span id="contact-title">
                  {t.contact.titlePre}
                  <em className="font-light italic text-terracotta">{t.contact.titleEm}</em>
                </span>
              }
              lede={t.contact.lede}
            />

            <div className="mt-8 space-y-4">
              <a
                href={contact.phoneHref}
                className="group flex items-center gap-4 rounded-lg border border-sand bg-card p-4 transition-shadow hover:shadow-[0_8px_24px_rgba(33,23,17,0.07)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                  <Phone className="h-4.5 w-4.5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-espresso">{contact.phoneDisplay}</span>
                  <span className="block text-xs text-muted-foreground">{t.visit.faster}</span>
                </span>
              </a>
              {socials.map((s) => {
                const Icon = s.id === "instagram" ? Instagram : Facebook;
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-lg border border-sand bg-card p-4 transition-shadow hover:shadow-[0_8px_24px_rgba(33,23,17,0.07)]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-caramel/15 text-clay">
                      <Icon className="h-4.5 w-4.5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-espresso">{s.handle}</span>
                      <span className="block text-xs text-muted-foreground">{t.visit.dmsOpen}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <Reveal>
            <div className="rounded-lg border border-sand bg-card p-6 shadow-[0_2px_24px_rgba(33,23,17,0.06)] sm:p-8">
              {done ? (
                <FormSuccess
                  title={t.contact.successTitle}
                  body={t.contact.successBody}
                  onReset={() => {
                    setDone(false);
                    setForm({ topic: "general", name: "", email: "", phone: "", message: "", consent: false, website: "" });
                  }}
                />
              ) : (
                <form onSubmit={submit} noValidate className="relative">
                  <Honeypot id="c-website" value={form.website} onChange={(v) => set("website", v)} />

                  <fieldset>
                    <legend className="text-sm font-medium text-espresso">{t.contact.whatsThis}</legend>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {topicValues.map((v) => {
                        const active = form.topic === v;
                        return (
                          <button
                            key={v}
                            type="button"
                            aria-pressed={active}
                            onClick={() => set("topic", v)}
                            className={cn(
                              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                              active
                                ? "border-espresso bg-espresso text-cream"
                                : "border-sand-deep/50 bg-cream/50 text-espresso/70 hover:border-espresso/40"
                            )}
                          >
                            {t.contact.topics[v]}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField
                        id="c-name"
                        label={t.forms.nameLabel}
                        required
                        value={form.name}
                        onChange={(v) => set("name", v)}
                        error={fieldErrors.name}
                        autoComplete="name"
                        placeholder={t.forms.namePh}
                      />
                      <TextField
                        id="c-email"
                        label={t.forms.emailLabel}
                        type="email"
                        required
                        value={form.email}
                        onChange={(v) => set("email", v)}
                        error={fieldErrors.email}
                        autoComplete="email"
                        placeholder="you@example.com"
                      />
                    </div>

                    <TextField
                      id="c-phone"
                      label={t.forms.phoneLabel}
                      type="tel"
                      value={form.phone}
                      onChange={(v) => set("phone", v)}
                      error={fieldErrors.phone}
                      autoComplete="tel"
                      placeholder={t.forms.phonePh}
                    />

                    <TextAreaField
                      id="c-message"
                      label={t.forms.messageLabel}
                      required
                      value={form.message}
                      onChange={(v) => set("message", v)}
                      error={fieldErrors.message}
                      rows={5}
                      placeholder={t.forms.messagePh}
                    />

                    <ConsentCheckbox
                      id="c-consent"
                      checked={form.consent}
                      onChange={(v) => set("consent", v)}
                      error={fieldErrors.consent}
                    />

                    {topError && <FormError message={topError} />}

                    <div className="flex flex-wrap items-center gap-4">
                      <SubmitButton pending={pending}>
                        {t.contact.sendCta}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </SubmitButton>
                      <p className="text-xs text-muted-foreground">{t.forms.responseNote}</p>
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
