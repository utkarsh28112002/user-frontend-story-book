import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  ReactNode,
  useId
} from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Select — the dropdown atom used across enquiry forms and filters (city, board,
 * age group, class). Built on Radix Select so it is fully keyboard operable,
 * typeahead-searchable and screen-reader friendly, with a brand-blue focus ring.
 *
 * Ships with an optional label (required asterisk), hint and accessible error
 * message (`role="alert"` + `aria-invalid` + `aria-describedby`). Compose the
 * list with the re-exported `SelectItem` / `SelectGroup` / `SelectLabel` /
 * `SelectSeparator` primitives.
 */

/** A single option — pass `options` for the common flat-list case. */
export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<ComponentPropsWithoutRef<typeof SelectPrimitive.Root>, "children"> {
  /** Field label rendered above the trigger and wired via `htmlFor`. */
  label?: ReactNode;
  /** Placeholder shown when nothing is selected. */
  placeholder?: string;
  /** Accessible error message; turns the trigger red and sets `aria-invalid`. */
  error?: string;
  /** Helper line shown under the trigger when there is no error. */
  hint?: string;
  /** Marks the field required (asterisk + `aria-required`). */
  required?: boolean;
  /** Trigger height: md 46px (default), sm 40px. */
  sizeVariant?: "sm" | "md";
  /** Full-width trigger (default true). */
  fullWidth?: boolean;
  /** id for the trigger (auto-generated otherwise). */
  id?: string;
  /** Extra classes for the trigger. */
  className?: string;
  /** Convenience flat option list; ignored when `children` is provided. */
  options?: SelectOption[];
  /** Custom content (SelectItem/SelectGroup/…) — overrides `options`. */
  children?: ReactNode;
}

const triggerSize = { sm: "h-10 text-sm", md: "h-[46px] text-[15px]" } as const;

/**
 * SelectContent — the popover panel. Uses `position="popper"` so it anchors to
 * the trigger and matches its width.
 */
export const SelectContent = forwardRef<
  ElementRef<typeof SelectPrimitive.Content>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(function SelectContent({ className, children, position = "popper", ...props }, ref) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        ref={ref}
        position={position}
        className={cn(
          "relative z-50 max-h-72 min-w-[8rem] overflow-hidden rounded-md border border-line bg-card text-ink shadow-ds-lg",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=top]:-translate-y-1",
          className
        )}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="flex h-6 items-center justify-center text-ink-3">
          <ChevronUp className="h-4 w-4" aria-hidden />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport
          className={cn(
            "p-1",
            position === "popper" &&
              "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="flex h-6 items-center justify-center text-ink-3">
          <ChevronDown className="h-4 w-4" aria-hidden />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
});

/** SelectItem — a single option row with a check indicator when selected. */
export const SelectItem = forwardRef<
  ElementRef<typeof SelectPrimitive.Item>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(function SelectItem({ className, children, ...props }, ref) {
  return (
    <SelectPrimitive.Item
      ref={ref}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-[6px] py-2 pl-3 pr-8 text-[15px] text-ink outline-none",
        "focus:bg-accent focus:text-primary data-[highlighted]:bg-accent data-[highlighted]:text-primary",
        "data-[state=checked]:font-semibold data-[state=checked]:text-primary",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <span className="absolute right-3 flex h-3.5 w-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check className="h-4 w-4" aria-hidden />
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  );
});

/** SelectLabel — a non-selectable heading for a group of items. */
export const SelectLabel = forwardRef<
  ElementRef<typeof SelectPrimitive.Label>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(function SelectLabel({ className, ...props }, ref) {
  return (
    <SelectPrimitive.Label
      ref={ref}
      className={cn("px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-4", className)}
      {...props}
    />
  );
});

/** SelectSeparator — a divider between groups. */
export const SelectSeparator = forwardRef<
  ElementRef<typeof SelectPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(function SelectSeparator({ className, ...props }, ref) {
  return (
    <SelectPrimitive.Separator
      ref={ref}
      className={cn("-mx-1 my-1 h-px bg-line", className)}
      {...props}
    />
  );
});

export const SelectGroup = SelectPrimitive.Group;
export const SelectRoot = SelectPrimitive.Root;

/**
 * Select — the batteries-included field: label + Radix trigger + items list +
 * error/hint. Pass `options` for a simple flat list, or `children` (using the
 * exported `SelectItem`/`SelectGroup`/`SelectLabel`) for grouped/custom content.
 */
export const Select = forwardRef<
  ElementRef<typeof SelectPrimitive.Trigger>,
  SelectProps
>(function Select(
  {
    label,
    placeholder = "Select…",
    error,
    hint,
    required,
    sizeVariant = "md",
    fullWidth = true,
    id,
    className,
    options,
    children,
    disabled,
    ...rootProps
  },
  ref
) {
  const autoId = useId();
  const triggerId = id ?? autoId;
  const describedBy = error ? `${triggerId}-err` : hint ? `${triggerId}-hint` : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", fullWidth ? "w-full" : "w-fit")}>
      {label && (
        <label htmlFor={triggerId} className="text-[13px] font-semibold text-ink-2">
          {label}
          {required && <span className="text-destructive"> *</span>}
        </label>
      )}

      <SelectPrimitive.Root disabled={disabled} required={required} {...rootProps}>
        <SelectPrimitive.Trigger
          ref={ref}
          id={triggerId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          className={cn(
            "inline-flex items-center justify-between gap-2 rounded-md border bg-card px-3 text-ink outline-none transition-colors",
            "data-[placeholder]:text-ink-4",
            "focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/40",
            "disabled:cursor-not-allowed disabled:opacity-60",
            error ? "border-destructive" : "border-input",
            fullWidth ? "w-full" : "w-auto",
            triggerSize[sizeVariant],
            className
          )}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <SelectPrimitive.Icon asChild>
            <ChevronDown className="h-4 w-4 shrink-0 text-ink-3" aria-hidden />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>

        <SelectContent>
          {children ??
            options?.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </SelectItem>
            ))}
        </SelectContent>
      </SelectPrimitive.Root>

      {error ? (
        <p id={`${triggerId}-err`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={`${triggerId}-hint`} className="text-xs text-ink-3">
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export default Select;
