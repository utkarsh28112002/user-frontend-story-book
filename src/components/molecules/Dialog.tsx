import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  HTMLAttributes
} from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Dialog — the modal molecule of the Super Schools user side, used for the
 * enquiry / "Request a callback" lead form, confirmations and short flows that
 * must interrupt the page (e.g. "Book a visit", "Claim this preschool").
 *
 * Built on Radix so behaviour is correct for free: it renders in a portal above
 * everything, **traps focus** inside the panel, restores focus to the trigger on
 * close, dismisses on `Escape` and on overlay click, and wires `role="dialog"` +
 * `aria-modal` with `aria-labelledby`/`aria-describedby` pointing at
 * {@link DialogTitle} / {@link DialogDescription}.
 *
 * Compose the exported primitives — always inside a {@link Dialog} root and with
 * a real open path (a {@link DialogTrigger} or `defaultOpen`):
 *
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild><Button>Enquire now</Button></DialogTrigger>
 *   <DialogContent>
 *     <DialogHeader>
 *       <DialogTitle>Request a callback</DialogTitle>
 *       <DialogDescription>We'll connect you with Sunshine Montessori.</DialogDescription>
 *     </DialogHeader>
 *     …form…
 *     <DialogFooter>
 *       <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
 *       <Button>Send enquiry</Button>
 *     </DialogFooter>
 *   </DialogContent>
 * </Dialog>
 * ```
 */

/** Root — controls open state (`open`/`defaultOpen`/`onOpenChange`, `modal`). */
export const Dialog = DialogPrimitive.Root;

/** The element that opens the dialog. Use `asChild` to wrap your own Button. */
export const DialogTrigger = DialogPrimitive.Trigger;

/** Any element that closes the dialog. Use `asChild` to wrap your own Button. */
export const DialogClose = DialogPrimitive.Close;

/** Portal — dialog renders at the document root, above app chrome. */
export const DialogPortal = DialogPrimitive.Portal;

/** The dimmed, blurred scrim behind the panel. Click to dismiss. */
export const DialogOverlay = forwardRef<
  ElementRef<typeof DialogPrimitive.Overlay>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(function DialogOverlay({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      className={cn(
        "fixed inset-0 z-50 bg-foreground/50 backdrop-blur-sm",
        "data-[state=open]:animate-in data-[state=open]:fade-in-0",
        "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
        className
      )}
      {...props}
    />
  );
});

export interface DialogContentProps
  extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** Hide the built-in top-right close (X) button. @default false */
  hideClose?: boolean;
}

/**
 * The centered white panel. Renders its own overlay + close button and animates
 * in/out. Must contain a {@link DialogTitle} for accessibility (visually hide it
 * with `sr-only` if the design has no visible heading).
 */
export const DialogContent = forwardRef<
  ElementRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(function DialogContent({ className, children, hideClose = false, ...props }, ref) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          "fixed left-1/2 top-1/2 z-50 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4",
          "rounded-xl border border-border bg-card p-6 shadow-ds-lg",
          "focus-visible:outline-none",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {!hideClose && (
          <DialogPrimitive.Close
            aria-label="Close dialog"
            className={cn(
              "absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-line text-ink-3",
              "transition-colors hover:bg-surface-2 hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "disabled:pointer-events-none"
            )}
          >
            <X className="h-4 w-4" aria-hidden />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});

/** Header block — stacks the title + description, padded to clear the close button. */
export function DialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-1.5 pr-10 text-left", className)}
      {...props}
    />
  );
}

/** Footer — right-aligned action row on desktop, stacked on mobile. */
export function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  );
}

/** The accessible heading (`aria-labelledby` target). Required in every dialog. */
export const DialogTitle = forwardRef<
  ElementRef<typeof DialogPrimitive.Title>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(function DialogTitle({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn(
        "text-lg font-bold tracking-[-0.02em] text-foreground",
        className
      )}
      {...props}
    />
  );
});

/** Supporting copy under the title (`aria-describedby` target). */
export const DialogDescription = forwardRef<
  ElementRef<typeof DialogPrimitive.Description>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cn("text-[15px] leading-relaxed text-ink-2", className)}
      {...props}
    />
  );
});

export default Dialog;
