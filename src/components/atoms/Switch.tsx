import { ComponentPropsWithoutRef, forwardRef, ReactNode, useId } from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

/**
 * Switch — the on/off toggle atom used for instant-preference settings across the
 * Super Schools user side: notification opt-ins, "only show verified", WhatsApp
 * updates, compare-mode, and admin visibility toggles. Built on Radix so it is
 * fully keyboard operable (Space/Enter), exposes `role="switch"` + `aria-checked`,
 * and carries the brand-blue focus ring. When checked, the track fills brand blue.
 *
 * Ships with an optional associated label + description block so the entire row is
 * clickable and correctly wired via `htmlFor` / `aria-describedby`.
 */
export interface SwitchProps
  extends Omit<ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>, "children"> {
  /** Text label rendered beside the switch and wired up via `htmlFor`. */
  label?: ReactNode;
  /** Secondary helper line under the label. */
  description?: ReactNode;
  /** Track/thumb scale: sm (36×20) or md (44×24, default). */
  sizeVariant?: "sm" | "md";
  /** Place the label before the switch (e.g. settings rows). Default: label after. */
  labelPosition?: "left" | "right";
}

const trackSize = {
  sm: "h-5 w-9",
  md: "h-6 w-11"
} as const;

const thumbSize = {
  sm: "h-4 w-4 data-[state=checked]:translate-x-4",
  md: "h-5 w-5 data-[state=checked]:translate-x-5"
} as const;

export const Switch = forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(function Switch(
  { className, label, description, sizeVariant = "md", labelPosition = "right", id, disabled, ...props },
  ref
) {
  const autoId = useId();
  const switchId = id ?? autoId;
  const descId = description ? `${switchId}-desc` : undefined;

  const control = (
    <SwitchPrimitive.Root
      ref={ref}
      id={switchId}
      disabled={disabled}
      aria-describedby={descId}
      className={cn(
        "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent p-0.5 outline-none transition-colors",
        "bg-input",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "data-[state=checked]:bg-primary",
        "disabled:cursor-not-allowed disabled:opacity-50",
        trackSize[sizeVariant],
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "pointer-events-none block rounded-full bg-card shadow-ds-sm ring-0 transition-transform",
          "translate-x-0",
          thumbSize[sizeVariant]
        )}
      />
    </SwitchPrimitive.Root>
  );

  if (!label && !description) return control;

  const text = (
    <div className="min-w-0">
      {label && (
        <label
          htmlFor={switchId}
          className={cn(
            "block text-[15px] font-semibold leading-snug text-foreground",
            disabled ? "cursor-not-allowed" : "cursor-pointer"
          )}
        >
          {label}
        </label>
      )}
      {description && (
        <p id={descId} className="mt-0.5 text-[13px] leading-snug text-ink-3">
          {description}
        </p>
      )}
    </div>
  );

  return (
    <div
      className={cn(
        "flex items-center gap-3",
        labelPosition === "left" && "justify-between",
        disabled && "opacity-60"
      )}
    >
      {labelPosition === "left" ? (
        <>
          {text}
          <span className="mt-0.5 shrink-0">{control}</span>
        </>
      ) : (
        <>
          <span className="mt-0.5 shrink-0">{control}</span>
          {text}
        </>
      )}
    </div>
  );
});

export default Switch;
