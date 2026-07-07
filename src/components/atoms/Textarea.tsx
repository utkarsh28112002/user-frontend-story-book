import { TextareaHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Textarea — the multi-line text field used for enquiry messages, reviews and notes.
 * Mirrors `Input` styling (1.5px border, brand-blue focus, rounded-md) with a comfortable
 * min-height, `rows` control and vertical resize. Ships with an optional label
 * (required asterisk), hint, and an accessible error state
 * (`role="alert"` + `aria-invalid` + `aria-describedby`).
 */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, label, error, hint, required, id, rows = 3, ...props },
  ref
) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const describedBy = error ? `${fieldId}-err` : hint ? `${fieldId}-hint` : undefined;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label htmlFor={fieldId} className="text-[13px] font-semibold text-ink-2">
          {label}
          {required && <span className="text-destructive"> *</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "w-full resize-y rounded-md border bg-card px-3 py-2.5 text-[15px] leading-relaxed text-ink outline-none transition-colors placeholder:text-ink-4 focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-60",
          error ? "border-destructive" : "border-input",
          className
        )}
        {...props}
      />
      {error ? (
        <p id={`${fieldId}-err`} role="alert" className="text-xs text-destructive">{error}</p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="text-xs text-ink-3">{hint}</p>
      ) : null}
    </div>
  );
});

export default Textarea;
