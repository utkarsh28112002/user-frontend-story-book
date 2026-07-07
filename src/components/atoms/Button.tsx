import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Button — the core action atom of the Super Schools user-side design system.
 * Variants are drawn from the product CTAs: primary (brand), secondary (outlined
 * card), tertiary/ghost (chromeless), danger/success (semantic), and the
 * channel-specific WhatsApp green used on enquiry CTAs across detail/listing pages.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-blue-700",
        secondary: "bg-card text-ink border border-line hover:bg-surface-2",
        outline: "bg-transparent text-primary border border-primary hover:bg-accent",
        ghost: "bg-transparent text-ink-2 hover:bg-surface-2",
        tertiary: "bg-transparent text-primary hover:bg-accent",
        danger: "bg-destructive text-destructive-foreground hover:opacity-90",
        success: "bg-success text-success-foreground hover:opacity-90",
        whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-dark",
        link: "bg-transparent text-primary underline-offset-4 hover:underline"
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-4 text-[15px]",
        lg: "h-12 px-6 text-base"
      },
      fullWidth: { true: "w-full" },
      elevated: { true: "shadow-cta hover:-translate-y-0.5" }
    },
    defaultVariants: { variant: "primary", size: "md" }
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Shows a spinner and disables the button. */
  isLoading?: boolean;
  /** Text shown next to the spinner while loading (defaults to children). */
  loadingText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant,
    size,
    fullWidth,
    elevated,
    isLoading,
    loadingText,
    leftIcon,
    rightIcon,
    children,
    disabled,
    type = "button",
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(buttonVariants({ variant, size, fullWidth, elevated }), className)}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          {loadingText ?? children}
        </>
      ) : (
        <>
          {leftIcon}
          {children}
          {rightIcon}
        </>
      )}
    </button>
  );
});

export { buttonVariants };
