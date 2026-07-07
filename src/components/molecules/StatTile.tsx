import { forwardRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * StatTile — a compact "quick fact" molecule: a big tabular number/value, a
 * supporting label, and an optional leading icon. Mirrors the `vs-stat`
 * (bordered card) and `m-stat` (borderless strip) patterns from the Super
 * Schools preschool-detail pages, where rows of these summarise ratings,
 * verification signals, fees and capacity.
 */
const statTileVariants = cva(
  "flex text-left transition-colors",
  {
    variants: {
      variant: {
        /** Bordered surface card (verify-strip `vs-stat`). */
        card: "flex-col gap-1 rounded-lg border border-line bg-card p-3.5 shadow-ds-sm",
        /** Chromeless cell used inside a divided strip (`m-stat`). */
        plain: "flex-col gap-1"
      },
      align: {
        start: "items-start text-left",
        center: "items-center text-center"
      },
      tone: {
        default: "",
        primary: "",
        success: "",
        warning: "",
        destructive: ""
      }
    },
    defaultVariants: { variant: "card", align: "start", tone: "default" }
  }
);

const valueToneClasses: Record<NonNullable<StatTileProps["tone"]>, string> = {
  default: "text-foreground",
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive"
};

export interface StatTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof statTileVariants> {
  /** The headline value — rendered large with tabular figures (e.g. `4.8`, `Rs 8,500`, `Mar 2026`). */
  value: ReactNode;
  /** Supporting caption under the value (e.g. `Parent rating`, `Last verified`). */
  label: ReactNode;
  /** Optional leading icon, shown above/left of the value. */
  icon?: ReactNode;
  /** Optional smaller unit/suffix shown after the value (e.g. `/mo`, `reviews`). */
  suffix?: ReactNode;
}

export const StatTile = forwardRef<HTMLDivElement, StatTileProps>(function StatTile(
  { className, variant, align, tone = "default", value, label, icon, suffix, ...props },
  ref
) {
  const centered = align === "center";
  return (
    <div ref={ref} className={cn(statTileVariants({ variant, align, tone }), className)} {...props}>
      {icon ? (
        <span
          className={cn(
            "mb-0.5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent text-primary [&_svg]:h-4 [&_svg]:w-4",
            centered && "self-center"
          )}
          aria-hidden
        >
          {icon}
        </span>
      ) : null}
      <div className={cn("flex items-baseline gap-1", centered && "justify-center")}>
        <span
          className={cn(
            "tabular text-lg font-bold leading-none tracking-[-0.02em]",
            valueToneClasses[tone ?? "default"]
          )}
        >
          {value}
        </span>
        {suffix ? (
          <span className="text-xs font-medium text-ink-3">{suffix}</span>
        ) : null}
      </div>
      <span className="text-[11.5px] font-medium leading-tight text-ink-3">{label}</span>
    </div>
  );
});

export { statTileVariants };
export default StatTile;
