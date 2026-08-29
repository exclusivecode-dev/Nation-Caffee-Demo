import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/motion";

/**
 * Editorial section heading: numbered kicker + display title + optional lede.
 * Used by every section so the rhythm stays consistent. A faint coffee-ring
 * stain sits behind the words on the right and a giant ghost numeral on
 * the left — together they are the site's quiet print signature.
 */
export function SectionHeading({
  index,
  kicker,
  title,
  lede,
  tone = "light",
  align = "left",
  className,
  stain = true,
}: {
  /** Zero-padded section number, e.g. "01". */
  index?: string;
  kicker: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  /** Render the coffee-ring ornament (can be turned off). */
  stain?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={cn(
        "relative max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {index && (
        <span
          aria-hidden
          className={cn(
            "ghost-numeral",
            dark && "ghost-numeral-dark",
            align === "center" && "left-1/2 -translate-x-1/2"
          )}
        >
          {index}
        </span>
      )}
      {stain && (
        <svg
          viewBox="0 0 120 120"
          aria-hidden
          className={cn(
            "stain -top-12 right-0 hidden h-40 w-40 rotate-12 sm:block",
            align === "center" && "right-auto left-1/2 -translate-x-1/2",
            dark && "stain-dark"
          )}
        >
          {/* imperfect double ring — like a cup set down on paper */}
          <circle
            cx="60"
            cy="60"
            r="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeDasharray="196 14 40 10 60 8"
            opacity="0.7"
          />
          <circle
            cx="61"
            cy="58"
            r="35"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeDasharray="150 22 30 16 40 12"
            opacity="0.55"
          />
          <circle
            cx="78"
            cy="34"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.4"
          />
        </svg>
      )}
      <p
        className={cn(
          "kicker kicker-line relative",
          dark ? "text-caramel" : "text-terracotta",
          align === "center" && "flex justify-center"
        )}
      >
        {index ? `${index} — ` : ""}
        {kicker}
      </p>
      <h2
        className={cn(
          "display-2 relative mt-4",
          dark ? "text-cream" : "text-espresso"
        )}
      >
        {title}
      </h2>
      {lede ? (
        <p className={cn("lede relative mt-5", dark && "text-cream/70")}>{lede}</p>
      ) : null}
    </Reveal>
  );
}
