import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode
} from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * NumberInput — a numeric field with `−` / `+` stepper buttons, `min`/`max`
 * clamping and an optional currency `prefix` (e.g. `Rs`). Built for the
 * Super Schools `FeeCalculator`, where parents nudge annual tuition / 80C
 * figures up and down.
 *
 * It is fully controlled (`value` + `onValueChange`) but also works
 * uncontrolled via `defaultValue`. The visible text is kept as local string
 * state so a parent can clear the field while typing; the committed value is
 * always a clamped, rounded number.
 */
export interface NumberInputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "value" | "defaultValue" | "onChange" | "prefix" | "size" | "type"
  > {
  /** Controlled numeric value. Omit to run uncontrolled with `defaultValue`. */
  value?: number;
  /** Initial value when uncontrolled. */
  defaultValue?: number;
  /** Called with the clamped number on every change (typing or stepping). */
  onValueChange?: (value: number) => void;
  /** Lower bound (inclusive). Defaults to 0. */
  min?: number;
  /** Upper bound (inclusive). */
  max?: number;
  /** Increment applied by the stepper buttons and arrow keys. Defaults to 1. */
  step?: number;
  /** Leading adornment, typically a currency symbol like `Rs` or `₹`. */
  prefix?: ReactNode;
  /** Trailing adornment, e.g. a unit like `/ year`. */
  suffix?: ReactNode;
  /** Field label rendered above the control. */
  label?: string;
  /** Helper text shown under the field. */
  hint?: string;
  /** Error message — sets `aria-invalid`, red border and `role="alert"`. */
  error?: string;
  /** md = 46px (default), sm = 40px. */
  size?: "sm" | "md";
  /** Accessible label when no visible `label` is supplied. */
  "aria-label"?: string;
}

function clamp(n: number, min: number, max?: number): number {
  let out = n;
  if (out < min) out = min;
  if (max !== undefined && out > max) out = max;
  return out;
}

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  function NumberInput(
    {
      value,
      defaultValue,
      onValueChange,
      min = 0,
      max,
      step = 1,
      prefix,
      suffix,
      label,
      hint,
      error,
      size = "md",
      disabled,
      required,
      id,
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const isControlled = value !== undefined;

    // Internal numeric state (used when uncontrolled) + raw text for typing.
    const [internal, setInternal] = useState<number>(
      clamp(value ?? defaultValue ?? min, min, max)
    );
    const current = isControlled ? (value as number) : internal;

    const [text, setText] = useState<string>(String(current));

    // Keep the visible text in sync when the committed value changes externally
    // (e.g. a slider in FeeCalculator drives the same figure).
    useEffect(() => {
      setText(String(current));
    }, [current]);

    const commit = useCallback(
      (next: number) => {
        const clamped = clamp(next, min, max);
        if (!isControlled) setInternal(clamped);
        onValueChange?.(clamped);
        return clamped;
      },
      [isControlled, min, max, onValueChange]
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      setText(raw);
      if (raw === "" || raw === "-") return; // let the user clear / start typing
      const parsed = Number(raw);
      if (Number.isNaN(parsed)) return;
      commit(parsed);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      const parsed = Number(e.target.value);
      const clamped = commit(Number.isNaN(parsed) ? min : parsed);
      setText(String(clamped));
      props.onBlur?.(e);
    };

    const stepBy = (dir: 1 | -1) => {
      const clamped = commit(current + dir * step);
      setText(String(clamped));
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        stepBy(-1);
      }
      props.onKeyDown?.(e);
    };

    const atMin = current <= min;
    const atMax = max !== undefined && current >= max;

    const describedBy = error
      ? `${inputId}-err`
      : hint
        ? `${inputId}-hint`
        : undefined;

    const btnBase =
      "flex shrink-0 items-center justify-center text-ink-2 transition-colors outline-none hover:bg-surface-2 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-40";
    const btnSize = size === "md" ? "h-[46px] w-11" : "h-10 w-9";

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-[13px] font-semibold text-ink-2">
            {label}
            {required && <span className="text-destructive"> *</span>}
          </label>
        )}

        <div
          className={cn(
            "flex items-stretch overflow-hidden rounded-md border bg-card transition-colors",
            "focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/40",
            error ? "border-destructive" : "border-input",
            disabled && "opacity-60"
          )}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Decrease"
            disabled={disabled || atMin}
            onClick={() => stepBy(-1)}
            className={cn(btnBase, btnSize, "border-r border-input")}
          >
            <Minus className="h-4 w-4" aria-hidden />
          </button>

          <div className="flex flex-1 items-center gap-1 px-3">
            {prefix && (
              <span className="shrink-0 select-none text-[15px] font-semibold text-ink-3">
                {prefix}
              </span>
            )}
            <input
              ref={ref}
              id={inputId}
              type="text"
              inputMode="numeric"
              value={text}
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              disabled={disabled}
              required={required}
              aria-label={ariaLabel}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy}
              className={cn(
                "tabular w-full min-w-0 border-0 bg-transparent text-center font-semibold text-ink outline-none placeholder:text-ink-4 disabled:cursor-not-allowed",
                size === "md" ? "h-[46px] text-[15px]" : "h-10 text-sm"
              )}
              {...props}
            />
            {suffix && (
              <span className="shrink-0 select-none text-[13px] text-ink-3">{suffix}</span>
            )}
          </div>

          <button
            type="button"
            tabIndex={-1}
            aria-label="Increase"
            disabled={disabled || atMax}
            onClick={() => stepBy(1)}
            className={cn(btnBase, btnSize, "border-l border-input")}
          >
            <Plus className="h-4 w-4" aria-hidden />
          </button>
        </div>

        {error ? (
          <p id={`${inputId}-err`} role="alert" className="text-xs text-destructive">
            {error}
          </p>
        ) : hint ? (
          <p id={`${inputId}-hint`} className="text-xs text-ink-3">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

export default NumberInput;
