"use client";

import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqEntries } from "@/content/faq";
import { ruFaq } from "@/content/i18n-ru-content";
import { localize } from "@/content/i18n";
import { useLang } from "@/lib/lang-context";

/**
 * FAQ — accordion over honest, sourced answers, bilingual.
 * The JSON-LD (FAQPage) is rendered server-side in page metadata layer;
 * this component only renders UI, reading the same content file.
 */
export function FaqSection() {
  const { t, lang } = useLang();
  const entries = localize(lang, faqEntries, ruFaq);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-pad scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="09"
              kicker={t.faq.kicker}
              title={
                <span id="faq-title">
                  {t.faq.titlePre}
                  <em className="font-light italic text-terracotta">{t.faq.titleEm}</em>
                  {t.faq.titlePost}
                </span>
              }
              lede={t.faq.lede}
            />
          </div>

          <Reveal>
            <Accordion
              type="single"
              collapsible
              className="rounded-lg border border-sand bg-card px-5 sm:px-7"
            >
              {entries.map((f, i) => (
                <AccordionItem
                  key={f.id}
                  value={f.id}
                  className={i === entries.length - 1 ? "border-b-0" : "border-sand/80"}
                >
                  <AccordionTrigger className="py-5 text-left font-display text-lg text-espresso hover:text-terracotta hover:no-underline [&>svg]:text-caramel">
                    {f.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground">
                    {f.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
