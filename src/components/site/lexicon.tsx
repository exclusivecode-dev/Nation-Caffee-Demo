"use client";

import { useState } from "react";
import { Reveal } from "@/components/site/motion";
import { lexiconEntries } from "@/content/lexicon";
import { ruLexiconEntries } from "@/content/i18n-ru-content";
import { localize } from "@/content/i18n";
import { useLang } from "@/lib/lang-context";
import { cn } from "@/lib/utils";

/**
 * Coffee lexicon — flip-cards with short, GENERIC definitions of the
 * words a guest will hear at any specialty bar. Generic coffee
 * education (not Coffee Nation claims), so the content stays honest.
 * Cards flip on click/Enter; reduced-motion users get an instant swap.
 */
export function Lexicon() {
  const { t, lang } = useLang();
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const entries = localize(lang, lexiconEntries, ruLexiconEntries);

  const toggle = (id: string) =>
    setFlipped((f) => ({ ...f, [id]: !f[id] }));

  return (
    <Reveal className="mt-16 border-t border-cream/10 pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker text-caramel">{t.learn.lexiconKicker}</p>
          <h3 className="mt-3 font-display text-2xl text-cream sm:text-3xl">
            {t.learn.lexiconTitle}
          </h3>
        </div>
        <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-cream/45">
          {t.learn.lexiconHint}
        </p>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {entries.map((entry, i) => {
          const isFlipped = !!flipped[entry.id];
          return (
            <li key={entry.id}>
              <button
                type="button"
                onClick={() => toggle(entry.id)}
                aria-pressed={isFlipped}
                aria-label={`${entry.term} — ${entry.definition}`}
                className={cn(
                  "group relative block h-44 w-full rounded-lg border text-left transition-colors duration-300 sm:h-48",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel",
                  isFlipped
                    ? "border-caramel/45 bg-caramel/12"
                    : "border-cream/12 bg-espresso-soft/60 hover:border-caramel/35"
                )}
                style={{ perspective: "800px" }}
              >
                {/* front */}
                <span
                  className={cn(
                    "absolute inset-0 flex flex-col justify-between p-4 transition-opacity duration-300",
                    isFlipped ? "opacity-0" : "opacity-100"
                  )}
                  aria-hidden={isFlipped || undefined}
                >
                  <span className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-cream/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-lg leading-snug text-cream sm:text-xl">
                      {entry.term}
                    </span>
                    <span className="mt-2 block text-[0.625rem] font-medium uppercase tracking-[0.18em] text-caramel/80">
                      {t.learn.lexiconHint}
                    </span>
                  </span>
                </span>

                {/* back — the definition */}
                <span
                  className={cn(
                    "absolute inset-0 flex items-center p-4 transition-opacity duration-300",
                    isFlipped ? "opacity-100" : "pointer-events-none opacity-0"
                  )}
                  aria-hidden={!isFlipped || undefined}
                >
                  <span className="text-[0.8125rem] leading-relaxed text-cream/85">
                    {entry.definition}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}
