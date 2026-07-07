"use client";

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Toast — transient, auto-dismissing feedback for user actions (Saved, Enquiry
 * captured, Something went wrong). Mirrors the Super Schools detail-page pattern
 * where a lightweight pill confirms conversion actions without interrupting flow.
 *
 * Ships as three parts:
 *  - `Toast`         — the presentational pill (variant icon + message + close).
 *  - `ToastProvider` — mounts a fixed viewport and manages the queue.
 *  - `useToast()`    — imperative hook: `toast({ variant, title, ... })`.
 */

export type ToastVariant = "success" | "error" | "info" | "warning";

const toastVariants = cva(
  "pointer-events-auto flex w-full items-start gap-3 rounded-xl border px-4 py-3 shadow-ds-lg transition-all",
  {
    variants: {
      variant: {
        success: "border-success/20 bg-card text-foreground",
        error: "border-destructive/20 bg-card text-foreground",
        info: "border-primary/20 bg-card text-foreground",
        warning: "border-warning/30 bg-card text-foreground"
      }
    },
    defaultVariants: { variant: "info" }
  }
);

const iconWrapVariants = cva("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center", {
  variants: {
    variant: {
      success: "text-success",
      error: "text-destructive",
      info: "text-primary",
      warning: "text-warning"
    }
  },
  defaultVariants: { variant: "info" }
});

const VariantIcon: Record<ToastVariant, typeof Info> = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
  warning: AlertTriangle
};

export interface ToastProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof toastVariants> {
  /** Bold headline line. */
  title: ReactNode;
  /** Optional supporting line under the title. */
  description?: ReactNode;
  /** Dismiss handler — renders the close button when provided. */
  onDismiss?: () => void;
}

/**
 * Presentational toast pill. Use directly for a controlled/single toast, or let
 * `ToastProvider` render these for you. `role` is `alert` for the error/warning
 * variants (assertive) and `status` otherwise (polite).
 */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { className, variant = "info", title, description, onDismiss, ...props },
  ref
) {
  const v = (variant ?? "info") as ToastVariant;
  const Icon = VariantIcon[v];
  const assertive = v === "error" || v === "warning";

  return (
    <div
      ref={ref}
      role={assertive ? "alert" : "status"}
      aria-live={assertive ? "assertive" : "polite"}
      className={cn(toastVariants({ variant: v }), className)}
      {...props}
    >
      <span className={iconWrapVariants({ variant: v })} aria-hidden>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold leading-snug tracking-[-0.01em]">{title}</p>
        {description ? (
          <p className="mt-0.5 text-sm leading-snug text-ink-2">{description}</p>
        ) : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="-mr-1 -mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-ink-3 outline-none transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
});

/* ------------------------------------------------------------------ */
/* Provider + imperative hook                                         */
/* ------------------------------------------------------------------ */

export interface ToastOptions {
  variant?: ToastVariant;
  title: ReactNode;
  description?: ReactNode;
  /** Auto-dismiss delay in ms. Pass `0`/`Infinity` to keep it until dismissed. Defaults to 4000. */
  duration?: number;
}

interface ToastRecord extends ToastOptions {
  id: number;
}

interface ToastContextValue {
  /** Enqueue a toast; returns its id. */
  toast: (options: ToastOptions) => number;
  /** Remove a toast early by id. */
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/** Access the imperative toast API. Must be used within a `ToastProvider`. */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a <ToastProvider>.");
  return ctx;
}

export interface ToastProviderProps {
  children: ReactNode;
  /** Fallback auto-dismiss duration in ms for toasts that don't set one. */
  duration?: number;
  /** Viewport placement. Defaults to bottom-center to match the detail-page pattern. */
  position?: "bottom-center" | "bottom-right" | "top-right" | "top-center";
}

const positionClasses: Record<NonNullable<ToastProviderProps["position"]>, string> = {
  "bottom-center": "bottom-6 left-1/2 -translate-x-1/2 items-center",
  "bottom-right": "bottom-6 right-6 items-end",
  "top-right": "top-6 right-6 items-end",
  "top-center": "top-6 left-1/2 -translate-x-1/2 items-center"
};

/**
 * Mounts a fixed toast viewport and exposes `useToast()` to descendants. Wrap the
 * app (or a story harness) once; call `toast({...})` from anywhere inside.
 */
export function ToastProvider({
  children,
  duration = 4000,
  position = "bottom-center"
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const idRef = useRef(0);
  const timers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const handle = timers.current.get(id);
    if (handle) {
      clearTimeout(handle);
      timers.current.delete(id);
    }
  }, []);

  const toast = useCallback(
    (options: ToastOptions) => {
      const id = ++idRef.current;
      setToasts((prev) => [...prev, { id, ...options }]);
      const ms = options.duration ?? duration;
      if (ms !== 0 && ms !== Infinity) {
        const handle = setTimeout(() => dismiss(id), ms);
        timers.current.set(id, handle);
      }
      return id;
    },
    [dismiss, duration]
  );

  useEffect(() => {
    const map = timers.current;
    return () => {
      map.forEach((handle) => clearTimeout(handle));
      map.clear();
    };
  }, []);

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className={cn(
          "pointer-events-none fixed z-[400] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2",
          positionClasses[position]
        )}
      >
        {toasts.map((t) => (
          <div key={t.id} className="w-full animate-in fade-in slide-in-from-bottom-2">
            <Toast
              variant={t.variant ?? "info"}
              title={t.title}
              description={t.description}
              onDismiss={() => dismiss(t.id)}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export { toastVariants };
