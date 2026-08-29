"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Lang } from "@/content/i18n";

/**
 * Shortlist ("Your tray") — a tiny, honest personal list.
 * ─────────────────────────────────────────────────────────────
 * Visitors bookmark drinks from the board, quiz matches and shop
 * products; the tray dialog then offers ONE prefilled contact message
 * asking about all of them. Nothing is pretended to be an order or a
 * cart — no prices are totaled, nothing is "checked out". It is a
 * note-taking helper that ends in a real inquiry form.
 *
 * Only {kind, id} is persisted; names are resolved against the content
 * layer in the ACTIVE language at render time, so a tray saved in EN
 * renders correctly after switching to RU.
 */

export type ShortlistKind = "menu" | "product" | "drink";

export interface ShortlistItem {
  kind: ShortlistKind;
  id: string;
}

const STORAGE_KEY = "cn-tray";
const MAX_ITEMS = 12;

function parse(raw: string | null): ShortlistItem[] {
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    const kinds: ShortlistKind[] = ["menu", "product", "drink"];
    return arr
      .filter(
        (x): x is ShortlistItem =>
          x &&
          typeof x === "object" &&
          kinds.includes(x.kind) &&
          typeof x.id === "string" &&
          x.id.length > 0 &&
          x.id.length < 64
      )
      .slice(0, MAX_ITEMS);
  } catch {
    return [];
  }
}

/**
 * Minimal external store over localStorage (in-memory fallback).
 * getSnapshot MUST be referentially stable between changes — raw is
 * cached alongside its parsed array so React's useSyncExternalStore
 * doesn't loop on fresh objects.
 */
const EMPTY: ShortlistItem[] = [];
let cachedRaw: string | null | undefined = undefined;
let cachedItems: ShortlistItem[] = EMPTY;

function readItems(): ShortlistItem[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cachedRaw && cachedItems !== EMPTY) return cachedItems;
  const parsed = parse(raw);
  // Keep the empty-tray snapshot a stable singleton (parse returns a
  // fresh [] each call, which would restart the loop).
  cachedItems = parsed.length > 0 ? parsed : EMPTY;
  cachedRaw = raw;
  return cachedItems;
}

const trayStore = {
  listeners: new Set<() => void>(),
  get: readItems,
  set(items: ShortlistItem[]) {
    const raw = JSON.stringify(items);
    try {
      window.localStorage.setItem(STORAGE_KEY, raw);
    } catch {
      // Non-persistent environments keep the tray for the session only.
    }
    cachedRaw = raw;
    cachedItems = items;
    for (const fn of this.listeners) fn();
  },
  subscribe(fn: () => void) {
    trayStore.listeners.add(fn);
    return () => {
      trayStore.listeners.delete(fn);
    };
  },
};

interface ShortlistContextValue {
  items: ShortlistItem[];
  count: number;
  has: (kind: ShortlistKind, id: string) => boolean;
  toggle: (kind: ShortlistKind, id: string) => void;
  remove: (kind: ShortlistKind, id: string) => void;
  clear: () => void;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    trayStore.subscribe,
    () => trayStore.get(),
    () => EMPTY // SSR: render the tray closed/empty, hydrate safely
  );

  const toggle = useCallback((kind: ShortlistKind, id: string) => {
    const current = trayStore.get();
    const exists = current.some((i) => i.kind === kind && i.id === id);
    const next = exists
      ? current.filter((i) => !(i.kind === kind && i.id === id))
      : [...current, { kind, id }].slice(0, MAX_ITEMS);
    trayStore.set(next);
  }, []);

  const remove = useCallback((kind: ShortlistKind, id: string) => {
    trayStore.set(trayStore.get().filter((i) => !(i.kind === kind && i.id === id)));
  }, []);

  const clear = useCallback(() => trayStore.set([]), []);

  const value = useMemo<ShortlistContextValue>(() => {
    const has = (kind: ShortlistKind, id: string) =>
      items.some((i) => i.kind === kind && i.id === id);
    return { items, count: items.length, has, toggle, remove, clear };
  }, [items, toggle, remove, clear]);

  return (
    <ShortlistContext.Provider value={value}>
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist(): ShortlistContextValue {
  const ctx = useContext(ShortlistContext);
  if (!ctx) throw new Error("useShortlist must be used within <ShortlistProvider>");
  return ctx;
}

/**
 * Resolve tray ids into localized display items. Unknown ids (content
 * changed between visits) are dropped so the tray never shows ghosts.
 */
export function resolveTrayItems(
  items: ShortlistItem[],
  lang: Lang,
  lookup: {
    menu: Map<string, string>;
    product: Map<string, string>;
    drink: Map<string, string>;
  }
): { kind: ShortlistKind; id: string; name: string }[] {
  const out: { kind: ShortlistKind; id: string; name: string }[] = [];
  for (const item of items) {
    const name = lookup[item.kind].get(item.id);
    if (name) out.push({ ...item, name });
  }
  return out;
}
