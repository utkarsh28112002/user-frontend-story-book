import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent
} from "react";
import { cn } from "@/lib/utils";

/**
 * Slider — a single-value range slider atom for the Super Schools user-side design
 * system. Brand-blue (or success/teal) track fill and a 22px thumb with a following
 * value bubble, mirroring the tuition/80C sliders used in the fee & tax calculators.
 *
 * Built from scratch (no native `<input type=range>`) so the fill, thumb and bubble
 * are fully tokenised and the whole control is keyboard operable with a real
 * `role="slider"` thumb. Works controlled (`value` + `onValueChange`) or uncontrolled
 * (`defaultValue`).
 */
export interface SliderProps {
  /** Controlled value. Omit for uncontrolled use with `defaultValue`. */
  value?: number;
  /** Initial value when uncontrolled. */
  defaultValue?: number;
  /** Fired on every value change (drag / keyboard). */
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  /** Colour of the track fill + thumb. */
  variant?: "primary" | "success";
  /** When to show the value bubble above the thumb. */
  bubble?: "active" | "always" | "off";
  /** Formats the number shown in the bubble (e.g. `v => \`₹${v}\``). */
  formatValue?: (value: number) => string;
  /** Visible label rendered above the track. */
  label?: string;
  /** Accessible name when there's no visible `label`. */
  "aria-label"?: string;
  /** Small min/max scale rendered under the track. */
  scale?: { min: string; max: string; mid?: string };
  id?: string;
  className?: string;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function roundToStep(value: number, min: number, step: number) {
  if (step <= 0) return value;
  const steps = Math.round((value - min) / step);
  return min + steps * step;
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(function Slider(
  {
    value: controlledValue,
    defaultValue,
    onValueChange,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    variant = "primary",
    bubble = "active",
    formatValue,
    label,
    scale,
    id,
    className,
    ...aria
  },
  ref
) {
  const autoId = useId();
  const sliderId = id ?? autoId;
  const trackRef = useRef<HTMLDivElement>(null);

  const isControlled = controlledValue !== undefined;
  const [internal, setInternal] = useState(() =>
    clamp(defaultValue ?? controlledValue ?? min, min, max)
  );
  const value = clamp(isControlled ? (controlledValue as number) : internal, min, max);

  const [active, setActive] = useState(false);
  const [focused, setFocused] = useState(false);

  const commit = useCallback(
    (next: number) => {
      const clamped = clamp(roundToStep(next, min, step), min, max);
      if (!isControlled) setInternal(clamped);
      if (clamped !== value) onValueChange?.(clamped);
    },
    [isControlled, min, max, step, value, onValueChange]
  );

  const valueFromClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return value;
      const rect = track.getBoundingClientRect();
      const ratio = rect.width === 0 ? 0 : (clientX - rect.left) / rect.width;
      return min + clamp(ratio, 0, 1) * (max - min);
    },
    [min, max, value]
  );

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (disabled) return;
      event.preventDefault();
      (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
      setActive(true);
      commit(valueFromClientX(event.clientX));
    },
    [disabled, commit, valueFromClientX]
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!active || disabled) return;
      commit(valueFromClientX(event.clientX));
    },
    [active, disabled, commit, valueFromClientX]
  );

  const endDrag = useCallback(() => setActive(false), []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      const big = Math.max(step, (max - min) / 10);
      let next: number | null = null;
      switch (event.key) {
        case "ArrowRight":
        case "ArrowUp":
          next = value + step;
          break;
        case "ArrowLeft":
        case "ArrowDown":
          next = value - step;
          break;
        case "PageUp":
          next = value + big;
          break;
        case "PageDown":
          next = value - big;
          break;
        case "Home":
          next = min;
          break;
        case "End":
          next = max;
          break;
        default:
          return;
      }
      event.preventDefault();
      commit(next);
    },
    [disabled, step, min, max, value, commit]
  );

  // Keep uncontrolled value in range if bounds change.
  useEffect(() => {
    if (!isControlled) setInternal((v) => clamp(v, min, max));
  }, [isControlled, min, max]);

  const percent = max === min ? 0 : ((value - min) / (max - min)) * 100;
  const fill = variant === "success" ? "bg-success" : "bg-primary";
  const thumbColor = variant === "success" ? "bg-success" : "bg-primary";
  const showBubble =
    bubble === "always" || (bubble === "active" && (active || focused));
  const display = formatValue ? formatValue(value) : String(value);

  return (
    <div ref={ref} className={cn("w-full select-none", className)}>
      {label && (
        <label
          htmlFor={sliderId}
          className="mb-2 block text-[13px] font-semibold text-ink-2"
        >
          {label}
        </label>
      )}

      <div
        className={cn("relative h-6", disabled && "opacity-50")}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {/* Track */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          className={cn(
            "absolute left-0 top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-line",
            disabled ? "cursor-not-allowed" : "cursor-pointer"
          )}
        >
          {/* Fill */}
          <div
            className={cn("absolute left-0 top-0 h-full rounded-full", fill)}
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Thumb */}
        <div
          id={sliderId}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-valuetext={display}
          aria-label={aria["aria-label"]}
          aria-disabled={disabled || undefined}
          aria-orientation="horizontal"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={cn(
            "absolute top-1/2 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-ds outline-none transition-transform",
            thumbColor,
            disabled ? "cursor-not-allowed" : "cursor-grab hover:scale-110 active:cursor-grabbing",
            active && "scale-110",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          style={{ left: `${percent}%` }}
        >
          {/* Value bubble */}
          {showBubble && (
            <div
              className={cn(
                "pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold text-white tabular",
                variant === "success" ? "bg-success" : "bg-primary"
              )}
            >
              {display}
              <span
                className={cn(
                  "absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1 rotate-45 rounded-[1px]",
                  variant === "success" ? "bg-success" : "bg-primary"
                )}
              />
            </div>
          )}
        </div>
      </div>

      {scale && (
        <div className="mt-2 flex justify-between text-[11px] tabular text-ink-4">
          <span>{scale.min}</span>
          {scale.mid && <span>{scale.mid}</span>}
          <span>{scale.max}</span>
        </div>
      )}
    </div>
  );
});

export default Slider;
