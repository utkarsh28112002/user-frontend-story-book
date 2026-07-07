import { HTMLAttributes, forwardRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { BadgeCheck, Building2, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * SourcePill — a tiny inline provenance marker attached to a sensitive
 * data-field label (fees, seat counts, ratios, safety NOCs). It tells parents
 * *who stands behind a fact*:
 *  - **verified**       → editorially checked by Super Schools (teal / success)
 *  - **school-provided** → owner-supplied via a claimed profile (neutral blue)
 *  - **public-record**   → pulled from an unclaimed public source (muted grey)
 *
 * Grounded in the reference `.source-pill` / `.source-pill.ss-school` pattern:
 * a small, uppercase, letter-spaced pill with a leading icon that sits beside
 * a `<label>`. Non-interactive; colour is never the only signal (keep the text).
 */
const sourcePillVariants = cva(
  "inline-flex items-center gap-1 rounded-full border align-middle font-bold uppercase leading-none tracking-wide",
  {
    variants: {
      source: {
        verified: "border-transparent bg-teal-50 text-success",
        "school-provided": "border-transparent bg-accent text-primary",
        "public-record": "border-line bg-surface-2 text-ink-3"
      },
      size: {
        xs: "px-1.5 py-0.5 text-[10px]",
        sm: "px-2 py-0.5 text-[11px]"
      }
    },
    defaultVariants: { source: "verified", size: "xs" }
  }
);

type SourceKind = NonNullable<VariantProps<typeof sourcePillVariants>["source"]>;

const DEFAULT_ICON: Record<SourceKind, ReactNode> = {
  verified: <BadgeCheck className="h-3 w-3" aria-hidden />,
  "school-provided": <Building2 className="h-3 w-3" aria-hidden />,
  "public-record": <Landmark className="h-3 w-3" aria-hidden />
};

const DEFAULT_LABEL: Record<SourceKind, string> = {
  verified: "verified",
  "school-provided": "school-provided",
  "public-record": "public-record"
};

export interface SourcePillProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof sourcePillVariants> {
  /** Override the default provenance icon. Pass `null` to hide it. */
  icon?: ReactNode;
}

export const SourcePill = forwardRef<HTMLSpanElement, SourcePillProps>(
  function SourcePill({ className, source, size, icon, children, ...props }, ref) {
    const kind: SourceKind = source ?? "verified";
    return (
      <span
        ref={ref}
        className={cn(sourcePillVariants({ source, size }), className)}
        {...props}
      >
        {icon === undefined ? DEFAULT_ICON[kind] : icon}
        {children ?? DEFAULT_LABEL[kind]}
      </span>
    );
  }
);

export { sourcePillVariants };
