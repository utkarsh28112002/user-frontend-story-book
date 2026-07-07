import { forwardRef, HTMLAttributes, useEffect, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Avatar — the circular identity atom of the Super Schools user-side design system.
 * Renders a photo when `src` loads, otherwise falls back to monogram initials on a
 * tinted disc (the "PI" / "AR" chips used on leader, host and review cards across the
 * preschool detail pages). Sizes sm/md/lg and an optional focus/emphasis `ring`.
 */
const avatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-bold leading-none select-none",
  {
    variants: {
      size: {
        sm: "h-9 w-9 text-[13px]",
        md: "h-11 w-11 text-[15px]",
        lg: "h-[60px] w-[60px] text-xl"
      },
      tone: {
        primary: "bg-primary text-primary-foreground",
        ink: "bg-foreground text-white",
        surface: "bg-surface-2 text-ink-3 border border-line"
      },
      ring: {
        true: "ring-2 ring-primary ring-offset-2 ring-offset-card",
        false: ""
      }
    },
    defaultVariants: { size: "md", tone: "primary", ring: false }
  }
);

/** Derive up-to-two-letter uppercase initials from a full name. */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}

export interface AvatarProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children">,
    VariantProps<typeof avatarVariants> {
  /** Image URL. If it fails to load (or is omitted) the initials fallback is shown. */
  src?: string;
  /** Full name — drives the accessible label and the initials fallback. */
  name: string;
  /** Explicit fallback text; overrides the derived initials. */
  initials?: string;
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { src, name, initials, size, tone, ring, className, ...props },
  ref
) {
  const [failed, setFailed] = useState(false);

  // Reset the error state when the image source changes.
  useEffect(() => {
    setFailed(false);
  }, [src]);

  const showImage = Boolean(src) && !failed;
  const label = initials ?? getInitials(name);

  return (
    <span
      ref={ref}
      role="img"
      aria-label={name}
      className={cn(avatarVariants({ size, tone: showImage ? undefined : tone, ring }), className)}
      {...props}
    >
      {showImage ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden="true">{label}</span>
      )}
    </span>
  );
});

export { avatarVariants };
