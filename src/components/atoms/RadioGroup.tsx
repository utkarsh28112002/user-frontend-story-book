import {
  ComponentPropsWithoutRef,
  forwardRef,
  ReactNode,
  useId
} from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@/lib/utils";

/**
 * RadioGroup — the single-choice atom used across enquiry forms, filters and the
 * admission wizard (age-group, board, budget). Built on Radix so it is a proper
 * roving-tabindex radio group: arrow keys move between options, only the group is
 * a tab-stop, and each item exposes `aria-checked` with a visible brand-blue focus
 * ring. Supports `vertical` (default) and `horizontal` layouts.
 *
 * You can either pass a declarative `options` array, or compose `RadioGroupItem`
 * children directly for full control.
 */

export interface RadioOption {
  /** Value emitted via `onValueChange` when this option is selected. */
  value: string;
  /** Primary label rendered beside the dot and wired up via `htmlFor`. */
  label: ReactNode;
  /** Secondary helper line under the label. */
  description?: ReactNode;
  /** Disable this single option. */
  disabled?: boolean;
}

export interface RadioGroupProps
  extends ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> {
  /** Declarative options; omit and pass children to compose manually. */
  options?: RadioOption[];
  /** Layout direction of the options. */
  orientation?: "vertical" | "horizontal";
  /** Size of the dot: sm 16px, md 20px (default). */
  sizeVariant?: "sm" | "md";
}

export const RadioGroup = forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  RadioGroupProps
>(function RadioGroup(
  { className, options, orientation = "vertical", sizeVariant = "md", children, ...props },
  ref
) {
  return (
    <RadioGroupPrimitive.Root
      ref={ref}
      orientation={orientation}
      className={cn(
        "flex",
        orientation === "horizontal" ? "flex-row flex-wrap gap-6" : "flex-col gap-3",
        className
      )}
      {...props}
    >
      {options
        ? options.map((opt) => (
            <RadioGroupItem
              key={opt.value}
              value={opt.value}
              label={opt.label}
              description={opt.description}
              disabled={opt.disabled}
              sizeVariant={sizeVariant}
            />
          ))
        : children}
    </RadioGroupPrimitive.Root>
  );
});

export interface RadioGroupItemProps
  extends Omit<ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>, "children"> {
  /** Text label rendered beside the dot and wired up via `htmlFor`. */
  label?: ReactNode;
  /** Secondary helper line under the label. */
  description?: ReactNode;
  /** Size of the dot: sm 16px, md 20px (default). */
  sizeVariant?: "sm" | "md";
}

const dotSize = { sm: "h-4 w-4", md: "h-5 w-5" } as const;
const innerSize = { sm: "h-2 w-2", md: "h-2.5 w-2.5" } as const;

export const RadioGroupItem = forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(function RadioGroupItem(
  { className, label, description, sizeVariant = "md", id, disabled, ...props },
  ref
) {
  const autoId = useId();
  const itemId = id ?? autoId;
  const descId = description ? `${itemId}-desc` : undefined;

  const dot = (
    <RadioGroupPrimitive.Item
      ref={ref}
      id={itemId}
      disabled={disabled}
      aria-describedby={descId}
      className={cn(
        "peer aspect-square shrink-0 rounded-full border-2 border-input bg-card outline-none transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "hover:border-ink-3",
        "data-[state=checked]:border-primary",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-input",
        dotSize[sizeVariant],
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex h-full w-full items-center justify-center">
        <span className={cn("rounded-full bg-primary", innerSize[sizeVariant])} aria-hidden />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );

  if (!label && !description) return dot;

  return (
    <div className={cn("flex items-start gap-3", disabled && "opacity-60")}>
      <span className="mt-0.5">{dot}</span>
      <div className="min-w-0">
        {label && (
          <label
            htmlFor={itemId}
            className={cn(
              "block text-[15px] font-semibold leading-snug text-foreground",
              disabled ? "cursor-not-allowed" : "cursor-pointer"
            )}
          >
            {label}
          </label>
        )}
        {description && (
          <p id={descId} className="mt-1 text-[13px] leading-snug text-ink-3">
            {description}
          </p>
        )}
      </div>
    </div>
  );
});

export default RadioGroup;
