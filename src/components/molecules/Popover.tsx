import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  HTMLAttributes
} from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Popover — the anchored-overlay molecule of the Super Schools user side. It floats
 * a small panel next to a trigger without dimming the page, used for the filter and
 * sort dropdowns inside `SearchFilterBar` on the listing page ("Fees", "Age group",
 * "Distance", "Sort by") and for lightweight info bubbles.
 *
 * Built on Radix so behaviour is correct for free: it renders in a portal, is
 * **positioned + collision-aware** against the trigger, traps focus while open,
 * restores focus to the trigger on close, dismisses on `Escape` / outside-click,
 * and wires `aria-haspopup` / `aria-expanded` / `role="dialog"`.
 *
 * Compose the exported primitives — always inside a {@link Popover} root and with a
 * real open path (a {@link PopoverTrigger} or `defaultOpen`):
 *
 * ```tsx
 * <Popover>
 *   <PopoverTrigger asChild><Button variant="outline">Fees</Button></PopoverTrigger>
 *   <PopoverContent align="start">
 *     <PopoverHeader>
 *       <PopoverTitle>Monthly fees</PopoverTitle>
 *     </PopoverHeader>
 *     …controls…
 *   </PopoverContent>
 * </Popover>
 * ```
 */

/** Root — controls open state (`open` / `defaultOpen` / `onOpenChange`, `modal`). */
export const Popover = PopoverPrimitive.Root;

/** The element that toggles the popover. Use `asChild` to wrap your own Button. */
export const PopoverTrigger = PopoverPrimitive.Trigger;

/**
 * Optional positioning anchor. Wrap an element with this to anchor the content to
 * something other than the trigger (e.g. anchor to a whole search bar).
 */
export const PopoverAnchor = PopoverPrimitive.Anchor;

/** Any element that closes the popover (e.g. an "Apply" / "Clear" action). */
export const PopoverClose = PopoverPrimitive.Close;

export interface PopoverContentProps
  extends ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> {
  /** Render the built-in top-right close (X) button. @default false */
  showClose?: boolean;
}

/**
 * The floating white panel. Renders inside a portal, animates in/out and stays
 * clear of the viewport edge. Defaults: `align="center"`, `sideOffset={8}`.
 */
export const PopoverContent = forwardRef<
  ElementRef<typeof PopoverPrimitive.Content>,
  PopoverContentProps
>(function PopoverContent(
  { className, children, showClose = false, align = "center", sideOffset = 8, ...props },
  ref
) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-72 rounded-lg border border-border bg-card p-4 text-foreground shadow-ds-lg",
          "focus-visible:outline-none",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          "data-[side=top]:slide-in-from-bottom-1 data-[side=bottom]:slide-in-from-top-1",
          "data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1",
          className
        )}
        {...props}
      >
        {children}
        {showClose && (
          <PopoverPrimitive.Close
            aria-label="Close"
            className={cn(
              "absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full text-ink-3",
              "transition-colors hover:bg-surface-2 hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            )}
          >
            <X className="h-4 w-4" aria-hidden />
          </PopoverPrimitive.Close>
        )}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  );
});

/** Header block — stacks a title + optional description above the popover body. */
export function PopoverHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-3 flex flex-col gap-0.5", className)} {...props} />;
}

/** Small heading for the popover panel. */
export function PopoverTitle({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm font-bold tracking-[-0.02em] text-foreground", className)}
      {...props}
    />
  );
}

/** Supporting copy under the title. */
export function PopoverDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-[13px] leading-snug text-ink-3", className)} {...props} />;
}

/** Footer — right-aligned action row (e.g. Clear / Apply) with a top divider. */
export function PopoverFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-3 flex items-center justify-end gap-2 border-t border-line pt-3",
        className
      )}
      {...props}
    />
  );
}

export default Popover;
