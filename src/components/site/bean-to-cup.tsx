"use client";

import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/motion";
import { useLang } from "@/lib/lang-context";

/**
 * From Bean to Cup — five stages, one craft. Bilingual via the dictionary.
 * A purely typographic timeline: numbered mono step labels, hairline
 * connectors between rows, generous whitespace. No imagery on purpose —
 * the craft is described in words, not faked with stock roasting photos.
 */

const STAGE_STEPS = ["01", "02", "03", "04", "05"] as const;

export function BeanToCup() {
  const { t } = useLang();

  return (
    <section
      id="bean-to-cup"
      aria-labelledby="btc-title"
      className="section-pad grain relative scroll-mt-20 overflow-hidden bg-espresso text-cream"
    >
      <div className="container-x relative z-10">
        <SectionHeading
          index="03"
          kicker={t.btc.kicker}
          tone="dark"
          title={
            <span id="btc-title">
              {t.btc.titlePre}
              <em className="font-light italic text-caramel">{t.btc.titleEm}</em>
            </span>
          }
          lede={t.btc.lede}
        />

        {/* Typographic timeline — hairline rules carry the rhythm */}
        <ol className="mt-16 divide-y divide-cream/12 border-y border-cream/12 sm:mt-20">
          {STAGE_STEPS.map((step, i) => {
            const copy = t.btc.stages[step];
            return (
              <li key={step}>
                <Reveal
                  delay={i * 0.04}
                  className="grid gap-3 py-10 sm:grid-cols-12 sm:gap-8 sm:py-14"
                >
                  {/* Numbered mono step label */}
                  <div className="sm:col-span-3">
                    <p className="font-mono text-base tracking-[0.3em] text-caramel">
                      {step}
                    </p>
                    <p className="kicker mt-3 text-cream/45">{copy.title}</p>
                  </div>

                  <h3 className="display-3 max-w-md text-cream sm:col-span-5">
                    {copy.heading}
                  </h3>

                  <p className="max-w-md text-sm leading-relaxed text-cream/65 sm:col-span-4 sm:text-[0.9375rem]">
                    {copy.body}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
