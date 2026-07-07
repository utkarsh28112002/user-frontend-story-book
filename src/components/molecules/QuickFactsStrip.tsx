import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * QuickFactsStrip — a horizontal row of trust/quick-fact tiles (icon + value +
 * label) separated by thin dividers, used at the top of a preschool detail page
 * to surface verification signals, response time, founding year, views, etc.
 *
 * On desktop the facts sit in a single row inside a soft `surface-2` card; on
 * mobile the row scrolls horizontally with a hidden scrollbar so every fact
 * stays reachable without wrapping.
 */
const iconTile = cva(
  "grid h-9 w-9 flex-shrink-0 place-items-center rounded-[10px] [&_svg]:h-[18px] [&_svg]:w-[18px]",
  {
    variants: {
      tone: {
        success: "bg-success/10 text-success",
        primary: "bg-accent text-primary",
        warning: "bg-warning/10 text-warning",
        neutral: "bg-card text-ink-2 border border-line"
      }
    },
    defaultVariants: { tone: "success" }
  }
);

export type QuickFactTone = NonNullable<VariantProps<typeof iconTile>["tone"]>;

export interface QuickFact {
  /** Icon node (e.g. a `lucide-react` icon at ~18px). Rendered inside a tinted tile. */
  icon: ReactNode;
  /** The headline value, e.g. "Verified school" or "1,247 enquiries". */
  value: string;
  /** Supporting caption, e.g. "SuperSchools team visited Feb 2026". */
  label: string;
  /** Colour of the icon tile. */
  tone?: QuickFactTone;
}

export interface QuickFactsStripProps extends HTMLAttributes<HTMLElement> {
  /** The facts to render, left to right. */
  facts: QuickFact[];
  /** Accessible label for the strip region. */
  ariaLabel?: string;
}

export const QuickFactsStrip = forwardRef<HTMLElement, QuickFactsStripProps>(
  function QuickFactsStrip({ facts, ariaLabel = "Quick facts", className, ...props }, ref) {
    return (
      <section
        ref={ref}
        aria-label={ariaLabel}
        className={cn(
          "hide-scrollbar flex items-center overflow-x-auto rounded-lg border border-line bg-surface-2 px-6 py-5",
          className
        )}
        {...props}
      >
        {facts.map((fact, i) => (
          <div
            key={`${fact.value}-${i}`}
            className={cn(
              "flex min-w-0 flex-shrink-0 items-center gap-2.5 border-r border-line px-6 first:pl-0 last:border-r-0 last:pr-0"
            )}
          >
            <span className={iconTile({ tone: fact.tone })} aria-hidden="true">
              {fact.icon}
            </span>
            <div className="min-w-0">
              <div className="text-sm font-bold leading-tight text-foreground">{fact.value}</div>
              <div className="mt-0.5 text-xs leading-snug text-ink-3">{fact.label}</div>
            </div>
          </div>
        ))}
      </section>
    );
  }
);

export default QuickFactsStrip;
