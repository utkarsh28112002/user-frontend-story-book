import { InputHTMLAttributes, forwardRef, ReactNode, useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Input — the single-line text field. 46px tall, 1.5px border, brand-blue focus,
 * with an optional label (required asterisk), left icon/adornment, and an accessible
 * error message (`role="alert"` + `aria-invalid` + `aria-describedby`).
 */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  /** md = 46px (default), sm = 40px */
  sizeVariant?: "sm" | "md";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, error, hint, leftIcon, required, id, sizeVariant = "md", ...props },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-err` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-[13px] font-semibold text-ink-2">
          {label}
          {required && <span className="text-destructive"> *</span>}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-4">{leftIcon}</span>
        )}
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "w-full rounded-md border bg-card text-[15px] text-ink outline-none transition-colors placeholder:text-ink-4 focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-60",
            sizeVariant === "md" ? "h-[46px] px-3" : "h-10 px-3 text-sm",
            leftIcon ? "pl-10" : "",
            error ? "border-destructive" : "border-input",
            className
          )}
          {...props}
        />
      </div>
      {error ? (
        <p id={`${inputId}-err`} role="alert" className="text-xs text-destructive">{error}</p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-xs text-ink-3">{hint}</p>
      ) : null}
    </div>
  );
});
