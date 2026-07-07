"use client";

import { ReactNode } from "react";
import { Drawer } from "vaul";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * BottomSheet — a mobile-first bottom sheet built on `vaul`'s Drawer.
 *
 * Anatomy: a drag `handle`, an optional sticky header (title + description +
 * close button), a scrollable body, and an optional pinned footer. The panel
 * slides up from the bottom, can be dismissed by dragging down / swiping, tap
 * on the scrim, or Esc. It respects the device `safe-area-inset-bottom` so the
 * footer clears the iOS home indicator, and supports fractional `snapPoints`.
 *
 * Behaviour is fully accessible via Radix-style semantics that vaul provides:
 * the panel is a labelled dialog, focus is trapped, and the scrim is inert.
 */
export interface BottomSheetProps {
  /** Element that opens the sheet (rendered as the trigger). Omit for controlled use. */
  trigger?: ReactNode;
  /** Sheet heading — announced as the dialog label. */
  title?: ReactNode;
  /** Supporting line under the title. */
  description?: ReactNode;
  /** Body content (scrolls when it overflows). */
  children: ReactNode;
  /** Sticky footer, typically the primary CTA row. */
  footer?: ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Open-state change handler (controlled or to observe the uncontrolled sheet). */
  onOpenChange?: (open: boolean) => void;
  /** Start open when uncontrolled. */
  defaultOpen?: boolean;
  /** Fractional snap points, e.g. `[0.4, 0.9]` or mixed `["320px", 1]`. */
  snapPoints?: (number | string)[];
  /** Show the top-right close button. @default true */
  showClose?: boolean;
  /** Hide the drag handle. @default false */
  hideHandle?: boolean;
  /** Extra classes for the sheet panel. */
  className?: string;
}

export function BottomSheet({
  trigger,
  title,
  description,
  children,
  footer,
  open,
  onOpenChange,
  defaultOpen,
  snapPoints,
  showClose = true,
  hideHandle = false,
  className
}: BottomSheetProps) {
  return (
    <Drawer.Root
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      snapPoints={snapPoints}
      shouldScaleBackground
    >
      {trigger ? <Drawer.Trigger asChild>{trigger}</Drawer.Trigger> : null}
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-[1px]" />
        <Drawer.Content
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 mt-24 flex max-h-[92vh] flex-col rounded-t-xl border border-line bg-card text-foreground shadow-ds-lg outline-none",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            className
          )}
        >
          {!hideHandle && (
            <div className="mx-auto mt-3 h-1.5 w-10 shrink-0 rounded-full bg-line" aria-hidden />
          )}

          {(title || description || showClose) && (
            <div className="flex items-start gap-3 px-5 pb-3 pt-3">
              <div className="min-w-0 flex-1">
                {title && (
                  <Drawer.Title className="truncate text-[17px] font-bold tracking-[-0.02em] text-foreground">
                    {title}
                  </Drawer.Title>
                )}
                {description && (
                  <Drawer.Description className="mt-0.5 text-sm text-ink-3">
                    {description}
                  </Drawer.Description>
                )}
              </div>
              {showClose && (
                <Drawer.Close
                  aria-label="Close"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-3 transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <X className="h-5 w-5" aria-hidden />
                </Drawer.Close>
              )}
            </div>
          )}

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-2">
            {children}
          </div>

          {footer && (
            <div className="shrink-0 border-t border-line bg-card px-5 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-3">
              {footer}
            </div>
          )}

          {!footer && (
            <div className="shrink-0 pb-[env(safe-area-inset-bottom)]" aria-hidden />
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export default BottomSheet;
