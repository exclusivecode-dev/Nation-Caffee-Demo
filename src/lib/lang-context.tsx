"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { dictionaries, type Lang, type UiStrings } from "@/content/i18n";

/**
 * Language provider — EN by default (matches SSR, zero hydration
 * mismatch), switching to the visitor's stored choice via
 * useSyncExternalStore. The provider also keeps <html lang> and the
 * document title in sync so the browser, screen readers and extensions
 * follow along.
 */

const STORAGE_KEY = "cn-lang";

/**
 * Minimal external store over localStorage (with in-memory fallback for
 * private modes). Subscribers are notified on explicit setLang calls —
 * localStorage itself has no cross-instance events we need.
 */
const langStore = {
  listeners: new Set<() => void>(),
  get(): Lang {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw === "ru" || raw === "uz" ? raw : "en";
    } catch {
      return "en";
    }
  },
  set(lang: Lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Non-persistent environments still switch for the session.
    }
    for (const fn of this.listeners) fn();
  },
  subscribe(fn: () => void) {
    langStore.listeners.add(fn);
    return () => {
      langStore.listeners.delete(fn);
    };
  },
};

const SERVER_LANG: Lang = "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Dictionary for the active language. */
  t: UiStrings;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    langStore.subscribe,
    () => langStore.get(),
    () => SERVER_LANG
  );

  const setLang = useCallback((next: Lang) => langStore.set(next), []);

  // Keep <html lang> and the tab title in sync with the active language.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dictionaries[lang].docTitle;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within <LanguageProvider>");
  return ctx;
}
