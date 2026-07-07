import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  ReactNode
} from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

/**
 * Tooltip — the lightweight hover/focus hint atom used across the Super Schools
 * user side (explaining a "Verified" badge, an icon-only action, a truncated
 * fee figure, etc.). Built on Radix so it is keyboard-accessible: it appears on
 * focus as well as hover, dismisses on `Escape`, and is exposed to assistive tech
 * via `role="tooltip"`.
 *
 * A single {@link TooltipProvider} is mounted globally (in `.storybook/preview`
 * and the app shell) so **do not** wrap individual tooltips in another provider.
 *
 * The convenience {@link Tooltip} wrapper covers the common case — pass the
 * trigger element as `children` and the hint as `content`. For full control
 * (interactive content, custom positioning) compose the exported primitives:
 * `TooltipRoot`, `TooltipTrigger`, `TooltipContent`.
 */
export interface TooltipProps
  extends Omit<ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>, "content"> {
  /** The element the tooltip is anchored to (usually a button or icon). */
  children: ReactNode;
  /** The hint shown in the floating bubble. */
  content: ReactNode;
  /** Which edge of the trigger to render against. @default "top" */
  side?: "top" | "right" | "bottom" | "left";
  /** Alignment along that edge. @default "center" */
  align?: "start" | "center" | "end";
  /** Distance in px between trigger and bubble. @default 6 */
  sideOffset?: number;
  /** Show the little pointer arrow. @default true */
  arrow?: boolean;
  /** Hover dwell before opening, in ms. @default 200 */
  delayDuration?: number;
  /** Controlled open state (falls through to Radix Root). */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
  /** Open-state change handler. */
  onOpenChange?: (open: boolean) => void;
  /** Disable pointer events on the trigger without changing markup. */
  disableHoverableContent?: boolean;
}

/** The floating bubble — themed once, reused by the wrapper and direct composition. */
export const TooltipContent = forwardRef<
  ElementRef<typeof TooltipPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> & { arrow?: boolean }
>(function TooltipContent(
  { className, children, sideOffset = 6, arrow = true, ...props },
  ref
) {
  return (
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 max-w-xs rounded-md bg-foreground px-3 py-1.5 text-[13px] font-medium leading-snug text-card shadow-ds-lg",
        "data-[state=delayed-open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95",
        "data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1",
        className
      )}
      {...props}
    >
      {children}
      {arrow && <TooltipPrimitive.Arrow className="fill-foreground" width={11} height={6} />}
    </TooltipPrimitive.Content>
  );
});

/** Re-exported Radix primitives for full-control composition. */
export const TooltipRoot = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;
export const TooltipPortal = TooltipPrimitive.Portal;
export const TooltipProvider = TooltipPrimitive.Provider;

export const Tooltip = forwardRef<ElementRef<typeof TooltipPrimitive.Content>, TooltipProps>(
  function Tooltip(
    {
      children,
      content,
      side = "top",
      align = "center",
      sideOffset = 6,
      arrow = true,
      delayDuration = 200,
      open,
      defaultOpen,
      onOpenChange,
      disableHoverableContent,
      ...contentProps
    },
    ref
  ) {
    return (
      <TooltipPrimitive.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        delayDuration={delayDuration}
        disableHoverableContent={disableHoverableContent}
      >
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipContent
            ref={ref}
            side={side}
            align={align}
            sideOffset={sideOffset}
            arrow={arrow}
            {...contentProps}
          >
            {content}
          </TooltipContent>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    );
  }
);

export default Tooltip;
