import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/motion";

/**
 * Editorial section heading: numbered kicker + display title + optional lede.
 * Used by every section so the rhythm stays consistent.
 */
export function SectionHeading({
  index,
  kicker,
  title,
  lede,
  tone = "light",
  align = "left",
  className,
}: {
  /** Zero-padded section number, e.g. "01". */
  index?: string;
  kicker: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "kicker kicker-line",
          dark ? "text-caramel" : "text-terracotta",
          align === "center" && "flex justify-center"
        )}
      >
        {index ? `${index} — ` : ""}
        {kicker}
      </p>
      <h2
        className={cn(
          "display-2 mt-4",
          dark ? "text-cream" : "text-espresso"
        )}
      >
        {title}
      </h2>
      {lede ? (
        <p className={cn("lede mt-5", dark && "text-cream/70")}>{lede}</p>
      ) : null}
    </Reveal>
  );
}
