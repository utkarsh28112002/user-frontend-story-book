import { ComponentPropsWithoutRef, forwardRef, ReactNode, useId } from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Checkbox — the selectable atom used across enquiry forms, filters and the
 * preschool visit-checklist builder. Built on Radix so it is fully keyboard
 * operable, exposes `aria-checked` (including the `mixed` / indeterminate state),
 * and carries a visible brand-blue focus ring. Ships with an optional associated
 * label + description block so the whole row is clickable.
 *
 * `checked` accepts `boolean | "indeterminate"` — pass `"indeterminate"` for a
 * parent "select all" control whose children are partially selected.
 */
export interface CheckboxProps
  extends Omit<ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, "children"> {
  /** Text label rendered beside the box and wired up via `htmlFor`. */
  label?: ReactNode;
  /** Secondary helper line under the label (e.g. why the question matters). */
  description?: ReactNode;
  /** Size of the box: sm 18px, md 20px (default). */
  sizeVariant?: "sm" | "md";
}

const boxSize = { sm: "h-[18px] w-[18px]", md: "h-5 w-5" } as const;
const iconSize = { sm: "h-3 w-3", md: "h-3.5 w-3.5" } as const;

export const Checkbox = forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(function Checkbox(
  { className, label, description, sizeVariant = "md", id, disabled, ...props },
  ref
) {
  const autoId = useId();
  const boxId = id ?? autoId;
  const descId = description ? `${boxId}-desc` : undefined;

  const box = (
    <CheckboxPrimitive.Root
      ref={ref}
      id={boxId}
      disabled={disabled}
      aria-describedby={descId}
      className={cn(
        "peer shrink-0 rounded-[6px] border-2 border-input bg-card outline-none transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "hover:border-ink-3",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary",
        "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-input",
        boxSize[sizeVariant],
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-primary-foreground">
        {props.checked === "indeterminate" ? (
          <Minus className={cn(iconSize[sizeVariant], "stroke-[3]")} aria-hidden />
        ) : (
          <Check className={cn(iconSize[sizeVariant], "stroke-[3]")} aria-hidden />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );

  if (!label && !description) return box;

  return (
    <div className={cn("flex items-start gap-3", disabled && "opacity-60")}>
      <span className="mt-0.5">{box}</span>
      <div className="min-w-0">
        {label && (
          <label
            htmlFor={boxId}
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

export default Checkbox;
