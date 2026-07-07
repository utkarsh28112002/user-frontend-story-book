import { forwardRef, type ReactNode } from "react";
import { BadgeCheck, MapPin, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";
import { RatingStars } from "@/components/atoms/RatingStars";
import { Badge } from "@/components/atoms/Badge";
import { SaveHeartButton } from "@/components/atoms/SaveHeartButton";

/**
 * PropertyCard — THE canonical Super Schools school card (molecule).
 *
 * A media-topped, whole-card link that mirrors the `listing-card` / `scard`
 * pattern from the SuperSchools listing + homepage: a cover photo with an
 * overlaid **fractional {@link RatingStars} pill** (top-left) and a
 * {@link SaveHeartButton} (top-right), an on-media **admission {@link Badge}**,
 * then a body with an optional ranking-**tier** badge, the school name (with a
 * verified check), a location/commute meta row, program tags, a description and
 * a "from" fee. The entire card is a link (via a stretched anchor) so it stays
 * one large tap target, while the save heart and any CTA float above it as
 * independently-clickable controls.
 *
 * Composes: `RatingStars`, `Badge`, `SaveHeartButton`.
 */

/** Ranking tier → pill classes (tokens: `tier-{s,a,b,c}`). */
const TIER_CLASSES = {
  s: "bg-tier-s/10 text-tier-s",
  a: "bg-tier-a/10 text-tier-a",
  b: "bg-tier-b/10 text-tier-b",
  c: "bg-tier-c/10 text-tier-c"
} as const;

export type PropertyTier = keyof typeof TIER_CLASSES;

export interface PropertyCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onToggle" | "title"> {
  /** Destination the whole card links to. */
  href: string;
  /** School name — rendered as the (stretched) link + heading. */
  name: string;
  /** Cover image source. */
  imageSrc: string;
  /** Alt text for the cover image (defaults to the school name). */
  imageAlt?: string;

  /** Parent rating 0–5 (fractional). Omit to hide the rating pill. */
  rating?: number;
  /** Review count shown beside the rating. */
  reviewCount?: number;

  /** Admission status shown as an on-media pill (e.g. "Admissions open"). */
  admissionStatus?: string;
  /** Colour intent of the admission pill. */
  admissionTone?: "open" | "closed" | "waitlist";

  /** Ranking tier badge (homepage rank). Omit to hide. */
  tier?: PropertyTier;
  /** Label for the tier badge (defaults to `Tier {S|A|B|C}`). */
  tierLabel?: string;

  /** Shows a verified check beside the name. */
  verified?: boolean;

  /** Locality / area line (e.g. "Koramangala, Bengaluru"). */
  location?: string;
  /** Optional commute distance (e.g. "2.4 km"). */
  distance?: string;

  /** Program / category tags (e.g. Playgroup, Montessori). */
  tags?: string[];
  /** Short blurb, clamped to two lines. */
  description?: string;

  /** Lowest fee amount in INR (e.g. 40000). Omit to hide the fee. */
  feeFrom?: number;
  /** Fee period suffix. */
  feePeriod?: "year" | "month" | "term";
  /** Currency symbol (defaults to ₹). */
  currency?: string;

  /** Controlled saved state for the heart. */
  saved?: boolean;
  /** Initial saved state when uncontrolled. */
  defaultSaved?: boolean;
  /** Fires with the next saved value on toggle. */
  onSaveToggle?: (saved: boolean) => void;

  /** Optional trailing CTA in the footer (floats above the card link). */
  cta?: ReactNode;
}

const ADMISSION_TONE = {
  open: "text-success",
  waitlist: "text-warning",
  closed: "text-ink-3"
} as const;

function formatFee(amount: number, currency: string): string {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

export const PropertyCard = forwardRef<HTMLElement, PropertyCardProps>(
  function PropertyCard(
    {
      className,
      href,
      name,
      imageSrc,
      imageAlt,
      rating,
      reviewCount,
      admissionStatus,
      admissionTone = "open",
      tier,
      tierLabel,
      verified = false,
      location,
      distance,
      tags,
      description,
      feeFrom,
      feePeriod = "year",
      currency = "₹",
      saved,
      defaultSaved,
      onSaveToggle,
      cta,
      ...props
    },
    ref
  ) {
    const resolvedTierLabel = tierLabel ?? (tier ? `Tier ${tier.toUpperCase()}` : "");

    return (
      <article
        ref={ref}
        className={cn(
          "group relative flex w-full max-w-sm flex-col overflow-hidden rounded-xl border border-line bg-card text-left shadow-ds-sm transition-all duration-200",
          "hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-ds",
          "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
          className
        )}
        {...props}
      >
        {/* ---- Media ---- */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
          <img
            src={imageSrc}
            alt={imageAlt ?? name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {/* top + bottom scrim for legibility of overlaid pills */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25"
          />

          {/* Rating pill (top-left) */}
          {rating != null && (
            <span className="absolute left-2.5 top-2.5 inline-flex items-center rounded-full bg-card/95 px-2 py-1 shadow-ds-sm backdrop-blur">
              <RatingStars
                value={rating}
                max={5}
                size="sm"
                showValue
                reviewCount={reviewCount}
              />
            </span>
          )}

          {/* Save heart (top-right) — floats above the card link */}
          <SaveHeartButton
            size="sm"
            saved={saved}
            defaultSaved={defaultSaved}
            onToggle={onSaveToggle}
            aria-label={`Save ${name}`}
            className="absolute right-2.5 top-2.5 z-10 border-transparent bg-card/90 shadow-ds-sm backdrop-blur hover:bg-card"
          />

          {/* Admission pill (bottom-left) */}
          {admissionStatus && (
            <Badge
              variant="secondary"
              className={cn(
                "absolute bottom-2.5 left-2.5 bg-card/95 shadow-ds-sm backdrop-blur",
                ADMISSION_TONE[admissionTone]
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  admissionTone === "open" && "bg-success",
                  admissionTone === "waitlist" && "bg-warning",
                  admissionTone === "closed" && "bg-ink-4"
                )}
              />
              {admissionStatus}
            </Badge>
          )}
        </div>

        {/* ---- Body ---- */}
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
          <div className="flex items-center gap-2">
            {tier && (
              <Badge
                className={cn(
                  "shrink-0 border-transparent font-bold",
                  TIER_CLASSES[tier]
                )}
              >
                {resolvedTierLabel}
              </Badge>
            )}
            {/* Stretched link — makes the whole card clickable while leaving
                the heart / CTA independently interactive. */}
            <h3 className="min-w-0 flex-1 truncate text-[17px] font-bold leading-tight tracking-[-0.02em] text-foreground">
              <a
                href={href}
                className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline"
              >
                {name}
              </a>
            </h3>
            {verified && (
              <BadgeCheck
                className="h-[18px] w-[18px] shrink-0 text-primary"
                aria-label="Verified school"
              />
            )}
          </div>

          {(location || distance) && (
            <p className="flex items-center gap-1.5 text-sm text-ink-3">
              {location && (
                <span className="inline-flex min-w-0 items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-ink-4" aria-hidden />
                  <span className="truncate">{location}</span>
                </span>
              )}
              {location && distance && (
                <span aria-hidden className="h-0.5 w-0.5 rounded-full bg-ink-4" />
              )}
              {distance && (
                <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-ink-2">
                  <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  {distance}
                </span>
              )}
            </p>
          )}

          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline" className="font-medium">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {description && (
            <p className="line-clamp-2 text-sm leading-relaxed text-ink-3">
              {description}
            </p>
          )}

          {(feeFrom != null || cta) && (
            <div className="mt-1 flex items-center justify-between gap-3 pt-1">
              {feeFrom != null ? (
                <p className="text-[15px] font-bold tracking-[-0.01em] text-foreground">
                  <span className="font-normal text-ink-3">From </span>
                  <span className="tabular">{formatFee(feeFrom, currency)}</span>
                  <span className="font-normal text-ink-3"> /{feePeriod}</span>
                </p>
              ) : (
                <span />
              )}
              {cta && <div className="relative z-10 shrink-0">{cta}</div>}
            </div>
          )}
        </div>
      </article>
    );
  }
);

export default PropertyCard;
