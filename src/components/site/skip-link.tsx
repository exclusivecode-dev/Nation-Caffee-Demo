"use client";

import { useLang } from "@/lib/lang-context";

/**
 * Keyboard-first accessibility: a visually hidden skip link that becomes
 * the first thing a Tab press reaches, jumping past the navbar.
 */
export function SkipLink() {
  const { t } = useLang();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream focus:shadow-lg"
    >
      {t.a11y.skipToContent}
    </a>
  );
}
