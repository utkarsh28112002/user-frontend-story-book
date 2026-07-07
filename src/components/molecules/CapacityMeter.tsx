import { forwardRef, useId, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * CapacityMeter — a segmented / stacked horizontal meter that shows how a fixed
 * capacity (a budget, a cap, a quota) is split across labelled segments, with a
 * value legend underneath. Built for the Super Schools Fee / Tax-savings
 * calculators, where the ₹1,50,000 Section-80C limit is shown filling up with
 * "Tuition", "Other 80C" and "Unused" room.
 *
 * The remaining capacity is drawn as an implicit track colour, so callers only
 * pass the *used* segments. When nothing is used (or the meter is `inactive`,
 * e.g. the new tax regime has no 80C benefit) the fills swap to a muted grey —
 * the "zero-state colour swap".
 */

/** Semantic colour for a meter segment (maps to a design-token fill + legend dot). */
export type MeterColor =
  | "success"
  | "primary"
  | "primary-soft"
  | "warning"
  | "destructive";

const FILL_CLASS: Record<MeterColor, string> = {
  success: "bg-success",
  primary: "bg-primary",
  "primary-soft": "bg-primary/55",
  warning: "bg-warning",
  destructive: "bg-destructive"
};

const DOT_CLASS: Record<MeterColor, string> = {
  success: "bg-success",
  primary: "bg-primary",
  "primary-soft": "bg-primary/55",
  warning: "bg-warning",
  destructive: "bg-destructive"
};

export interface MeterSegment {
  /** Legend label, e.g. "Tuition". */
  label: string;
  /** Absolute value consumed by this segment (same unit as `total`). */
  value: number;
  /** Semantic fill colour. Defaults to `primary` if omitted. */
  color?: MeterColor;
}

export interface CapacityMeterProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Small caps heading above the bar, e.g. "How your ₹1.5L 80C limit is used". */
  title?: string;
  /** Total capacity the bar represents (the denominator). */
  total: number;
  /** Used segments, drawn left-to-right in order. */
  segments: MeterSegment[];
  /** Render the leftover capacity as an "Unused" legend entry. */
  showUnused?: boolean;
  /** Label for the leftover-capacity legend entry. */
  unusedLabel?: string;
  /** Show the used-percentage on the right of the heading. */
  showPercent?: boolean;
  /**
   * Force the muted zero-state: all fills grey, percent dimmed. Use when the
   * meter is not applicable (e.g. no 80C under the new regime). Also triggered
   * automatically when nothing is used.
   */
  inactive?: boolean;
  /** Optional callout rendered under the legend (e.g. the new-regime heads-up). */
  note?: React.ReactNode;
  /** Formats segment/legend values. Defaults to Indian-rupee grouping. */
  formatValue?: (value: number) => string;
  /** Bar thickness. */
  size?: "sm" | "md";
}

/** Indian-rupee grouping, no decimals — e.g. 150000 → "₹1,50,000". */
function formatINR(value: number): string {
  return "₹" + Math.round(value).toLocaleString("en-IN");
}

export const CapacityMeter = forwardRef<HTMLDivElement, CapacityMeterProps>(
  function CapacityMeter(
    {
      title,
      total,
      segments,
      showUnused = true,
      unusedLabel = "Unused",
      showPercent = true,
      inactive = false,
      note,
      formatValue = formatINR,
      size = "md",
      className,
      ...props
    },
    ref
  ) {
    const labelId = useId();
    const safeTotal = total > 0 ? total : 0;
    const used = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0);
    const cappedUsed = Math.min(used, safeTotal);
    const freeRoom = Math.max(0, safeTotal - cappedUsed);
    const pct = safeTotal > 0 ? Math.round((cappedUsed / safeTotal) * 100) : 0;

    // Zero-state colour swap: no capacity used, or explicitly inactive.
    const isZero = inactive || cappedUsed <= 0;

    const barHeight = size === "sm" ? "h-3" : "h-3.5";

    return (
      <div
        ref={ref}
        className={cn("w-full", className)}
        {...props}
      >
        {(title || showPercent) && (
          <div className="mb-2.5 flex items-center justify-between gap-3">
            {title && (
              <span
                id={labelId}
                className="text-[11px] font-bold uppercase tracking-[0.05em] text-ink-3"
              >
                {title}
              </span>
            )}
            {showPercent && (
              <span
                className={cn(
                  "tabular text-[11px] font-bold uppercase tracking-[0.05em]",
                  isZero ? "text-ink-4" : "text-primary"
                )}
              >
                {pct}% used
              </span>
            )}
          </div>
        )}

        <div
          role="meter"
          aria-labelledby={title ? labelId : undefined}
          aria-label={title ? undefined : "Capacity used"}
          aria-valuemin={0}
          aria-valuemax={safeTotal}
          aria-valuenow={cappedUsed}
          aria-valuetext={`${formatValue(cappedUsed)} of ${formatValue(safeTotal)} used`}
          className={cn(
            "flex w-full overflow-hidden rounded-full border border-line bg-surface-2",
            barHeight
          )}
        >
          {safeTotal > 0 &&
            segments.map((seg, i) => {
              const w = (Math.min(Math.max(0, seg.value), safeTotal) / safeTotal) * 100;
              return (
                <div
                  key={`${seg.label}-${i}`}
                  className={cn(
                    "h-full transition-[width] duration-500 ease-out",
                    isZero ? "bg-ink-4/40" : FILL_CLASS[seg.color ?? "primary"]
                  )}
                  style={{ width: `${w}%` }}
                />
              );
            })}
        </div>

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2" aria-label="Legend">
          {segments.map((seg, i) => (
            <li
              key={`${seg.label}-${i}`}
              className="inline-flex items-center gap-2 text-[12px] text-ink-2"
            >
              <span
                aria-hidden
                className={cn(
                  "h-2.5 w-2.5 flex-shrink-0 rounded-[3px]",
                  isZero ? "bg-ink-4/40" : DOT_CLASS[seg.color ?? "primary"]
                )}
              />
              {seg.label}{" "}
              <b className="tabular font-bold text-foreground">
                {formatValue(seg.value)}
              </b>
            </li>
          ))}
          {showUnused && (
            <li className="inline-flex items-center gap-2 text-[12px] text-ink-2">
              <span
                aria-hidden
                className="h-2.5 w-2.5 flex-shrink-0 rounded-[3px] border border-line bg-surface-2"
              />
              {unusedLabel}{" "}
              <b className="tabular font-bold text-foreground">
                {formatValue(freeRoom)}
              </b>
            </li>
          )}
        </ul>

        {note && (
          <div
            role="note"
            className="mt-3 rounded-md border border-warning/25 bg-warning/10 px-3.5 py-3 text-[12.5px] leading-relaxed text-ink-2"
          >
            {note}
          </div>
        )}
      </div>
    );
  }
);

export default CapacityMeter;
