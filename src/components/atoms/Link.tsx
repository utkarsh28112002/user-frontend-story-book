import { AnchorHTMLAttributes, forwardRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Link — the inline text-navigation atom of the Super Schools user-side design
 * system. Renders a native `<a>` with brand-blue colour, hover underline and a
 * visible focus ring. Mirrors the anchor patterns used across the preschool
 * detail page (breadcrumbs, "view all reviews", locality + policy links).
 */
const linkVariants = cva(
  "inline-flex items-center gap-1 rounded-sm underline-offset-4 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        /** Brand-blue link that underlines on hover. */
        default: "text-primary font-medium hover:text-blue-700 hover:underline",
        /** Lower-emphasis muted link (breadcrumbs, footer, meta rows). */
        muted: "text-ink-2 font-medium hover:text-foreground hover:underline",
        /** Directional "read more" link with a trailing arrow that nudges on hover. */
        arrow: "text-primary font-semibold hover:text-blue-700"
      }
    },
    defaultVariants: { variant: "default" }
  }
);

export interface LinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof linkVariants> {
  /** When true, opens in a new tab (adds rel + a trailing external-link icon). */
  external?: boolean;
  /** Optional leading icon (e.g. a lucide glyph). */
  leftIcon?: ReactNode;
  children: ReactNode;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { className, variant, external, leftIcon, children, target, rel, ...props },
  ref
) {
  const resolvedTarget = external ? "_blank" : target;
  const resolvedRel = external ? cn("noopener noreferrer", rel) : rel;

  return (
    <a
      ref={ref}
      target={resolvedTarget}
      rel={resolvedRel}
      className={cn(linkVariants({ variant }), "group", className)}
      {...props}
    >
      {leftIcon}
      {children}
      {variant === "arrow" && (
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
      {external && (
        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
      )}
    </a>
  );
});

export { linkVariants };
