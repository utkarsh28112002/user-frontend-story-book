import { forwardRef, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Card — the base surface molecule of the Super Schools user-side design system.
 *
 * A rounded-xl, bordered, softly-elevated white surface used to group related
 * content across listing and detail pages (school cards, info panels, review
 * blocks). It ships as a set of composable slots — `Card`, `CardHeader`,
 * `CardTitle`, `CardDescription`, `CardContent` and `CardFooter` — so callers
 * assemble exactly the structure they need.
 */
const cardVariants = cva("bg-card text-foreground rounded-xl transition-shadow", {
  variants: {
    variant: {
      /** Default resting surface: hairline border + small design-system shadow. */
      elevated: "border border-line shadow-ds-sm",
      /** Border-only surface, no shadow (nested / dense layouts). */
      outline: "border border-line",
      /** Raised surface for interactive / hovered cards. */
      raised: "border border-line shadow-ds",
      /** No border or shadow — relies on background contrast alone. */
      ghost: "border border-transparent"
    },
    interactive: {
      true: "cursor-pointer hover:shadow-ds hover:-translate-y-0.5 focus-within:shadow-ds motion-safe:duration-200",
      false: ""
    }
  },
  defaultVariants: { variant: "elevated", interactive: false }
});

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, variant, interactive, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, interactive }), className)}
      {...props}
    />
  );
});

export type CardSlotProps = HTMLAttributes<HTMLDivElement>;

/** Top slot — holds the title/description and any header actions. */
export const CardHeader = forwardRef<HTMLDivElement, CardSlotProps>(function CardHeader(
  { className, ...props },
  ref
) {
  return <div ref={ref} className={cn("flex flex-col gap-1.5 p-5", className)} {...props} />;
});

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level rendered for the title (defaults to `h3`). */
  as?: "h1" | "h2" | "h3" | "h4";
}

/** Card heading — bold, tight tracking, foreground ink. */
export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { className, as: Tag = "h3", ...props },
  ref
) {
  return (
    <Tag
      ref={ref}
      className={cn("text-lg font-bold tracking-[-0.02em] text-foreground", className)}
      {...props}
    />
  );
});

/** Supporting sub-heading under the title — muted ink, smaller. */
export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  function CardDescription({ className, ...props }, ref) {
    return <p ref={ref} className={cn("text-sm text-ink-3", className)} {...props} />;
  }
);

/** Main body slot — inherits header padding, no top padding when it follows a header. */
export const CardContent = forwardRef<HTMLDivElement, CardSlotProps>(function CardContent(
  { className, ...props },
  ref
) {
  return <div ref={ref} className={cn("p-5 pt-0", className)} {...props} />;
});

/** Bottom slot — actions / CTAs, divided from the body by a hairline. */
export const CardFooter = forwardRef<HTMLDivElement, CardSlotProps>(function CardFooter(
  { className, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn("flex items-center gap-3 p-5 pt-0", className)} {...props} />
  );
});

export { cardVariants };
export default Card;
