import { forwardRef, type HTMLAttributes } from "react";
import { AlertTriangle, CheckCircle2, HelpCircle, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * DecisionSummaryBox — the "Parent decision summary" card from the Super Schools
 * preschool detail page. It distils a shortlisting decision into three labelled,
 * colour-coded lists so parents can scan the trade-offs at a glance:
 *
 *   • **Best fit** — who the school suits (positive / teal `success`)
 *   • **Watch out** — caveats to weigh (caution / amber `warning`)
 *   • **Ask on visit** — questions to confirm in person (neutral / blue `primary`)
 *
 * Each section leads with a tinted icon + coloured heading, followed by a bullet
 * list. Colour is never the only signal — every section keeps its text heading.
 */

/** One decision section's fixed presentation (heading, icon and tone classes). */
interface DecisionSection {
  key: "bestFit" | "watchOut" | "askOnVisit";
  heading: string;
  icon: LucideIcon;
  headingClass: string;
  badgeClass: string;
  markerClass: string;
}

const SECTIONS: readonly DecisionSection[] = [
  {
    key: "bestFit",
    heading: "Best fit",
    icon: CheckCircle2,
    headingClass: "text-success",
    badgeClass: "bg-success/15 text-success",
    markerClass: "bg-success"
  },
  {
    key: "watchOut",
    heading: "Watch out",
    icon: AlertTriangle,
    headingClass: "text-warning",
    badgeClass: "bg-warning/15 text-warning",
    markerClass: "bg-warning"
  },
  {
    key: "askOnVisit",
    heading: "Ask on visit",
    icon: HelpCircle,
    headingClass: "text-primary",
    badgeClass: "bg-primary/10 text-primary",
    markerClass: "bg-primary"
  }
] as const;

export interface DecisionSummaryBoxProps extends HTMLAttributes<HTMLDivElement> {
  /** Who the school suits — rendered under the positive "Best fit" heading. */
  bestFit: string[];
  /** Caveats and trade-offs — rendered under the "Watch out" heading. */
  watchOut: string[];
  /** Questions to confirm in person — rendered under "Ask on visit". */
  askOnVisit: string[];
  /** Card heading (defaults to "Parent decision summary"). */
  title?: string;
}

export const DecisionSummaryBox = forwardRef<HTMLDivElement, DecisionSummaryBoxProps>(
  function DecisionSummaryBox(
    { className, bestFit, watchOut, askOnVisit, title = "Parent decision summary", ...props },
    ref
  ) {
    const items: Record<DecisionSection["key"], string[]> = {
      bestFit,
      watchOut,
      askOnVisit
    };

    return (
      <div
        ref={ref}
        role="region"
        aria-label={title}
        className={cn(
          "rounded-xl border border-primary/20 bg-accent p-4 text-left",
          className
        )}
        {...props}
      >
        <h3 className="mb-4 text-sm font-bold tracking-[-0.01em] text-foreground">{title}</h3>
        <div className="grid gap-4">
          {SECTIONS.map((section) => {
            const list = items[section.key];
            if (list.length === 0) return null;
            const Icon = section.icon;
            return (
              <section key={section.key}>
                <div className="mb-1.5 flex items-center gap-2">
                  <span
                    className={cn(
                      "grid h-6 w-6 flex-shrink-0 place-items-center rounded-md",
                      section.badgeClass
                    )}
                    aria-hidden
                  >
                    <Icon className="h-[15px] w-[15px]" strokeWidth={2} />
                  </span>
                  <h4
                    className={cn(
                      "text-[13px] font-bold uppercase tracking-[0.02em]",
                      section.headingClass
                    )}
                  >
                    {section.heading}
                  </h4>
                </div>
                <ul className="grid gap-1.5 pl-8">
                  {list.map((entry, i) => (
                    <li
                      key={i}
                      className="relative pl-4 text-[13.5px] leading-relaxed text-ink-2"
                    >
                      <span
                        className={cn(
                          "absolute left-0 top-[7px] h-1.5 w-1.5 rounded-full",
                          section.markerClass
                        )}
                        aria-hidden
                      />
                      {entry}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    );
  }
);

export default DecisionSummaryBox;
