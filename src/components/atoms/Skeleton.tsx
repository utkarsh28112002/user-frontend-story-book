import { forwardRef, HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Skeleton — the loading-placeholder atom of the Super Schools user-side design
 * system. It renders a muted `bg-surface-2` block with a `motion-safe:animate-pulse`
 * shimmer (respecting reduced-motion), used to hold layout while preschool cards,
 * detail hero, gallery tiles and stat rows fetch. Three presets cover the common
 * shapes: `text` (a single line, `rounded` height 1em), `circle` (avatar / logo,
 * `rounded-full`) and `rect` (image / card block, `rounded-lg`).
 */
const skeletonVariants = cva("block bg-surface-2 motion-safe:animate-pulse", {
  variants: {
    variant: {
      text: "h-[1em] w-full rounded",
      circle: "rounded-full",
      rect: "rounded-lg"
    }
  },
  defaultVariants: { variant: "rect" }
});

export interface SkeletonProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  /** Convenience width — number (px) or any CSS length (e.g. `"12rem"`, `"60%"`). */
  width?: number | string;
  /** Convenience height — number (px) or any CSS length. For `circle` this also sets width. */
  height?: number | string;
}

const toCss = (v: number | string | undefined) =>
  typeof v === "number" ? `${v}px` : v;

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { className, variant, width, height, style, ...props },
  ref
) {
  const size = toCss(height);
  return (
    <div
      ref={ref}
      role="status"
      aria-hidden
      className={cn(skeletonVariants({ variant }), className)}
      style={{
        width: toCss(width) ?? (variant === "circle" ? size : undefined),
        height: size,
        ...style
      }}
      {...props}
    />
  );
});

export { skeletonVariants };
