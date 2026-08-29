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
import { useLang } from "@/lib/lang-context";
import { trackEvent } from "@/lib/analytics";

/**
 * Honest disclosure, one click away instead of shouting in the layout —
 * bilingual: what this site is, what the imagery is, and what must be
 * confirmed before production.
 */
export function ConceptNote({ trigger }: { trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (v) trackEvent("concept_note_open"); }}>
      <DialogTrigger asChild>
        {trigger ?? (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs text-cream/60 transition-colors hover:text-caramel"
          >
            <Info className="h-3.5 w-3.5" aria-hidden />
            {t.concept.trigger}
          </button>
        )}
      </DialogTrigger>
      <DialogContent className="border-sand bg-cream sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-espresso">
            {t.concept.title}
          </DialogTitle>
          <DialogDescription className="pt-2 text-sm leading-relaxed text-muted-foreground">
            {t.concept.intro}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <div className="rounded-md border border-sand bg-parchment/60 p-4">
            <p className="kicker mb-2 text-terracotta">{t.concept.imagery.kicker}</p>
            <p>{t.concept.imagery.body}</p>
          </div>
          <div className="rounded-md border border-sand bg-parchment/60 p-4">
            <p className="kicker mb-2 text-terracotta">{t.concept.facts.kicker}</p>
            <p>{t.concept.facts.body}</p>
          </div>
          <div className="rounded-md border border-sand bg-parchment/60 p-4">
            <p className="kicker mb-2 text-terracotta">{t.concept.custom.kicker}</p>
            <p>{t.concept.custom.body}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
