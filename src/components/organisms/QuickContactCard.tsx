"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Calendar,
  Clock,
  GitCompare,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import { cn } from "@/lib/utils";

/** Claim / trust state of the school profile — drives the primary CTA and footer copy. */
export type ClaimStatus = "unclaimed" | "claimed" | "verified";

/** Admission cycle state shown as the header status badge. */
export type AdmissionStatus = "open" | "closed" | "neutral";

export interface QuickContactInfoRow {
  /** Icon rendered in the leading tile. */
  icon: ReactNode;
  /** Small muted caption above the value. */
  label: string;
  /** Primary value (may include an anchor via `href`). */
  value: ReactNode;
}

export interface QuickContactCardProps {
  /** School name — used for aria-labels on icon-only / channel actions. */
  schoolName: string;
  /** Stable id used to persist the saved state to localStorage. */
  schoolId?: string;

  /** Formatted starting fee, e.g. "₹4,50,000". */
  fee: string;
  /** Fee period suffix, e.g. "/year". */
  feePeriod?: string;
  /** Context line under the price, e.g. "Starting fee". */
  feeCaption?: string;
  /** Comparison note highlighted in amber, e.g. "~ 18% above area average". */
  feeComparison?: string;

  /** Admission cycle state → header badge. */
  admissionStatus?: AdmissionStatus;
  /** Academic year label, e.g. "2026–27". */
  academicYear?: string;

  /** Profile claim state — decides the default primary CTA and footer. */
  claimStatus?: ClaimStatus;
  /** Whether the Enquire CTA is live. When false it renders disabled. */
  enquiryEnabled?: boolean;

  /** Info rows (rating / distance / hours). Sensible defaults are built from props below. */
  rows?: QuickContactInfoRow[];
  rating?: number;
  reviewCount?: number;
  reviewsHref?: string;
  distance?: string;
  directionsHref?: string;
  hours?: string;

  /** WhatsApp deep link (wa.me/…). */
  whatsappHref?: string;
  /** Phone number for the `tel:` link. */
  phoneNumber?: string;

  /** Trust footer: platform-tracked enquiry count + response time. */
  enquiryCount?: number;
  responseTime?: string;

  /** Source / freshness meta line. */
  sourceNote?: string;
  updatedLabel?: string;
  reportHref?: string;

  /** Controlled saved state. Omit to let the card manage it internally. */
  saved?: boolean;
  onSavedChange?: (saved: boolean) => void;

  onEnquire?: () => void;
  onSeeFees?: () => void;
  onBookVisit?: () => void;
  onCompare?: () => void;

  className?: string;
}

const admissionBadge: Record<AdmissionStatus, { variant: "success" | "destructive" | "outline"; label: (yr?: string) => string; pulse: boolean }> = {
  open: { variant: "success", label: (yr) => (yr ? `Admissions Open · ${yr}` : "Admissions Open"), pulse: true },
  closed: { variant: "destructive", label: () => "Admissions Closed", pulse: false },
  neutral: { variant: "outline", label: (yr) => (yr ? `Preschool · ${yr}` : "Preschool"), pulse: false },
};

/**
 * QuickContactCard — the sticky sidebar enquiry card on a preschool detail page.
 *
 * Surfaces the starting fee, an admission-status badge and at-a-glance rows
 * (rating / distance / hours), then a full ladder of contact actions: a primary
 * Enquire / See-fees CTA, a WhatsApp + Call secondary row, a Book-a-visit
 * tertiary link and a Compare / Save utility row. The primary CTA and footer
 * copy adapt to the profile's {@link ClaimStatus}. Save state persists to
 * localStorage (guarded for SSR) unless controlled via `saved`/`onSavedChange`.
 */
export function QuickContactCard({
  schoolName,
  schoolId,
  fee,
  feePeriod = "/year",
  feeCaption = "Starting fee",
  feeComparison,
  admissionStatus = "open",
  academicYear,
  claimStatus = "verified",
  enquiryEnabled = true,
  rows,
  rating,
  reviewCount,
  reviewsHref = "#reviews",
  distance,
  directionsHref = "#location",
  hours,
  whatsappHref,
  phoneNumber,
  enquiryCount,
  responseTime,
  sourceNote,
  updatedLabel,
  reportHref,
  saved,
  onSavedChange,
  onEnquire,
  onSeeFees,
  onBookVisit,
  onCompare,
  className,
}: QuickContactCardProps) {
  const isControlled = saved !== undefined;
  const storageKey = schoolId ? `superschools:saved:${schoolId}` : undefined;
  const [internalSaved, setInternalSaved] = useState(false);
  const isSaved = isControlled ? saved : internalSaved;

  // Hydrate saved state from localStorage on mount (SSR-guarded).
  useEffect(() => {
    if (isControlled || !storageKey || typeof window === "undefined") return;
    try {
      setInternalSaved(window.localStorage.getItem(storageKey) === "1");
    } catch {
      /* localStorage unavailable — keep default */
    }
  }, [isControlled, storageKey]);

  const toggleSaved = () => {
    const next = !isSaved;
    if (!isControlled) {
      setInternalSaved(next);
      if (storageKey && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(storageKey, next ? "1" : "0");
        } catch {
          /* ignore write failures */
        }
      }
    }
    onSavedChange?.(next);
  };

  // Unclaimed profiles have no live enquiry channel → lead with fees instead.
  const showEnquire = claimStatus !== "unclaimed";
  const badge = admissionBadge[admissionStatus];

  const infoRows: QuickContactInfoRow[] =
    rows ??
    [
      rating !== undefined && {
        icon: <Star className="h-4 w-4 fill-current text-rating" aria-hidden />,
        label: "Parent rating",
        value: (
          <>
            {rating.toFixed(1)} / 5
            {reviewCount !== undefined && (
              <>
                {" · "}
                <a href={reviewsHref} className="text-primary underline underline-offset-2 hover:no-underline">
                  {reviewCount} reviews
                </a>
              </>
            )}
          </>
        ),
      },
      distance && {
        icon: <MapPin className="h-4 w-4" aria-hidden />,
        label: "Distance",
        value: (
          <>
            {distance}
            {" · "}
            <a href={directionsHref} className="text-primary underline underline-offset-2 hover:no-underline">
              Get directions
            </a>
          </>
        ),
      },
      hours && {
        icon: <Clock className="h-4 w-4" aria-hidden />,
        label: "School hours",
        value: hours,
      },
    ].filter(Boolean) as QuickContactInfoRow[];

  return (
    <aside
      role="region"
      aria-label={`Enquire about ${schoolName}`}
      className={cn(
        "w-full max-w-sm overflow-hidden rounded-lg border border-line bg-card shadow-ds",
        "lg:sticky lg:top-20",
        className
      )}
    >
      {/* Header — fee + admission status */}
      <div className="border-b border-border px-6 pb-4 pt-5">
        <div className="flex items-baseline gap-1.5">
          <span className="tabular text-[26px] font-bold tracking-[-0.02em] text-foreground">{fee}</span>
          {feePeriod && <span className="text-sm font-medium text-ink-3">{feePeriod}</span>}
        </div>
        {(feeCaption || feeComparison) && (
          <p className="mt-1 text-[13px] font-medium text-ink-3">
            {feeCaption}
            {feeComparison && (
              <>
                {feeCaption ? " · " : ""}
                <strong className="font-bold text-warning">{feeComparison}</strong>
              </>
            )}
          </p>
        )}
        <div className="mt-3 flex items-center gap-2">
          <Badge
            variant={badge.variant}
            icon={
              badge.pulse ? (
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
              ) : undefined
            }
          >
            {badge.label(academicYear)}
          </Badge>
        </div>
      </div>

      {/* At-a-glance rows */}
      {infoRows.length > 0 && (
        <dl className="px-6 py-2">
          {infoRows.map((row, i) => (
            <div
              key={i}
              className={cn("flex items-center gap-3 py-2.5", i > 0 && "border-t border-border")}
            >
              <div className="grid h-[34px] w-[34px] flex-shrink-0 place-items-center rounded-md bg-surface-2 text-ink-2">
                {row.icon}
              </div>
              <div>
                <dt className="text-xs text-ink-3">{row.label}</dt>
                <dd className="text-sm font-semibold text-foreground">{row.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}

      {/* Contact action ladder */}
      <div className="grid gap-2 px-6 pb-1 pt-3">
        {showEnquire ? (
          <Button
            variant="primary"
            elevated
            fullWidth
            disabled={!enquiryEnabled}
            aria-label={enquiryEnabled ? `Enquire about ${schoolName}` : "Enquiries not available yet"}
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={onEnquire}
          >
            Enquire Now
          </Button>
        ) : (
          <Button
            variant="primary"
            elevated
            fullWidth
            aria-label="See fees and what is included"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={onSeeFees}
          >
            See fees &amp; what&apos;s included
          </Button>
        )}

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="whatsapp"
            aria-label={`Chat with ${schoolName} on WhatsApp`}
            leftIcon={<MessageCircle className="h-4 w-4" />}
            onClick={() => whatsappHref && typeof window !== "undefined" && window.open(whatsappHref, "_blank", "noopener")}
            disabled={!whatsappHref}
          >
            WhatsApp
          </Button>
          <Button
            variant="secondary"
            aria-label={`Call ${schoolName}`}
            leftIcon={<Phone className="h-4 w-4 text-ink-2" />}
            onClick={() => phoneNumber && typeof window !== "undefined" && (window.location.href = `tel:${phoneNumber}`)}
            disabled={!phoneNumber}
          >
            Call
          </Button>
        </div>

        <Button
          variant="ghost"
          fullWidth
          aria-label={`Book a visit to ${schoolName}`}
          leftIcon={<Calendar className="h-4 w-4" />}
          onClick={onBookVisit}
        >
          Book a school visit
        </Button>
      </div>

      {/* Utility row — Compare + Save */}
      <div className="flex gap-2 px-6 pb-4 pt-2" role="group" aria-label="School actions">
        <button
          type="button"
          onClick={onCompare}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-line bg-surface-2 px-3 py-2 text-[13px] font-semibold text-ink-2 transition-colors outline-none hover:border-ink-3 hover:bg-card hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <GitCompare className="h-3.5 w-3.5" aria-hidden />
          Compare
        </button>
        <button
          type="button"
          onClick={toggleSaved}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${schoolName} from saved` : `Save ${schoolName}`}
          className={cn(
            "inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-[13px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            isSaved
              ? "border-primary/30 bg-accent text-primary"
              : "border-line bg-surface-2 text-ink-2 hover:border-ink-3 hover:bg-card hover:text-foreground"
          )}
        >
          <Heart className={cn("h-3.5 w-3.5", isSaved && "fill-current")} aria-hidden />
          {isSaved ? "Saved" : "Save"}
        </button>
      </div>

      {/* Trust footer */}
      {(enquiryCount !== undefined || responseTime) && claimStatus !== "unclaimed" && (
        <div className="flex items-center gap-2.5 border-t border-border bg-surface-2 px-6 py-3 text-xs text-ink-3">
          <ShieldCheck className="h-4 w-4 flex-shrink-0 text-success" aria-hidden />
          <span>
            {enquiryCount !== undefined && (
              <strong className="font-bold text-foreground tabular">{enquiryCount.toLocaleString("en-IN")} parent enquiries</strong>
            )}
            {enquiryCount !== undefined && " platform-tracked in 30 days"}
            {responseTime && (
              <>
                {enquiryCount !== undefined ? " · " : ""}
                Responds in {responseTime}
              </>
            )}
          </span>
        </div>
      )}

      {/* Source / freshness meta */}
      {(sourceNote || updatedLabel || reportHref) && (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-border bg-surface-2 px-6 py-2.5 text-[11px] text-ink-3">
          {sourceNote && <span>{sourceNote}</span>}
          {updatedLabel && (
            <>
              <span className="h-[3px] w-[3px] rounded-full bg-ink-4" aria-hidden />
              <span>{updatedLabel}</span>
            </>
          )}
          {reportHref && (
            <>
              <span className="h-[3px] w-[3px] rounded-full bg-ink-4" aria-hidden />
              <a href={reportHref} className="underline underline-offset-2 hover:no-underline">
                Report
              </a>
            </>
          )}
        </div>
      )}
    </aside>
  );
}

export default QuickContactCard;
