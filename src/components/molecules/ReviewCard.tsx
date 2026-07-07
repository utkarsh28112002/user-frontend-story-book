import { forwardRef, HTMLAttributes } from "react";
import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/atoms/Avatar";
import { RatingStars } from "@/components/atoms/RatingStars";
import { Tag } from "@/components/atoms/Tag";

/**
 * ReviewCard — a single parent review on the Super Schools preschool detail page.
 * Mirrors the detail-page `.review-card`: a monogram avatar ("AR" / "VK"), the
 * parent's name and date/role, a star row, the quoted review body and a row of
 * theme tags ("Teachers", "Safety", "Cleanliness"). Composes the existing
 * `Avatar`, `RatingStars` and `Tag` atoms so type, tone and spacing stay in sync.
 */
export interface ReviewCardProps
  extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Parent's display name, e.g. "Anjali R." */
  authorName: string;
  /** Monogram initials for the avatar, e.g. "AR". */
  initials: string;
  /** Date and/or role line, e.g. "February 2026 · Parent of Nursery". */
  dateOrRole: string;
  /** Rating from 0–5; fractional values fill proportionally. */
  rating: number;
  /** The review body / quote text (rendered inside quotation marks). */
  quote: string;
  /** Theme tags mentioned in the review, e.g. ["Teachers", "Safety"]. */
  themeTags?: string[];
  /** When true, shows a "Verified parent" trust marker beside the name. */
  verified?: boolean;
  /** Fires when a theme tag is pressed (e.g. to filter reviews by theme). */
  onThemeSelect?: (theme: string) => void;
}

export const ReviewCard = forwardRef<HTMLElement, ReviewCardProps>(
  function ReviewCard(
    {
      authorName,
      initials,
      dateOrRole,
      rating,
      quote,
      themeTags,
      verified = false,
      onThemeSelect,
      className,
      ...props
    },
    ref
  ) {
    return (
      <article
        ref={ref}
        className={cn(
          "rounded-xl border border-line bg-card p-[18px]",
          className
        )}
        {...props}
      >
        <div className="mb-2.5 flex items-center gap-2.5">
          <Avatar name={authorName} initials={initials} tone="ink" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-[13.5px] font-semibold text-foreground">
                {authorName}
              </span>
              {verified && (
                <span
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-success"
                  title="Verified parent"
                >
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                  <span className="sr-only">Verified parent</span>
                </span>
              )}
            </div>
            <div className="truncate text-xs text-ink-3">{dateOrRole}</div>
          </div>
          <RatingStars value={rating} size="sm" />
        </div>

        <p className="text-sm leading-[1.55] text-ink-2">{`“${quote}”`}</p>

        {themeTags && themeTags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {themeTags.map((theme) => (
              <Tag
                key={theme}
                size="sm"
                onClick={onThemeSelect ? () => onThemeSelect(theme) : undefined}
              >
                {theme}
              </Tag>
            ))}
          </div>
        )}
      </article>
    );
  }
);

export default ReviewCard;
