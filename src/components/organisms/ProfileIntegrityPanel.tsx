import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  AlertCircle,
  CalendarClock,
  FileSearch,
  Lightbulb,
  ListChecks,
  Search,
  ShieldCheck,
  type LucideIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ProfileIntegrityPanel — a 4-cell data-transparency grid that tells parents where
 * a school profile's information came from, how fresh it is, what the page covers,
 * and what to double-check before deciding. Mirrors the `.profile-integrity` block
 * on the Super Schools preschool-detail pages and its three provenance variants:
 *
 * - **unclaimed** — compiled from public sources, nothing editor-checked (amber cue)
 * - **claimed**   — school-provided but not yet editor-checked (brand-blue cue)
 * - **verified**  — school-confirmed and editor-checked (teal/success cue)
 *
 * The `state` prop swaps both the copy and the accent so the trust level is legible
 * at a glance; colour is never the only signal — each cell keeps a text label.
 */

type IntegrityState = "unclaimed" | "claimed" | "verified";

const panelVariants = cva(
  "grid gap-2.5 rounded-xl border p-3.5",
  {
    variants: {
      state: {
        unclaimed: "border-warning/25 bg-warning/5",
        claimed: "border-primary/20 bg-accent",
        verified: "border-success/25 bg-success/5"
      },
      columns: {
        4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        2: "grid-cols-1 sm:grid-cols-2"
      }
    },
    defaultVariants: { state: "unclaimed", columns: 4 }
  }
);

const iconBadgeVariants = cva(
  "grid h-7 w-7 flex-shrink-0 place-items-center rounded-md [&_svg]:h-4 [&_svg]:w-4",
  {
    variants: {
      state: {
        unclaimed: "bg-warning/15 text-warning",
        claimed: "bg-primary/10 text-primary",
        verified: "bg-success/15 text-success"
      }
    },
    defaultVariants: { state: "unclaimed" }
  }
);

interface IntegrityCell {
  /** Uppercase key/label for the cell (e.g. `Data status`). */
  label: string;
  /** The provenance value/description shown beneath the label. */
  value: ReactNode;
  /** Leading icon for the cell. */
  icon: LucideIcon;
}

/** Per-state copy + iconography, grounded in the detail-page three variants. */
const stateCells: Record<IntegrityState, [IntegrityCell, IntegrityCell, IntegrityCell, IntegrityCell]> = {
  unclaimed: [
    { label: "Data status", value: "Compiled from public sources", icon: FileSearch },
    { label: "Last updated", value: "June 2026", icon: CalendarClock },
    { label: "What you'll find", value: "Fees, photos, ratings & reviews on this page", icon: Search },
    { label: "Before you decide", value: "Confirm fees, seats & safety with the school", icon: AlertCircle }
  ],
  claimed: [
    { label: "Data status", value: "School-provided · not editor-checked", icon: ShieldCheck },
    { label: "Last updated", value: "March 2026", icon: CalendarClock },
    { label: "What you'll find", value: "Fees, ratio, safety & transport labelled", icon: ListChecks },
    { label: "Before you decide", value: "Confirm fees and seat count with the school", icon: AlertCircle }
  ],
  verified: [
    { label: "Data status", value: "School-confirmed + editor-checked", icon: ShieldCheck },
    { label: "Last verified", value: "March 2026", icon: CalendarClock },
    { label: "What you'll find", value: "Fees, ratio, safety & transport labelled", icon: ListChecks },
    { label: "Before you decide", value: "Verify fees and seat count during visit", icon: Lightbulb }
  ]
};

/** Human-readable summary announced to assistive tech via `aria-label`. */
const stateAriaLabel: Record<IntegrityState, string> = {
  unclaimed: "Profile data summary",
  claimed: "Profile data summary",
  verified: "Profile verification summary"
};

export interface ProfileIntegrityPanelProps
  extends Omit<HTMLAttributes<HTMLElement>, "title">,
    Omit<VariantProps<typeof panelVariants>, "state"> {
  /** Provenance/trust level — swaps both copy and accent. */
  state?: IntegrityState;
  /**
   * Override the auto-generated cells (e.g. school-specific dates). When omitted,
   * the canonical copy for `state` is used.
   */
  cells?: [IntegrityCell, IntegrityCell, IntegrityCell, IntegrityCell];
}

export const ProfileIntegrityPanel = forwardRef<HTMLElement, ProfileIntegrityPanelProps>(
  function ProfileIntegrityPanel(
    { className, state = "unclaimed", columns, cells, "aria-label": ariaLabel, ...props },
    ref
  ) {
    const items = cells ?? stateCells[state];
    return (
      <section
        ref={ref}
        aria-label={ariaLabel ?? stateAriaLabel[state]}
        className={cn(panelVariants({ state, columns }), className)}
        {...props}
      >
        {items.map((cell) => {
          const Icon = cell.icon;
          return (
            <div
              key={cell.label}
              className="flex items-start gap-2.5 rounded-lg border border-line bg-card p-3 shadow-ds-xs"
            >
              <span className={iconBadgeVariants({ state })} aria-hidden>
                <Icon strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold uppercase leading-none tracking-[0.06em] text-ink-3">
                  {cell.label}
                </div>
                <div className="mt-1 text-[13.5px] font-bold leading-snug text-foreground">
                  {cell.value}
                </div>
              </div>
            </div>
          );
        })}
      </section>
    );
  }
);

export { panelVariants as profileIntegrityPanelVariants };
export default ProfileIntegrityPanel;
