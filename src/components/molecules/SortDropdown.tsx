import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ForwardedRef,
  type HTMLAttributes,
  type MutableRefObject
} from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * SortDropdown — the listing-page result header (`.rhead`) of the Super Schools
 * user side. It pairs a live result count on the left ("42 schools") with a
 * bordered sort pill on the right (`.rhead__sort`) that opens a single-select
 * menu of sort orders (`.sortmenu`) — radio-style, with a checkmark on the
 * active option.
 *
 * The menu is hand-rolled on `useState` with correct overlay behaviour:
 * `role="menu"` + `role="menuitemradio"` items, `aria-haspopup` / `aria-expanded`
 * on the trigger, dismiss on `Escape` / outside-click, and focus returned to the
 * trigger on close. It is fully **controlled** — pass `value` + `onChange`.
 *
 * ```tsx
 * <SortDropdown count={42} value={sort} onChange={setSort} />
 * ```
 */

/** A single sort order shown in the menu. */
export interface SortOption {
  /** Human-readable label rendered in the menu and (when active) the pill. */
  label: string;
  /** Stable machine value passed to `onChange`. */
  value: string;
}

/**
 * The exact sort orders used on the preschool listing page, in display order.
 * The first entry is the product default ("Admissions open + nearest").
 */
export const SORT_OPTIONS: readonly SortOption[] = [
  { label: "Admissions open + nearest", value: "admissions-nearest" },
  { label: "Nearest", value: "nearest" },
  { label: "Fees: low to high", value: "fees-asc" },
  { label: "Fees: high to low", value: "fees-desc" },
  { label: "Admissions open first", value: "admissions-first" }
];

export interface SortDropdownProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Number of results — rendered as `{count} {countNoun}` on the left. */
  count: number;
  /** Currently selected sort value (controlled). */
  value: string;
  /** Called with the chosen sort value; the menu closes on select. */
  onChange: (value: string) => void;
  /** Sort orders to offer. @default SORT_OPTIONS */
  options?: readonly SortOption[];
  /** Noun after the count. @default "schools" */
  countNoun?: string;
  /** Accessible label for the sort trigger + menu. @default "Sort schools" */
  ariaLabel?: string;
}

/**
 * SortDropdown — result-count header + accessible single-select sort menu.
 * Controlled via `value` / `onChange`.
 */
export const SortDropdown = forwardRef<HTMLDivElement, SortDropdownProps>(
  function SortDropdown(
    {
      count,
      value,
      onChange,
      options = SORT_OPTIONS,
      countNoun = "schools",
      ariaLabel = "Sort schools",
      className,
      ...props
    },
    ref
  ) {
    const [open, setOpen] = useState(false);
    const wrapRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const menuId = useId();

    const active = options.find((o) => o.value === value) ?? options[0];

    const close = useCallback((returnFocus: boolean) => {
      setOpen(false);
      if (returnFocus) triggerRef.current?.focus();
    }, []);

    useEffect(() => {
      if (!open) return;
      function onPointerDown(event: PointerEvent) {
        if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
      }
      function onKeyDown(event: KeyboardEvent) {
        if (event.key === "Escape") {
          event.stopPropagation();
          close(true);
        }
      }
      document.addEventListener("pointerdown", onPointerDown);
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("pointerdown", onPointerDown);
        document.removeEventListener("keydown", onKeyDown);
      };
    }, [open, close]);

    return (
      <div
        ref={mergeRefs(ref, wrapRef)}
        className={cn("flex items-center justify-between gap-3", className)}
        {...props}
      >
        <p
          role="status"
          aria-live="polite"
          className="min-w-0 truncate text-[20px] font-extrabold leading-7 text-ink-3"
        >
          <b className="font-extrabold text-primary">{count}</b> {countNoun}
        </p>

        <div className="relative shrink-0">
          <button
            ref={triggerRef}
            type="button"
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={open ? menuId : undefined}
            aria-label={ariaLabel}
            onClick={() => setOpen((o) => !o)}
            className={cn(
              "inline-flex h-[38px] items-center gap-2.5 whitespace-nowrap rounded-full border bg-card pl-[15px] pr-3.5 text-sm font-semibold text-ink outline-none transition-colors",
              "hover:border-primary/30 hover:bg-accent",
              "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
              open ? "border-primary bg-accent" : "border-line"
            )}
          >
            <span>Sort: {active.label}</span>
            <ChevronDown
              aria-hidden
              className={cn(
                "h-3 w-3 text-ink-3 transition-transform",
                open && "rotate-180 text-primary"
              )}
            />
          </button>

          {open && (
            <div
              id={menuId}
              role="menu"
              aria-label={ariaLabel}
              className="absolute right-0 top-[calc(100%+6px)] z-50 flex min-w-[232px] flex-col gap-0.5 rounded-md border border-line bg-card p-1.5 shadow-ds-lg"
            >
              {options.map((option) => {
                const selected = option.value === active.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    onClick={() => {
                      onChange(option.value);
                      close(true);
                    }}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-[6px] px-3 py-2 text-left text-sm outline-none transition-colors",
                      "hover:bg-accent hover:text-primary",
                      "focus-visible:bg-accent focus-visible:text-primary",
                      selected ? "bg-accent font-semibold text-primary" : "text-ink-2"
                    )}
                  >
                    <span>{option.label}</span>
                    {selected && <Check className="h-4 w-4 shrink-0" aria-hidden />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }
);

/** Merge a forwarded ref with a local ref without extra deps. */
function mergeRefs<T>(
  forwarded: ForwardedRef<T>,
  local: MutableRefObject<T | null>
) {
  return (node: T | null) => {
    local.current = node;
    if (typeof forwarded === "function") forwarded(node);
    else if (forwarded) forwarded.current = node;
  };
}

export default SortDropdown;
