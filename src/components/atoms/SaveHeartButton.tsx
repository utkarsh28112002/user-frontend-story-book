import { ButtonHTMLAttributes, forwardRef, useCallback, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * SaveHeartButton — the favourite / "save school" toggle atom of the Super Schools
 * user-side design system. Mirrors the heart affordance used across the preschool
 * detail page (gallery overlay, sidebar, mobile quick-card): an outline heart that
 * fills in brand blue when saved, announces state via `aria-pressed`, and gives a
 * subtle pop on toggle. Supports an optional saved-count badge and a labelled
 * `pill` variant for inline "Save / Saved" rows.
 */
const saveHeartVariants = cva(
  "relative inline-flex items-center justify-center gap-2 rounded-full font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        /** Circular icon-only heart — the gallery/topbar affordance. */
        icon: "border border-line bg-card text-ink-2 hover:border-primary hover:bg-accent hover:text-primary",
        /** Labelled ghost pill — the quick-card "Save / Saved" utility row. */
        pill: "px-4 text-ink-2 hover:bg-accent hover:text-primary"
      },
      size: {
        sm: "",
        md: "",
        lg: ""
      },
      saved: { true: "", false: "" }
    },
    compoundVariants: [
      { variant: "icon", size: "sm", className: "h-9 w-9" },
      { variant: "icon", size: "md", className: "h-10 w-10" },
      { variant: "icon", size: "lg", className: "h-12 w-12" },
      { variant: "pill", size: "sm", className: "h-9" },
      { variant: "pill", size: "md", className: "h-11" },
      { variant: "pill", size: "lg", className: "h-12" },
      { variant: "icon", saved: true, className: "border-primary text-primary" },
      { variant: "pill", saved: true, className: "text-primary" }
    ],
    defaultVariants: { variant: "icon", size: "md", saved: false }
  }
);

const iconSize = { sm: "h-4 w-4", md: "h-[18px] w-[18px]", lg: "h-6 w-6" } as const;

export interface SaveHeartButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onToggle">,
    VariantProps<typeof saveHeartVariants> {
  /** Controlled saved state. Omit to use `defaultSaved` (uncontrolled). */
  saved?: boolean;
  /** Initial saved state when uncontrolled. */
  defaultSaved?: boolean;
  /** Fires with the next saved value whenever the user toggles. */
  onToggle?: (saved: boolean) => void;
  /** Optional saved-count badge (e.g. total saves). Hidden when `0`/undefined. */
  count?: number;
  /** Text shown in the `pill` variant (falls back to Save / Saved). */
  label?: string;
  savedLabel?: string;
  /** Accessible label for the icon-only variant. */
  "aria-label"?: string;
}

export const SaveHeartButton = forwardRef<HTMLButtonElement, SaveHeartButtonProps>(
  function SaveHeartButton(
    {
      className,
      variant = "icon",
      size = "md",
      saved: savedProp,
      defaultSaved = false,
      onToggle,
      onClick,
      count,
      label = "Save",
      savedLabel = "Saved",
      disabled,
      type = "button",
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) {
    const isControlled = savedProp !== undefined;
    const [internalSaved, setInternalSaved] = useState(defaultSaved);
    const saved = isControlled ? savedProp : internalSaved;

    const handleClick = useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        const next = !saved;
        if (!isControlled) setInternalSaved(next);
        onToggle?.(next);
        onClick?.(e);
      },
      [saved, isControlled, onToggle, onClick]
    );

    const showCount = typeof count === "number" && count > 0;
    const sizeKey = size ?? "md";
    const computedLabel = ariaLabel ?? (saved ? savedLabel : label);

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        aria-pressed={saved}
        aria-label={variant === "icon" ? computedLabel : undefined}
        onClick={handleClick}
        className={cn(saveHeartVariants({ variant, size, saved }), className)}
        {...props}
      >
        <span className="relative inline-grid place-items-center">
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={saved ? "on" : "off"}
              initial={{ scale: 0.6, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 520, damping: 16, duration: 0.22 }}
              className="inline-grid place-items-center"
            >
              <Heart
                className={cn(iconSize[sizeKey], "transition-colors")}
                strokeWidth={2}
                fill={saved ? "currentColor" : "none"}
                aria-hidden
              />
            </motion.span>
          </AnimatePresence>
        </span>

        {variant === "pill" && <span>{saved ? savedLabel : label}</span>}

        {showCount && (
          <span
            className={cn(
              "tabular",
              variant === "icon"
                ? "absolute -right-1 -top-1 inline-grid h-[18px] min-w-[18px] place-items-center rounded-full border-2 border-card bg-primary px-1 text-[10px] font-bold leading-none text-primary-foreground"
                : "inline-grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 text-xs font-bold leading-none text-primary"
            )}
            aria-hidden
          >
            {count}
          </span>
        )}
      </button>
    );
  }
);

export { saveHeartVariants };
export default SaveHeartButton;
