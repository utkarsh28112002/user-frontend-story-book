import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Tag — an interactive filter / category chip for the Super Schools user-side.
 * Used in listing filter rails and applied-filter rows (Playgroup, Nursery,
 * Montessori, Day Care, Ages 2-6). Unlike the decorative `Badge`, a `Tag` is a
 * real `<button>`: it can be toggled `selected` (brand fill) and, when
 * `removable`, exposes a trailing ✕ that fires `onRemove` without toggling.
 */
const tagVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-medium leading-none whitespace-nowrap transition-colors outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 aria-pressed:font-semibold",
  {
    variants: {
      selected: {
        false: "bg-card text-ink-2 border-line hover:bg-surface-2 hover:text-foreground",
        true: "bg-primary text-primary-foreground border-primary hover:bg-blue-700"
      },
      size: {
        sm: "h-7 px-3 text-xs",
        md: "h-8 px-3.5 text-[13px]"
      }
    },
    defaultVariants: { selected: false, size: "md" }
  }
);

export interface TagProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick">,
    VariantProps<typeof tagVariants> {
  /** Whether the chip is in the selected (brand-filled) state. */
  selected?: boolean;
  /** Optional leading icon or status dot. */
  icon?: ReactNode;
  /** When true, renders a trailing ✕ that fires `onRemove` (used for applied filters). */
  removable?: boolean;
  /** Fires when the ✕ is pressed. Click does not bubble to the chip's toggle. */
  onRemove?: () => void;
  /** Toggle handler for the whole chip. */
  onClick?: () => void;
}

export const Tag = forwardRef<HTMLButtonElement, TagProps>(function Tag(
  { className, selected = false, size, icon, removable, onRemove, children, disabled, type = "button", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-pressed={selected}
      className={cn(tagVariants({ selected, size }), className)}
      {...props}
    >
      {icon}
      {children}
      {removable && (
        <span
          role="button"
          tabIndex={-1}
          aria-label={typeof children === "string" ? `Remove ${children}` : "Remove filter"}
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className={cn(
            "-mr-1 ml-0.5 grid h-4 w-4 place-items-center rounded-full transition-colors",
            selected ? "hover:bg-white/20" : "text-ink-3 hover:bg-line hover:text-foreground"
          )}
        >
          <X className="h-3 w-3" aria-hidden />
        </span>
      )}
    </button>
  );
});

export { tagVariants };
