import { HTMLAttributes, forwardRef, ReactNode, useId } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * DataField — the core label→value spec row repeated hundreds of times across the
 * preschool detail-page accordions (e.g. "Annual fee → ₹5,00,000", "Student:teacher
 * ratio → 12:1", "CCTV → Yes"). Mirrors the reference `.field / .lbl / .val` pattern.
 *
 * States:
 *  - `default` — neutral surface row.
 *  - `good`    — a positive/compliant fact: leading ✓ check + teal value emphasis.
 *  - `warn`    — a caution fact: amber tint on the whole row.
 *
 * Labels may carry inline provenance pills ('verified' / 'school-provided') that mark
 * where the datum came from, and an optional hint/help line sits under the value.
 */
const fieldVariants = cva("rounded-lg px-4 py-3.5 transition-colors", {
  variants: {
    state: {
      default: "bg-surface-2 hover:bg-line-2",
      good: "bg-surface-2 hover:bg-line-2",
      warn: "bg-amber-50"
    }
  },
  defaultVariants: { state: "default" }
});

const valueVariants = cva("text-sm font-semibold leading-snug", {
  variants: {
    state: {
      default: "text-ink",
      good: "text-success",
      warn: "text-amber"
    }
  },
  defaultVariants: { state: "default" }
});

export type DataFieldState = "default" | "good" | "warn";
export type ProvenanceSource = "verified" | "school-provided";

/** Inline provenance tag rendered next to a field label. */
function SourcePill({ source }: { source: ProvenanceSource }) {
  const isSchool = source === "school-provided";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wide align-middle",
        isSchool
          ? "bg-accent text-accent-foreground"
          : "border border-line bg-card text-ink-3"
      )}
    >
      {isSchool ? "school-provided" : "verified"}
    </span>
  );
}

export interface DataFieldProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof fieldVariants> {
  /** Spec-row label, e.g. "Annual fee range". */
  label: ReactNode;
  /** Spec-row value — a string ("₹4.5L – ₹6L") or richer node. */
  value: ReactNode;
  /** Visual state of the row. */
  state?: DataFieldState;
  /** Provenance pill(s) shown inline in the label. */
  provenance?: ProvenanceSource | ProvenanceSource[];
  /** Optional help / comparison line shown under the value. */
  hint?: ReactNode;
  /** Span the full width of a two-column field grid. */
  full?: boolean;
}

export const DataField = forwardRef<HTMLDivElement, DataFieldProps>(function DataField(
  { className, label, value, state = "default", provenance, hint, full, ...props },
  ref
) {
  const labelId = useId();
  const valueId = useId();
  const pills = provenance
    ? Array.isArray(provenance)
      ? provenance
      : [provenance]
    : [];

  return (
    <div
      ref={ref}
      role="group"
      aria-labelledby={labelId}
      className={cn(fieldVariants({ state }), full && "col-span-full", className)}
      {...props}
    >
      <div
        id={labelId}
        className="mb-1.5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-3"
      >
        <span>{label}</span>
        {pills.map((p) => (
          <SourcePill key={p} source={p} />
        ))}
      </div>
      <div id={valueId} className={cn(valueVariants({ state }))}>
        {state === "good" && (
          <Check className="mr-1 inline h-3.5 w-3.5 stroke-[3]" aria-hidden />
        )}
        {value}
      </div>
      {hint && <div className="mt-1 text-[11.5px] font-medium text-ink-3">{hint}</div>}
    </div>
  );
});

export { fieldVariants };
