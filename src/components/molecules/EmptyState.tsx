import { forwardRef, HTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Button } from "@/components/atoms/Button";

/**
 * EmptyState — the zero-data placeholder molecule for the Super Schools user-side app.
 * Used when a collection has nothing to show: a filtered listing that matched no
 * schools (`.cards-empty`), or a visit checklist with no questions picked yet
 * (`.pl-empty`). Renders a centred icon, title, supporting copy and an optional CTA
 * inside a dashed "surface" card so it reads as an intentional empty slot, not a bug.
 */
const emptyStateVariants = cva(
  "flex flex-col items-center gap-1.5 rounded-lg border border-dashed border-line bg-surface-2 text-center",
  {
    variants: {
      size: {
        sm: "px-4 py-6",
        md: "px-6 py-12"
      }
    },
    defaultVariants: { size: "md" }
  }
);

/** Action rendered as the primary CTA below the copy. */
export interface EmptyStateAction {
  label: string;
  onClick: () => void;
}

export interface EmptyStateProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof emptyStateVariants> {
  /** Decorative illustration or icon shown above the title. */
  icon?: ReactNode;
  /** Short, primary headline (e.g. "No schools match your filters"). */
  title: ReactNode;
  /** Supporting sentence guiding the user toward a next step. */
  description?: ReactNode;
  /** Optional single primary action (e.g. clear filters). */
  action?: EmptyStateAction;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { className, size, icon, title, description, action, ...props },
  ref
) {
  const iconSize = size === "sm" ? "[&>svg]:h-8 [&>svg]:w-8" : "[&>svg]:h-10 [&>svg]:w-10";

  return (
    <div ref={ref} className={cn(emptyStateVariants({ size }), className)} {...props}>
      {icon && (
        <div className={cn("mb-1 text-ink-4", iconSize)} aria-hidden>
          {icon}
        </div>
      )}
      <strong className="text-[15px] font-semibold text-ink">{title}</strong>
      {description && <span className="text-[13px] leading-relaxed text-ink-3">{description}</span>}
      {action && (
        <Button
          variant="outline"
          size="sm"
          className="mt-3"
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </div>
  );
});
