import { create } from "zustand";

/**
 * Tiny event bus for pre-filling the contact form from anywhere in the
 * site (shop products, wholesale teasers, learn formats). Keeps sections
 * decoupled — no prop drilling across the page.
 */

interface ContactPrefillState {
  topic?: string;
  message?: string;
  /** Increments on every prefill so the form re-syncs even for repeats. */
  nonce: number;
  setPrefill: (p: { topic?: string; message?: string }) => void;
  consume: () => void;
}

export const useContactPrefill = create<ContactPrefillState>((set) => ({
  topic: undefined,
  message: undefined,
  nonce: 0,
  setPrefill: (p) => set((s) => ({ ...p, nonce: s.nonce + 1 })),
  consume: () => set({ topic: undefined, message: undefined }),
}));

/** Convenience helper for non-React callers. */
export function prefillContact(p: { topic?: string; message?: string }) {
  useContactPrefill.getState().setPrefill(p);
  requestAnimationFrame(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  });
}
