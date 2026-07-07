import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * IconButton — an icon-only action atom used across the Super Schools user side:
 * the circular save/share/back controls that float over gallery media, the
 * chromeless utility actions in the quick-card, and compact toolbar buttons.
 *
 * Because there is no visible label, an `aria-label` is **required** by the type
 * system. The `glass` variant reproduces the frosted white circle that sits on
 * top of photos (see `.gm-btn` in the detail pages).
 */
const iconButtonVariants = cva(
  "inline-flex items-center justify-center shrink-0 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        /** Filled brand action. */
        solid: "bg-primary text-primary-foreground hover:bg-blue-700 shadow-ds-sm",
        /** Chromeless — inherits page surface, tints on hover. */
        ghost: "bg-transparent text-ink-2 hover:bg-surface-2 hover:text-primary",
        /** Outlined card style on a white surface. */
        outline: "bg-card text-ink-2 border border-line hover:bg-surface-2 hover:text-primary",
        /** Frosted white circle that floats over gallery/hero media. */
        glass:
          "bg-white/90 text-foreground backdrop-blur-md shadow-ds hover:bg-white active:scale-95",
        /** Destructive icon action (remove, close). */
        destructive: "bg-transparent text-ink-2 hover:bg-destructive/10 hover:text-destructive"
      },
      size: {
        sm: "h-8 w-8",
        md: "h-10 w-10",
        lg: "h-12 w-12"
      },
      shape: {
        circle: "rounded-full",
        rounded: "rounded-md"
      }
    },
    defaultVariants: { variant: "ghost", size: "md", shape: "circle" }
  }
);

const iconSize: Record<NonNullable<VariantProps<typeof iconButtonVariants>["size"]>, string> = {
  sm: "h-4 w-4",
  md: "h-[18px] w-[18px]",
  lg: "h-5 w-5"
};

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children">,
    VariantProps<typeof iconButtonVariants> {
  /** REQUIRED — accessible name for the icon-only control (announced by screen readers). */
  "aria-label": string;
  /** The icon to render (e.g. a `lucide-react` icon). Sized automatically by `size`. */
  icon: ReactNode;
  /** Shows a spinner in place of the icon and disables the button. */
  isLoading?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { className, variant, size, shape, icon, isLoading, disabled, type = "button", ...props },
  ref
) {
  const dim = iconSize[size ?? "md"];
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(iconButtonVariants({ variant, size, shape }), className)}
      {...props}
    >
      <span className={cn("grid place-items-center [&_svg]:h-full [&_svg]:w-full", dim)} aria-hidden>
        {isLoading ? <Loader2 className="h-full w-full animate-spin" /> : icon}
      </span>
    </button>
  );
});

export { iconButtonVariants };
export default IconButton;
