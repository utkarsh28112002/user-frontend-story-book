import { forwardRef, type ReactNode } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { cn } from "@/lib/utils";

/**
 * StickyCtaBar — the mobile/tablet conversion bar that pins to the bottom of the
 * viewport on the preschool detail page (≤1023px). It surfaces the headline fee,
 * quick WhatsApp + Call channels, and the primary **Enquire** action so a parent
 * can act without scrolling back to the sidebar.
 *
 * Layout mirrors `.mobile-cta-bar` in the detail pages: `From ₹4.5L /yr` on the
 * left, a flexible spacer, then Call · WhatsApp · Enquire on the right. The bar
 * respects the iOS home-indicator via `env(safe-area-inset-bottom)`.
 */
export interface StickyCtaBarProps {
  /** Small uppercase caption above the amount. */
  feeLabel?: string;
  /** Headline fee, e.g. `₹4.5L`. Rendered with tabular figures. */
  feeAmount: string;
  /** Trailing period suffix, e.g. `/yr`. */
  feePeriod?: string;
  /** `tel:` / `wa.me` targets — opened in a new tab when the channel buttons are pressed. */
  callHref?: string;
  whatsappHref?: string;
  /** Fired when the primary CTA is pressed. */
  onEnquire?: () => void;
  /** Primary CTA label. */
  enquireLabel?: string;
  /** Greys out the primary CTA (e.g. unclaimed schools with no enquiry backend). */
  enquireDisabled?: boolean;
  /**
   * Positioning. `fixed` (default) pins to the viewport for production; `absolute`
   * pins to the nearest positioned ancestor so it can be previewed inside a
   * bounded container (used by Storybook).
   */
  position?: "fixed" | "absolute";
  /** Optional accessible name override for the region. */
  "aria-label"?: string;
  className?: string;
  /** Slot for an extra utility control (e.g. Compare) rendered before Enquire. */
  extraAction?: ReactNode;
}

function openHref(href?: string) {
  if (!href || typeof window === "undefined") return;
  window.open(href, href.startsWith("tel:") ? "_self" : "_blank", "noopener,noreferrer");
}

export const StickyCtaBar = forwardRef<HTMLElement, StickyCtaBarProps>(function StickyCtaBar(
  {
    feeLabel = "From",
    feeAmount,
    feePeriod = "/yr",
    callHref,
    whatsappHref,
    onEnquire,
    enquireLabel = "Enquire",
    enquireDisabled = false,
    position = "fixed",
    className,
    extraAction,
    "aria-label": ariaLabel = "Quick actions"
  },
  ref
) {
  return (
    <section
      ref={ref}
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "inset-x-0 bottom-0 z-50 border-t border-line bg-card",
        "px-3.5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]",
        "shadow-[0_-2px_12px_rgba(15,23,42,0.06)]",
        position === "fixed" ? "fixed" : "absolute",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-[760px] items-center gap-2.5 sm:gap-3">
        {/* Fee */}
        <div className="shrink-0">
          <div className="text-[9.5px] font-bold uppercase tracking-[0.05em] text-ink-3">
            {feeLabel}
          </div>
          <div className="tabular text-base font-bold leading-tight tracking-[-0.01em] text-foreground">
            {feeAmount}
            {feePeriod ? (
              <span className="ml-0.5 text-[11px] font-medium text-ink-3">{feePeriod}</span>
            ) : null}
          </div>
        </div>

        <div className="flex-1" />

        {/* Call — brand-outlined channel button */}
        <Button
          variant="outline"
          size="sm"
          aria-label="Call the preschool"
          className="h-11 w-11 px-0"
          onClick={() => openHref(callHref)}
        >
          <Phone className="h-[18px] w-[18px]" aria-hidden />
        </Button>

        {/* WhatsApp — brand-green channel button (Button whatsapp variant) */}
        <Button
          variant="whatsapp"
          size="sm"
          aria-label="Chat on WhatsApp"
          className="h-11 gap-1.5 px-3"
          onClick={() => openHref(whatsappHref)}
        >
          <MessageCircle className="h-[18px] w-[18px]" aria-hidden />
          <span className="hidden sm:inline">WhatsApp</span>
        </Button>

        {extraAction}

        {/* Primary CTA */}
        <Button
          variant="primary"
          size="md"
          elevated={!enquireDisabled}
          disabled={enquireDisabled}
          aria-label={enquireDisabled ? "Enquiries not available yet" : undefined}
          className="h-11 shrink-0"
          onClick={onEnquire}
        >
          {enquireLabel}
        </Button>
      </div>
    </section>
  );
});

export default StickyCtaBar;
