import { forwardRef } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { IconButton } from "@/components/atoms/IconButton";
import { cn } from "@/lib/utils";

/**
 * CompareTray — the sticky bottom compare tray for the preschool listing page.
 * Mirrors `.ctray` in the listing markup: a pill-shaped bar pinned to the bottom
 * that surfaces the parent's shortlist ("N of 3 selected"), removable school
 * chips, a primary **Compare** action (enabled once two schools are picked) and
 * a **Clear** shortcut.
 *
 * The tray is fully controlled: it renders whatever `items` it is given (capped
 * at {@link COMPARE_MAX}) and delegates every mutation to `onRemove`, `onClear`
 * and `onCompare`. With zero items it collapses to nothing (empty state), so the
 * host page can mount it unconditionally.
 */

/** Hard cap on how many schools can be compared at once (matches the listing UI). */
export const COMPARE_MAX = 3;

/** A single shortlisted school shown as a chip. */
export interface CompareItem {
  /** Stable identity used as the React key and passed back to `onRemove`. */
  id: string;
  /** School name rendered in the chip (truncated when long). */
  name: string;
}

export interface CompareTrayProps {
  /** The currently shortlisted schools. Rendered in order; extras beyond {@link COMPARE_MAX} are ignored. */
  items: CompareItem[];
  /** Remove one school from the shortlist (fired by a chip's ✕). */
  onRemove: (id: string) => void;
  /** Empty the entire shortlist. */
  onClear: () => void;
  /** Proceed to the comparison view. Only reachable with ≥ 2 schools selected. */
  onCompare: (ids: string[]) => void;
  /**
   * Positioning. `fixed` (default) pins to the viewport for production; `absolute`
   * pins to the nearest positioned ancestor so it can be previewed inside a
   * bounded container (used by Storybook).
   */
  position?: "fixed" | "absolute";
  /** Minimum schools required before **Compare** enables. */
  minToCompare?: number;
  /** Optional accessible name override for the region. */
  "aria-label"?: string;
  className?: string;
}

/** Minimum shortlist size before a comparison is meaningful. */
const COMPARE_MIN = 2;

export const CompareTray = forwardRef<HTMLElement, CompareTrayProps>(function CompareTray(
  {
    items,
    onRemove,
    onClear,
    onCompare,
    position = "fixed",
    minToCompare = COMPARE_MIN,
    className,
    "aria-label": ariaLabel = "Compare schools"
  },
  ref
) {
  // Empty state — collapse entirely so nothing occludes the listing.
  if (items.length === 0) return null;

  const capped = items.slice(0, COMPARE_MAX);
  const count = capped.length;
  const isFull = count >= COMPARE_MAX;
  const canCompare = count >= minToCompare;

  return (
    <section
      ref={ref}
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "inset-x-3 bottom-4 z-50 mx-auto w-auto max-w-[880px] rounded-xl border border-line bg-card shadow-ds-lg",
        "pb-[env(safe-area-inset-bottom)]",
        position === "fixed" ? "fixed" : "absolute",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-2.5 px-4 py-3">
        {/* Count */}
        <p className="shrink-0 text-[13px] text-ink-3" role="status" aria-live="polite">
          <strong className="font-bold text-primary tabular">{count}</strong> of {COMPARE_MAX}{" "}
          selected
        </p>

        {/* Chips */}
        <ul className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
          {capped.map((item) => (
            <li
              key={item.id}
              className="inline-flex max-w-[220px] items-center gap-1 rounded-full bg-accent py-1 pl-3 pr-1 text-xs font-semibold text-primary"
            >
              <span className="min-w-0 truncate">{item.name}</span>
              <IconButton
                variant="ghost"
                size="sm"
                shape="circle"
                aria-label={`Remove ${item.name}`}
                icon={<X />}
                onClick={() => onRemove(item.id)}
                className="h-[18px] w-[18px] text-primary hover:bg-blue-100 hover:text-primary"
              />
            </li>
          ))}
        </ul>

        {/* Max-reached hint */}
        {isFull ? (
          <span className="shrink-0 text-[11px] font-medium text-ink-4">Max {COMPARE_MAX} reached</span>
        ) : null}

        {/* Clear */}
        <Button variant="ghost" size="sm" onClick={onClear} className="shrink-0">
          Clear
        </Button>

        {/* Compare */}
        <Button
          variant="primary"
          size="sm"
          disabled={!canCompare}
          aria-label={
            canCompare ? undefined : `Select at least ${minToCompare} schools to compare`
          }
          onClick={() => onCompare(capped.map((i) => i.id))}
          className="shrink-0 rounded-full px-5"
        >
          Compare
        </Button>
      </div>
    </section>
  );
});

export default CompareTray;
