import { forwardRef, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Spinner — the indeterminate loading atom of the Super Schools user-side design
 * system. It is a pure CSS/SVG ring that inherits its colour from `currentColor`,
 * so it adapts to whatever text colour its context sets (a white spinner on a
 * primary CTA, an ink spinner on a card, a brand spinner on an accent surface).
 *
 * Accessibility: renders with `role="status"` and an `aria-label` so assistive
 * tech announces the loading state; the visual ring itself is `aria-hidden`.
 */
const spinnerVariants = cva("inline-block animate-spin text-current", {
  variants: {
    size: {
      xs: "h-3 w-3 border",
      sm: "h-4 w-4 border-2",
      md: "h-6 w-6 border-2",
      lg: "h-8 w-8 border-[3px]",
      xl: "h-12 w-12 border-4"
    }
  },
  defaultVariants: { size: "md" }
});

export interface SpinnerProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children">,
    VariantProps<typeof spinnerVariants> {
  /** Accessible label announced by screen readers. */
  label?: string;
}

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { className, size, label = "Loading", role = "status", ...props },
  ref
) {
  return (
    <span
      ref={ref}
      role={role}
      aria-label={label}
      aria-live="polite"
      className={cn("inline-flex items-center justify-center", className)}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          spinnerVariants({ size }),
          "rounded-full border-current border-t-transparent"
        )}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
});

export { spinnerVariants };
export default Spinner;
