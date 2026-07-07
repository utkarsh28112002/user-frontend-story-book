import { forwardRef, HTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Divider — a thin rule that separates sections of content. Supports
 * `horizontal` (default) and `vertical` orientation and an optional centered
 * label ("OR", "More schools nearby") rendered inline between two rule
 * segments. Uses the design-system `border-line` token for the hairline.
 */
const dividerVariants = cva("border-line", {
  variants: {
    orientation: {
      horizontal: "w-full border-t",
      vertical: "h-full self-stretch border-l"
    },
    tone: {
      default: "border-line",
      strong: "border-border",
      accent: "border-primary/30"
    }
  },
  defaultVariants: { orientation: "horizontal", tone: "default" }
});

export interface DividerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof dividerVariants> {
  /** Optional centered label (horizontal only), e.g. "OR". */
  label?: ReactNode;
  /** Vertical gap around a horizontal divider (Tailwind spacing unit). */
  spacing?: "none" | "sm" | "md" | "lg";
}

const spacingMap: Record<NonNullable<DividerProps["spacing"]>, string> = {
  none: "",
  sm: "my-2",
  md: "my-4",
  lg: "my-6"
};

export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { className, orientation = "horizontal", tone = "default", label, spacing = "none", ...props },
  ref
) {
  // Vertical divider — a self-stretching hairline, no label support.
  if (orientation === "vertical") {
    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation="vertical"
        className={cn(dividerVariants({ orientation, tone }), className)}
        {...props}
      />
    );
  }

  const gap = spacingMap[spacing];

  // Labelled horizontal divider — line / label / line.
  if (label != null) {
    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation="horizontal"
        className={cn("flex items-center gap-3", gap, className)}
        {...props}
      >
        <span className={cn(dividerVariants({ orientation, tone }), "flex-1")} aria-hidden />
        <span className="shrink-0 text-xs font-medium uppercase tracking-[0.08em] text-ink-3">
          {label}
        </span>
        <span className={cn(dividerVariants({ orientation, tone }), "flex-1")} aria-hidden />
      </div>
    );
  }

  // Plain horizontal rule.
  return (
    <hr
      ref={ref as never}
      role="separator"
      aria-orientation="horizontal"
      className={cn(dividerVariants({ orientation, tone }), gap, "m-0", className)}
      {...props}
    />
  );
});

export { dividerVariants };
export default Divider;
