import {
  forwardRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * FilterChip — the interactive filter control that lines the Super Schools
 * preschool listing header. Three shapes share one chip:
 *
 * - **Toggle chip** — an instant on/off facet (Daycare, Transport). Reports its
 *   state through `aria-pressed` and fires `onToggle`.
 * - **Dropdown chip** — opens a facet panel (Program/Age, Budget, Food
 *   Arrangement); set `hasDropdown` to render the trailing chevron.
 * - **Primary chip** — the aggregate "All filters" entry, brand-tinted via
 *   `variant="primary"`, usually carrying a `count` of applied filters.
 *
 * A `count` renders a small inline badge (seat/facet counts). The chip is a real
 * `<button>`, so `disabled` and keyboard focus come for free. Compose a scrollable
 * row of chips with the `FilterChipBar` wrapper.
 */
const filterChipVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 rounded-full border font-medium leading-none whitespace-nowrap transition-colors outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border-line bg-card text-ink-2 hover:bg-surface-2 hover:text-foreground aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-accent-foreground aria-pressed:font-semibold",
        primary:
          "border-primary bg-primary text-primary-foreground hover:bg-blue-700"
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-3.5 text-[13px]"
      }
    },
    defaultVariants: { variant: "default", size: "md" }
  }
);

export interface FilterChipProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "onToggle">,
    VariantProps<typeof filterChipVariants> {
  /** Visible chip label (e.g. "Program/Age", "Daycare"). */
  label: ReactNode;
  /** Optional leading icon (a lucide glyph). */
  icon?: ReactNode;
  /** Applied / result count rendered as a trailing badge. */
  count?: number;
  /** Selected (pressed) state; drives `aria-pressed` and the active styling. */
  active?: boolean;
  /** Renders a trailing chevron marking this as a facet-panel opener. */
  hasDropdown?: boolean;
  /** Fires on click/activation with the next intended active value. */
  onToggle?: (next: boolean) => void;
}

/**
 * A single filter chip. Controlled via `active` — pass `onToggle` to update the
 * owning filter state. Renders as a native `<button type="button">`.
 */
export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(
  function FilterChip(
    {
      className,
      label,
      icon,
      count,
      active = false,
      hasDropdown = false,
      variant,
      size,
      disabled,
      onToggle,
      type = "button",
      ...props
    },
    ref
  ) {
    const isPrimary = variant === "primary";
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        aria-pressed={isPrimary ? undefined : active}
        aria-haspopup={hasDropdown ? "menu" : undefined}
        className={cn(filterChipVariants({ variant, size }), className)}
        onClick={() => onToggle?.(!active)}
        {...props}
      >
        {icon}
        <span>{label}</span>
        {typeof count === "number" && (
          <span
            className={cn(
              "tabular ml-0.5 grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] font-semibold leading-none",
              isPrimary
                ? "bg-white/20 text-primary-foreground"
                : active
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-2 text-ink-2"
            )}
          >
            {count}
          </span>
        )}
        {hasDropdown && (
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", active && "rotate-180")}
            aria-hidden
          />
        )}
      </button>
    );
  }
);

export interface FilterChipBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name for the filter group. */
  "aria-label"?: string;
}

/**
 * FilterChipBar — a horizontally scrollable strip that houses a row of
 * `FilterChip`s, mirroring the listing-page header. Hides its scrollbar and
 * keeps chips on a single line; the caller supplies the chips (and any trailing
 * "Clear all" action) as children.
 */
export const FilterChipBar = forwardRef<HTMLDivElement, FilterChipBarProps>(
  function FilterChipBar({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        role="group"
        className={cn(
          "hide-scrollbar flex w-full items-center gap-2 overflow-x-auto",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

export { filterChipVariants };
