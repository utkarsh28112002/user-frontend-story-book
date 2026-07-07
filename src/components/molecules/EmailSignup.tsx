import { FormEvent, forwardRef, useId, useState } from "react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * EmailSignup — inline email-capture molecule used in the engagement band on
 * school-detail pages ("Get Bengaluru admissions updates"). One field + submit
 * button on a single row, with idle / loading / success / error states and
 * inline email validation.
 *
 * Two visual variants:
 * - `default` — sits on a light card/section surface (brand-blue button).
 * - `band` — reversed treatment for the full-width brand-blue engagement band
 *   (translucent white field, white button).
 *
 * Functional: submission is mocked with `setTimeout` (swap `onSubmit` for a real
 * network call). While pending the field + button are disabled and `aria-busy`.
 * Errors render with `role="alert"`; success + status changes announce via an
 * `aria-live="polite"` region.
 */
export type EmailSignupState = "idle" | "loading" | "success" | "error";

export interface EmailSignupProps {
  /** Visual treatment. `band` = white-on-brand-blue for the engagement band. */
  variant?: "default" | "band";
  /** Field placeholder. */
  placeholder?: string;
  /** Accessible label for the email field (visually hidden). */
  label?: string;
  /** Submit button text (idle). */
  buttonText?: string;
  /** Message shown after a successful submission. */
  successMessage?: string;
  /**
   * Async submit handler. If it resolves the component shows success; if it
   * rejects it shows the error state. Omit to use the built-in mock (setTimeout).
   */
  onSubmit?: (email: string) => Promise<void> | void;
  className?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EmailSignup = forwardRef<HTMLFormElement, EmailSignupProps>(
  function EmailSignup(
    {
      variant = "default",
      placeholder = "Enter your email",
      label = "Email address",
      buttonText = "Notify me",
      successMessage = "Thanks! You're on the list for Bengaluru admissions updates.",
      onSubmit,
      className
    },
    ref
  ) {
    const [email, setEmail] = useState("");
    const [state, setState] = useState<EmailSignupState>("idle");
    const [message, setMessage] = useState("");

    const fieldId = useId();
    const msgId = `${fieldId}-msg`;
    const isBand = variant === "band";
    const isError = state === "error";
    const isSuccess = state === "success";
    const isLoading = state === "loading";

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
      e.preventDefault();
      if (isLoading) return;

      const value = email.trim();
      if (!value) {
        setState("error");
        setMessage("Please enter your email address.");
        return;
      }
      if (!EMAIL_RE.test(value)) {
        setState("error");
        setMessage("Enter a valid email address (e.g. you@example.com).");
        return;
      }

      setState("loading");
      setMessage("");
      try {
        if (onSubmit) {
          await onSubmit(value);
        } else {
          // Mock network submit.
          await new Promise((resolve) => setTimeout(resolve, 1200));
        }
        setState("success");
        setMessage(successMessage);
        setEmail("");
      } catch {
        setState("error");
        setMessage("Something went wrong. Please try again.");
      }
    }

    // Clear the error the instant the parent starts editing again.
    function handleChange(value: string) {
      setEmail(value);
      if (state === "error") {
        setState("idle");
        setMessage("");
      }
    }

    if (isSuccess) {
      return (
        <div className={cn("flex w-full flex-col gap-1", className)}>
          <div
            id={msgId}
            role="status"
            aria-live="polite"
            className={cn(
              "flex items-center gap-2 rounded-md px-3.5 py-3 text-[15px] font-semibold",
              isBand
                ? "bg-white/15 text-white"
                : "bg-success/10 text-success"
            )}
          >
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
            {message}
          </div>
        </div>
      );
    }

    return (
      <form
        ref={ref}
        noValidate
        onSubmit={handleSubmit}
        aria-busy={isLoading || undefined}
        className={cn("flex w-full flex-col gap-1.5", className)}
      >
        <label htmlFor={fieldId} className="sr-only">
          {label}
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Mail
              className={cn(
                "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2",
                isBand ? "text-white/70" : "text-ink-4"
              )}
              aria-hidden
            />
            <input
              id={fieldId}
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => handleChange(e.target.value)}
              placeholder={placeholder}
              disabled={isLoading}
              aria-invalid={isError || undefined}
              aria-describedby={message ? msgId : undefined}
              className={cn(
                "h-11 w-full rounded-md border pl-9 pr-3 text-[15px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
                isBand
                  ? "border-white/25 bg-white/15 text-white placeholder:text-white/70 focus:border-white/60 focus-visible:ring-white/50 focus-visible:ring-offset-primary"
                  : "bg-card text-foreground placeholder:text-ink-4 focus:border-primary focus-visible:ring-ring focus-visible:ring-offset-2",
                isError
                  ? isBand
                    ? "border-white/70 bg-destructive/20"
                    : "border-destructive"
                  : isBand
                    ? ""
                    : "border-input"
              )}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className={cn(
              "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md px-5 text-[15px] font-semibold outline-none transition-all focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70",
              isBand
                ? "bg-white text-primary hover:bg-white/90 focus-visible:ring-white/60 focus-visible:ring-offset-primary"
                : "bg-primary text-primary-foreground shadow-cta hover:bg-blue-700 focus-visible:ring-ring focus-visible:ring-offset-2"
            )}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Submitting…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden />
                {buttonText}
              </>
            )}
          </button>
        </div>
        {isError && message ? (
          <p
            id={msgId}
            role="alert"
            className={cn(
              "text-[13px] font-semibold",
              isBand ? "text-red-100" : "text-destructive"
            )}
          >
            {message}
          </p>
        ) : null}
      </form>
    );
  }
);

export default EmailSignup;
