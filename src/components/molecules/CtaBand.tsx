import { forwardRef, HTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/atoms/Button";

/**
 * CtaBand — the full-width promotional strip that closes almost every SuperSchools
 * page: a brand-blue gradient panel with a white heading, a line of subcopy and one
 * or two pill CTAs. It is the reusable form of the page's `.cta-strip` / `.cta-card`
 * band ("Found the right preschool yet?", "Own or manage a preschool? → Claim school
 * profile", "Meet the teacher before day one").
 *
 * Tones: `brand` (blue gradient, white text — the default promo band), `warm`
 * (amber-tinted surface for softer nudges) and `plain` (bordered card for in-page
 * sections that must not compete with a nearby brand band).
 */
const ctaBandVariants = cva(
  "flex flex-wrap items-center justify-between gap-5 rounded-xl p-7 shadow-cta",
  {
    variants: {
      tone: {
        brand: "bg-gradient-to-br from-primary to-blue-700 text-white",
        warm: "bg-amber-50 text-ink",
        plain: "bg-card text-ink border border-line shadow-ds-sm"
      }
    },
    defaultVariants: { tone: "brand" }
  }
);

/** A CTA that either fires a handler (`onClick`) or navigates (`href`). */
export interface CtaBandAction {
  label: string;
  onClick?: () => void;
  href?: string;
}

export interface CtaBandProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof ctaBandVariants> {
  /** Main heading of the band. */
  title: ReactNode;
  /** Supporting subcopy under the heading. */
  description?: ReactNode;
  /** Small uppercase label above the heading (e.g. "For schools"). */
  eyebrow?: ReactNode;
  /** Optional leading icon shown beside the copy. */
  icon?: ReactNode;
  /** Primary (filled) CTA. */
  primaryAction: CtaBandAction;
  /** Optional secondary (link/ghost) CTA. */
  secondaryAction?: CtaBandAction;
}

/** Renders a Button as either a link or a click handler depending on the action. */
function ActionButton({
  action,
  tone,
  variant
}: {
  action: CtaBandAction;
  tone: CtaBandProps["tone"];
  variant: "primary" | "secondary";
}): JSX.Element {
  const isBrand = tone !== "warm" && tone !== "plain";
  const primaryClass = isBrand
    ? "bg-white text-primary hover:bg-white/90"
    : undefined;
  const secondaryClass = isBrand
    ? "border-white/40 text-white hover:bg-white/10"
    : undefined;

  const btnVariant = variant === "primary" ? ("primary" as const) : ("outline" as const);
  const className = cn(
    "rounded-full",
    variant === "primary" ? primaryClass : secondaryClass
  );
  const rightIcon =
    variant === "primary" ? <ArrowRight className="h-4 w-4" aria-hidden /> : undefined;

  if (action.href) {
    return (
      <a
        href={action.href}
        className={cn(buttonVariants({ variant: btnVariant }), className)}
      >
        {action.label}
        {rightIcon}
      </a>
    );
  }
  return (
    <Button variant={btnVariant} className={className} rightIcon={rightIcon} onClick={action.onClick}>
      {action.label}
    </Button>
  );
}

export const CtaBand = forwardRef<HTMLDivElement, CtaBandProps>(function CtaBand(
  { className, tone, title, description, eyebrow, icon, primaryAction, secondaryAction, ...props },
  ref
) {
  const isBrand = tone !== "warm" && tone !== "plain";
  return (
    <div ref={ref} className={cn(ctaBandVariants({ tone }), className)} {...props}>
      <div className="flex items-start gap-4">
        {icon && (
          <span
            className={cn(
              "mt-0.5 inline-flex h-10 w-10 flex-none items-center justify-center rounded-full",
              isBrand ? "bg-white/15 text-white" : "bg-primary/10 text-primary"
            )}
            aria-hidden
          >
            {icon}
          </span>
        )}
        <div className="max-w-[48ch]">
          {eyebrow && (
            <p
              className={cn(
                "mb-1 text-[11px] font-bold uppercase tracking-[0.08em]",
                isBrand ? "text-white/70" : "text-ink-3"
              )}
            >
              {eyebrow}
            </p>
          )}
          <h3 className="text-[19px] font-bold tracking-[-0.01em]">{title}</h3>
          {description && (
            <p
              className={cn(
                "mt-1.5 text-[13.5px] leading-relaxed",
                isBrand ? "text-white/90" : "text-ink-2"
              )}
            >
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-none flex-wrap items-center gap-3">
        {secondaryAction && (
          <ActionButton action={secondaryAction} tone={tone} variant="secondary" />
        )}
        <ActionButton action={primaryAction} tone={tone} variant="primary" />
      </div>
    </div>
  );
});

export { ctaBandVariants };
