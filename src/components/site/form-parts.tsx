"use client";

import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

/** Shared, accessible form primitives used by both inquiry forms. */

export function Field({
  id,
  label,
  error,
  hint,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string[];
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-medium text-espresso">
        {label}
        {required ? (
          <span className="ml-1 text-terracotta" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
            optional
          </span>
        )}
      </Label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground/80">{hint}</p>}
      {error && (
        <p className="text-xs font-medium text-destructive" role="alert">
          {error[0]}
        </p>
      )}
    </div>
  );
}

export function TextField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string[];
  hint?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <Field id={id} label={label} error={error} hint={hint} required={required}>
      <Input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error?.length)}
        className={cn(
          "h-11 rounded-md border-sand-deep/50 bg-cream/60 focus-visible:ring-caramel",
          error?.length && "border-destructive"
        )}
      />
    </Field>
  );
}

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  required,
  rows = 4,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string[];
  hint?: string;
  required?: boolean;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <Field id={id} label={label} error={error} hint={hint} required={required}>
      <Textarea
        id={id}
        name={id}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error?.length)}
        className={cn(
          "resize-none rounded-md border-sand-deep/50 bg-cream/60 focus-visible:ring-caramel",
          error?.length && "border-destructive"
        )}
      />
    </Field>
  );
}

export function ConsentCheckbox({
  checked,
  onChange,
  error,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string[];
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-start gap-3">
        <Checkbox
          id="consent"
          checked={checked}
          onCheckedChange={(v) => onChange(v === true)}
          aria-invalid={Boolean(error?.length)}
          className="mt-0.5 border-sand-deep data-[state=checked]:border-espresso data-[state=checked]:bg-espresso"
        />
        <Label
          htmlFor="consent"
          className="text-xs leading-relaxed text-muted-foreground"
        >
          I agree that this inquiry and my contact details may be stored so the team can
          answer me. Nothing is shared with third parties.
        </Label>
      </div>
      {error && (
        <p className="text-xs font-medium text-destructive" role="alert">
          {error[0]}
        </p>
      )}
    </div>
  );
}

/**
 * Spam trap: invisible to humans, irresistible to bots.
 * The API silently discards submissions where this is non-empty.
 */
export function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label htmlFor="website">Website</label>
      <input
        id="website"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function SubmitButton({
  pending,
  children,
  className,
}: {
  pending: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-espresso px-7 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-roast disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {pending ? "Sending…" : children}
    </button>
  );
}

export function FormSuccess({
  title,
  body,
  onReset,
}: {
  title: string;
  body: string;
  onReset: () => void;
}) {
  return (
    <div
      className="rounded-lg border border-sage/40 bg-sage-soft/50 p-6 sm:p-8"
      role="status"
      aria-live="polite"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-cream">
        <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden>
          <path
            d="M4 10.5l4 4 8-9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3 className="mt-4 font-display text-2xl text-espresso">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 text-sm font-semibold text-terracotta underline-offset-4 hover:underline"
      >
        Send another message
      </button>
    </div>
  );
}

export function FormError({ message }: { message: string }) {
  return (
    <div className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3" role="alert">
      <p className="text-sm font-medium text-destructive">{message}</p>
    </div>
  );
}
