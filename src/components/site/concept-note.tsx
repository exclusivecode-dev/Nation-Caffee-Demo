"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { siteSettings } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

/**
 * Honest disclosure, one click away instead of shouting in the layout:
 * what this site is, what the imagery is, and what must be confirmed
 * before production.
 */
export function ConceptNote({ trigger }: { trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (v) trackEvent("concept_note_open"); }}>
      <DialogTrigger asChild>
        {trigger ?? (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs text-cream/60 transition-colors hover:text-caramel"
          >
            <Info className="h-3.5 w-3.5" aria-hidden />
            About this concept
          </button>
        )}
      </DialogTrigger>
      <DialogContent className="border-sand bg-cream sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-espresso">
            About this concept
          </DialogTitle>
          <DialogDescription className="pt-2 text-sm leading-relaxed text-muted-foreground">
            {siteSettings.conceptNotice} It was built as a proposal: “here is what a more
            immersive digital experience for Coffee Nation could feel like.”
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <div className="rounded-md border border-sand bg-parchment/60 p-4">
            <p className="kicker mb-2 text-terracotta">Imagery</p>
            <p>
              All photography on this site is AI-generated concept imagery — none of it is a
              photograph of Coffee Nation, its space or its people. Each image is mapped in one
              file and can be swapped for the business&apos;s own photography without touching
              any component.
            </p>
          </div>
          <div className="rounded-md border border-sand bg-parchment/60 p-4">
            <p className="kicker mb-2 text-terracotta">Facts &amp; prices</p>
            <p>
              Address, phone, hours, social profiles and menu items were collected from public
              listings and the business&apos;s own profiles (2024–2025). Prices are indicative
              and marked as such. No testimonials, awards or statistics were invented.
            </p>
          </div>
          <div className="rounded-md border border-sand bg-parchment/60 p-4">
            <p className="kicker mb-2 text-terracotta">Customization</p>
            <p>
              Menu, products, story, contact details, colors and imagery live in a single
              structured content layer — the whole site can be re-skinned or updated without
              redesigning it.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
