import { forwardRef, ReactNode, HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * StepCard — a single numbered / iconed step molecule.
 *
 * Distilled from the recurring numbered-step pattern across the Super Schools
 * parent pages: the `.howto-steps` "How this works" 3-step blocks, the homepage
 * methodology "What we check" 01–04 cards, and the detail-page "Four lenses"
 * `.framework-card` evaluation cards. Each step is an ordinal badge (`01`/`02`…)
 * or leading icon, a title, and a supporting description. An `accent` colours the
 * badge to a category, and the `final` prop swaps the number for a success check.
 */
const stepCardVariants = cva(
  "flex text-left transition-colors",
  {
    variants: {
      /** `flow` = borderless `.howto-step` row; `card` = bordered `.framework-card` surface. */
      layout: {
        flow: "gap-3.5 items-start",
        card: "flex-col gap-3 rounded-lg border border-line bg-card p-5 shadow-ds-sm hover:shadow-ds"
      }
    },
    defaultVariants: { layout: "flow" }
  }
);

const badgeVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-lg font-extrabold leading-none [&_svg]:h-4 [&_svg]:w-4",
  {
    variants: {
      accent: {
        primary: "bg-accent text-primary",
        success: "bg-teal-50 text-success",
        warning: "bg-amber-50 text-amber",
        danger: "bg-red-50 text-destructive",
        neutral: "bg-surface-2 text-ink-2"
      },
      size: {
        flow: "h-8 w-8 text-sm",
        card: "h-10 w-10 text-base"
      },
      final: { true: "" }
    },
    compoundVariants: [
      { final: true, accent: "primary", class: "bg-primary text-primary-foreground" },
      { final: true, accent: "success", class: "bg-success text-success-foreground" }
    ],
    defaultVariants: { accent: "primary", size: "flow" }
  }
);

type Accent = NonNullable<VariantProps<typeof badgeVariants>["accent"]>;

export interface StepCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof stepCardVariants> {
  /** Step title (e.g. "Tell us about your child", "Safety & wellbeing"). */
  title: ReactNode;
  /** Supporting copy shown under the title. */
  description?: ReactNode;
  /** Ordinal shown in the badge. Numbers are zero-padded to `01`, `02`… */
  step?: number;
  /** Category accent applied to the number/icon badge. */
  accent?: Accent;
  /** Custom leading icon; replaces the ordinal number in the badge. */
  icon?: ReactNode;
  /** Marks a terminal/success step — badge fills solid and shows a check. */
  final?: boolean;
}

function formatOrdinal(step: number): string {
  return step < 10 ? `0${step}` : String(step);
}

export const StepCard = forwardRef<HTMLDivElement, StepCardProps>(function StepCard(
  { className, layout = "flow", title, description, step, accent = "primary", icon, final, ...props },
  ref
) {
  const badge = (
    <span
      className={cn(badgeVariants({ accent, size: layout ?? "flow", final }))}
      aria-hidden
    >
      {final ? <Check /> : icon ?? (typeof step === "number" ? formatOrdinal(step) : null)}
    </span>
  );

  return (
    <div ref={ref} className={cn(stepCardVariants({ layout }), className)} {...props}>
      {badge}
      <div className="min-w-0">
        <h4 className="text-sm font-semibold leading-snug text-ink">{title}</h4>
        {description ? (
          <p className="mt-1 text-[13px] leading-relaxed text-ink-3">{description}</p>
        ) : null}
      </div>
    </div>
  );
});

/* ------------------------------------------------------------------------- */

export interface StepsProps extends HTMLAttributes<HTMLDivElement> {
  /** Column count for the `card`/`flow` grid; falls back to a responsive grid. */
  columns?: 1 | 2 | 3 | 4;
}

const columnClasses: Record<NonNullable<StepsProps["columns"]>, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
};

/**
 * Steps — a responsive grid wrapper that lays out a run of `StepCard`s, mirroring
 * the `.howto-steps` and methodology `01–04` grids.
 */
export const Steps = forwardRef<HTMLDivElement, StepsProps>(function Steps(
  { className, columns = 3, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn("grid gap-5", columnClasses[columns], className)}
      {...props}
    />
  );
});

export { stepCardVariants };
export default StepCard;
