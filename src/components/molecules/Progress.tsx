"use client";

import { forwardRef, useEffect, useState, type ReactNode } from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { Check } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Progress — the completion/progress molecule of the Super Schools user-side
 * design system. Renders either a `linear` bar (Radix Progress primitive) or a
 * `circular` ring (SVG), both exposing a proper `role="progressbar"` with
 * `aria-valuenow / -valuemin / -valuemax`. Used for profile-completion meters,
 * visit-checklist progress, upload/document status and onboarding steppers.
 *
 * Colour intents map to the semantic tokens: `primary` (brand blue),
 * `success` (teal, e.g. "Verified"), `warning` (amber) and `destructive` (red).
 */
const barTone = cva("h-full w-full flex-1 rounded-full transition-transform", {
  variants: {
    tone: {
      primary: "bg-primary",
      success: "bg-success",
      warning: "bg-warning",
      destructive: "bg-destructive"
    },
    animated: { true: "duration-500 ease-out", false: "duration-0" }
  },
  defaultVariants: { tone: "primary", animated: true }
});

const ringStroke: Record<NonNullable<ProgressProps["tone"]>, string> = {
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive"
};

const linearTrack: Record<"sm" | "md" | "lg", string> = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-3.5"
};

const circularDims: Record<"sm" | "md" | "lg", { box: number; stroke: number; text: string }> = {
  sm: { box: 56, stroke: 5, text: "text-sm" },
  md: { box: 84, stroke: 7, text: "text-lg" },
  lg: { box: 120, stroke: 9, text: "text-2xl" }
};

export interface ProgressProps extends VariantProps<typeof barTone> {
  /** Current value. Clamped to `0…max`. */
  value: number;
  /** Maximum value the bar/ring represents. */
  max?: number;
  /** Layout of the indicator. */
  variant?: "linear" | "circular";
  /** Size scale (track thickness / ring diameter). */
  size?: "sm" | "md" | "lg";
  /** Colour intent, mapped to semantic tokens. */
  tone?: "primary" | "success" | "warning" | "destructive";
  /** Animate the fill on value changes (mount + updates). */
  animated?: boolean;
  /**
   * Completion label. `true` shows the auto percentage; a string shows custom
   * text; for `linear` it renders above the track, for `circular` inside the ring.
   */
  showLabel?: boolean;
  /** Custom label content overriding the auto percentage. */
  label?: ReactNode;
  /** Accessible name for the progressbar (recommended when no visible label). */
  ariaLabel?: string;
  /** Human-readable current value for assistive tech (aria-valuetext). */
  valueText?: string;
  /** Show a check badge / tinted state once `value >= max`. */
  completeAccent?: boolean;
  className?: string;
}

function clampPct(value: number, max: number) {
  if (max <= 0) return 0;
  return Math.min(100, Math.max(0, (value / max) * 100));
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  {
    value,
    max = 100,
    variant = "linear",
    size = "md",
    tone = "primary",
    animated = true,
    showLabel = false,
    label,
    ariaLabel,
    valueText,
    completeAccent = false,
    className
  },
  ref
) {
  // Animate from 0 → target so the fill grows on mount when `animated`.
  const target = clampPct(value, max);
  const [display, setDisplay] = useState(animated ? 0 : target);

  useEffect(() => {
    if (!animated) {
      setDisplay(target);
      return;
    }
    const id = requestAnimationFrame(() => setDisplay(target));
    return () => cancelAnimationFrame(id);
  }, [target, animated]);

  const pct = Math.round(target);
  const isComplete = value >= max && max > 0;
  const autoLabel = label ?? `${pct}%`;

  if (variant === "circular") {
    const { box, stroke, text } = circularDims[size];
    const r = (box - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (display / 100) * c;

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuetext={valueText}
        aria-label={ariaLabel}
        className={cn("relative inline-grid place-items-center", className)}
        style={{ width: box, height: box }}
      >
        <svg width={box} height={box} className="-rotate-90">
          <circle
            cx={box / 2}
            cy={box / 2}
            r={r}
            fill="none"
            strokeWidth={stroke}
            className="text-surface-2"
            stroke="currentColor"
          />
          <circle
            cx={box / 2}
            cy={box / 2}
            r={r}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            className={cn(
              ringStroke[tone],
              animated && "transition-[stroke-dashoffset] duration-500 ease-out"
            )}
            stroke="currentColor"
          />
        </svg>
        {showLabel && (
          <span
            className={cn(
              "tabular absolute inset-0 grid place-items-center font-bold tracking-[-0.02em] text-foreground",
              text
            )}
          >
            {completeAccent && isComplete ? (
              <Check className={cn("text-success", size === "sm" ? "h-5 w-5" : "h-7 w-7")} aria-hidden />
            ) : (
              autoLabel
            )}
          </span>
        )}
      </div>
    );
  }

  // Linear
  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="mb-1.5 flex items-center justify-between gap-3">
          <span className="text-[13px] font-semibold text-ink-2">{label ?? "Progress"}</span>
          <span className="tabular inline-flex items-center gap-1 text-[13px] font-bold text-foreground">
            {completeAccent && isComplete && <Check className="h-3.5 w-3.5 text-success" aria-hidden />}
            {pct}%
          </span>
        </div>
      )}
      <ProgressPrimitive.Root
        ref={ref}
        value={Math.round(target)}
        max={100}
        aria-label={ariaLabel ?? (showLabel ? undefined : "Progress")}
        aria-valuetext={valueText}
        className={cn("relative w-full overflow-hidden rounded-full bg-surface-2", linearTrack[size])}
      >
        <ProgressPrimitive.Indicator
          className={cn(barTone({ tone, animated }))}
          style={{ transform: `translateX(-${100 - display}%)` }}
        />
      </ProgressPrimitive.Root>
    </div>
  );
});

export default Progress;
