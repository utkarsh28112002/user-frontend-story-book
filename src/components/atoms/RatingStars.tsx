import { forwardRef, HTMLAttributes } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * RatingStars — read-only 5-star rating atom for the Super Schools user side.
 *
 * Shows a **fractional** score (e.g. 4.5) by layering a gold (`#F5A623`) row of
 * stars over a grey (`#E2E5EA`) base row and clipping the gold layer to
 * `value / 5` of the width — so half- and quarter-stars render precisely,
 * unlike whole-star rounding. Purely presentational: it exposes an
 * `aria-label` ("Rated 4.5 out of 5") and is not focusable/interactive.
 */

const SIZE_PX = { sm: 14, md: 16, lg: 20 } as const;
const GAP_CLASS = { sm: "gap-0.5", md: "gap-0.5", lg: "gap-1" } as const;
const VALUE_TEXT = { sm: "text-[13px]", md: "text-sm", lg: "text-base" } as const;

export type RatingStarsSize = keyof typeof SIZE_PX;

export interface RatingStarsProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Rating from 0–5; fractional values fill proportionally. */
  value: number;
  /** Star size scale (sm 14 / md 16 / lg 20 px). */
  size?: RatingStarsSize;
  /** Number of stars in the scale. */
  max?: number;
  /** Show the numeric value (e.g. "4.5") beside the stars. */
  showValue?: boolean;
  /** Show the review count (e.g. "(202)") after the value. */
  reviewCount?: number;
}

/** Clamp to [0, max] and round display to one decimal. */
function clampValue(value: number, max: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(Math.max(value, 0), max);
}

export const RatingStars = forwardRef<HTMLSpanElement, RatingStarsProps>(
  function RatingStars(
    {
      value,
      size = "md",
      max = 5,
      showValue = false,
      reviewCount,
      className,
      ...props
    },
    ref
  ) {
    const px = SIZE_PX[size];
    const safe = clampValue(value, max);
    const fillPct = (safe / max) * 100;
    const display = safe.toFixed(1);

    const label =
      `Rated ${display} out of ${max}` +
      (reviewCount != null ? ` from ${reviewCount} reviews` : "");

    const stars = Array.from({ length: max });

    return (
      <span
        ref={ref}
        role="img"
        aria-label={label}
        className={cn("inline-flex items-center gap-1.5", className)}
        {...props}
      >
        {/* Star stack: grey base with a width-clipped gold overlay. */}
        <span
          className={cn("relative inline-flex", GAP_CLASS[size])}
          aria-hidden="true"
        >
          {stars.map((_, i) => (
            <Star
              key={`base-${i}`}
              width={px}
              height={px}
              strokeWidth={0}
              className="fill-rating-base text-rating-base"
            />
          ))}
          <span
            className={cn(
              "absolute inset-0 inline-flex overflow-hidden",
              GAP_CLASS[size]
            )}
            style={{ width: `${fillPct}%` }}
          >
            {stars.map((_, i) => (
              <Star
                key={`fill-${i}`}
                width={px}
                height={px}
                strokeWidth={0}
                className="shrink-0 fill-rating text-rating"
              />
            ))}
          </span>
        </span>

        {showValue && (
          <span
            className={cn(
              "font-semibold text-foreground tabular",
              VALUE_TEXT[size]
            )}
          >
            {display}
          </span>
        )}
        {reviewCount != null && (
          <span
            className={cn("text-ink-3 tabular", VALUE_TEXT[size])}
          >
            ({reviewCount.toLocaleString("en-IN")})
          </span>
        )}
      </span>
    );
  }
);

export default RatingStars;
