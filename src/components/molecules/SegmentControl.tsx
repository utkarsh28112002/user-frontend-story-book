import {
  forwardRef,
  useCallback,
  useId,
  useRef,
  type KeyboardEvent,
  type ReactNode
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * SegmentControl — a compact, pill-shaped segmented toggle used across the
 * Super Schools user side to switch between mutually-exclusive views such as
 * **List / Map** on the preschool listing page, or **Weekly / Monthly** fee
 * breakdowns. A single white indicator slides beneath the active segment
 * (brand-tinted text) over the muted track, giving the familiar iOS-style feel.
 *
 * Behaviour:
 * - **Controlled** — supply `value` + `onValueChange`.
 * - **Sliding indicator** — equal-width segments let a single CSS-transformed
 *   pill glide to the active option (respects `prefers-reduced-motion` via the
 *   `transition-transform` utility being GPU-cheap; no JS measurement needed).
 * - **Keyboard** — the group is a `radiogroup` with a roving tabindex: arrow
 *   keys move (and select) between enabled segments, `Home`/`End` jump to the
 *   first/last. Disabled segments are skipped.
 */
const trackVariants = cva(
  "relative isolate grid auto-cols-fr grid-flow-col rounded-full bg-surface-2 p-1 shadow-ds-xs",
  {
    variants: {
      size: { sm: "h-9", md: "h-11" },
      fullWidth: { true: "w-full", false: "w-max" }
    },
    defaultVariants: { size: "md", fullWidth: false }
  }
);

const segmentVariants = cva(
  "relative z-10 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold outline-none transition-colors cursor-pointer select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-checked:text-primary text-ink-3 hover:text-foreground aria-checked:hover:text-primary",
  {
    variants: {
      size: { sm: "px-3.5 text-[13px]", md: "px-5 text-sm" }
    },
    defaultVariants: { size: "md" }
  }
);

/** A single toggle segment. */
export interface SegmentOption {
  /** Stable value reported through `onValueChange`. */
  value: string;
  /** Visible label. */
  label: ReactNode;
  /** Optional leading icon (e.g. a lucide glyph). */
  icon?: ReactNode;
  /** Disable just this segment. */
  disabled?: boolean;
}

export interface SegmentControlProps
  extends VariantProps<typeof trackVariants> {
  /** Segments to render, in order (2+ recommended). */
  options: SegmentOption[];
  /** The currently-selected value (controlled). */
  value: string;
  /** Called with the new value when a segment is chosen. */
  onValueChange: (value: string) => void;
  /** Accessible name for the group (required for the icon-forward variant). */
  "aria-label"?: string;
  /** Extra classes for the outer track. */
  className?: string;
}

/**
 * A controlled segmented toggle with a sliding active indicator and full
 * keyboard support. Composes no other component — it is a self-contained
 * `radiogroup` built from native `<button>`s.
 */
export const SegmentControl = forwardRef<HTMLDivElement, SegmentControlProps>(
  function SegmentControl(
    { options, value, onValueChange, size, fullWidth, className, ...groupProps },
    ref
  ) {
    const uid = useId();
    const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const activeIndex = Math.max(
      0,
      options.findIndex((o) => o.value === value)
    );
    const count = options.length || 1;

    const focusSelect = useCallback(
      (index: number) => {
        const opt = options[index];
        if (!opt || opt.disabled) return;
        btnRefs.current[index]?.focus();
        onValueChange(opt.value);
      },
      [options, onValueChange]
    );

    const step = useCallback(
      (from: number, dir: 1 | -1) => {
        for (let i = 1; i <= count; i++) {
          const next = (from + dir * i + count) % count;
          if (!options[next]?.disabled) {
            focusSelect(next);
            return;
          }
        }
      },
      [count, options, focusSelect]
    );

    const onKeyDown = useCallback(
      (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
        switch (e.key) {
          case "ArrowRight":
          case "ArrowDown":
            e.preventDefault();
            step(index, 1);
            break;
          case "ArrowLeft":
          case "ArrowUp":
            e.preventDefault();
            step(index, -1);
            break;
          case "Home":
            e.preventDefault();
            step(-1, 1);
            break;
          case "End":
            e.preventDefault();
            step(0, -1);
            break;
          default:
            break;
        }
      },
      [step]
    );

    return (
      <div
        ref={ref}
        role="radiogroup"
        className={cn(trackVariants({ size, fullWidth }), className)}
        {...groupProps}
      >
        {/* Sliding active indicator: one segment wide, translated by its own width. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-1 left-1 z-0 rounded-full bg-card shadow-ds-sm transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{
            width: `calc((100% - 0.5rem) / ${count})`,
            transform: `translateX(${activeIndex * 100}%)`
          }}
        />
        {options.map((opt, i) => {
          const checked = opt.value === value;
          return (
            <button
              key={opt.value}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              type="button"
              role="radio"
              id={`${uid}-${opt.value}`}
              aria-checked={checked}
              tabIndex={checked || (activeIndex < 0 && i === 0) ? 0 : -1}
              disabled={opt.disabled}
              onClick={() => !opt.disabled && onValueChange(opt.value)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(segmentVariants({ size }))}
            >
              {opt.icon}
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  }
);

export default SegmentControl;
