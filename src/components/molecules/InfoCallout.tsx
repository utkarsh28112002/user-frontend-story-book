import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  type LucideIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * InfoCallout — a tinted, icon-led callout molecule used across the Super Schools
 * user-side (getting-ready guides, detail pages) to surface a short piece of
 * contextual guidance. Three semantic tones map to the product's status palette:
 * `ok` (success/teal), `warm` (warning/amber) and `alert` (danger/red), plus a
 * neutral `info` (brand blue). Each tone tints the surface, border and icon badge.
 */
const calloutVariants = cva(
  "flex items-start gap-3 rounded-lg border p-4 text-left",
  {
    variants: {
      tone: {
        ok: "border-success/25 bg-success/10",
        warm: "border-warning/30 bg-warning/10",
        alert: "border-destructive/25 bg-destructive/10",
        info: "border-primary/20 bg-accent"
      }
    },
    defaultVariants: { tone: "ok" }
  }
);

const iconBadgeVariants = cva(
  "grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg",
  {
    variants: {
      tone: {
        ok: "bg-success/15 text-success",
        warm: "bg-warning/15 text-warning",
        alert: "bg-destructive/15 text-destructive",
        info: "bg-primary/10 text-primary"
      }
    },
    defaultVariants: { tone: "ok" }
  }
);

/** ARIA role hint by tone — `alert` announces immediately, others are polite status. */
const toneRole = {
  ok: "status",
  info: "status",
  warm: "status",
  alert: "alert"
} as const;

const defaultToneIcon: Record<NonNullable<InfoCalloutProps["tone"]>, LucideIcon> = {
  ok: CheckCircle2,
  warm: AlertTriangle,
  alert: Info,
  info: Info
};

export interface InfoCalloutProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof calloutVariants> {
  /** Bold lead line of the callout. */
  title: ReactNode;
  /** Supporting body copy (string or rich nodes). */
  children?: ReactNode;
  /**
   * Override the default tone icon. Pass a lucide icon component
   * (e.g. `Sun`) — it is rendered inside the tinted badge.
   */
  icon?: LucideIcon;
  /** Hide the leading icon badge entirely. */
  hideIcon?: boolean;
}

export const InfoCallout = forwardRef<HTMLDivElement, InfoCalloutProps>(
  function InfoCallout(
    { className, tone = "ok", title, children, icon, hideIcon, role, ...props },
    ref
  ) {
    const Icon = icon ?? defaultToneIcon[tone ?? "ok"];
    return (
      <div
        ref={ref}
        role={role ?? toneRole[tone ?? "ok"]}
        className={cn(calloutVariants({ tone }), className)}
        {...props}
      >
        {!hideIcon && (
          <span className={iconBadgeVariants({ tone })} aria-hidden>
            <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-[14.5px] font-bold leading-snug tracking-[-0.01em] text-foreground">
            {title}
          </p>
          {children && (
            <div className="mt-1 text-[13.5px] leading-relaxed text-ink-2">
              {children}
            </div>
          )}
        </div>
      </div>
    );
  }
);

export default InfoCallout;
