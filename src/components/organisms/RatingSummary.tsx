"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Search, ShieldCheck, Star } from "lucide-react";
import { RatingStars } from "@/components/atoms/RatingStars";
import { Tag } from "@/components/atoms/Tag";
import { Input } from "@/components/atoms/Input";
import { Button } from "@/components/atoms/Button";
import { Select } from "@/components/atoms/Select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/molecules/Dialog";
import { cn } from "@/lib/utils";

/**
 * RatingSummary — the reviews-overview organism for the Super Schools preschool
 * detail page. It pairs a big **overall score** + fractional {@link RatingStars}
 * with a **per-star distribution** of bars and a review count, then exposes a
 * "See all reviews" action that opens a {@link Dialog} of every parent review
 * with **theme-chip filtering** ({@link Tag}), **search** ({@link Input}) and
 * **sort** ({@link Select}).
 *
 * Everything is functional: theme chips and the search box narrow the list in
 * real time, sort reorders it (most recent / highest / lowest), tapping a theme
 * in the "What parents mention most" rail opens the dialog pre-filtered, and an
 * empty state appears when nothing matches.
 */

/** A whole-star bucket in the rating distribution (e.g. 128 reviews gave 5★). */
export interface RatingDistributionBucket {
  /** Star value for this row, 1–5. */
  stars: number;
  /** Number of reviews that gave this star rating. */
  count: number;
}

/** A recurring theme parents mention, used for the filter chips. */
export interface RatingTheme {
  /** Stable key referenced by {@link RatingReview.themes}. */
  key: string;
  /** Human label rendered on the chip (e.g. "Teachers"). */
  label: string;
  /** How many reviews mention this theme (shown as a count pill). */
  count: number;
}

/** A single parent review shown inside the reviews dialog. */
export interface RatingReview {
  /** Stable id (React key). */
  id: string;
  /** Reviewer display name, e.g. "Anjali R." */
  author: string;
  /** Optional avatar initials; derived from `author` when omitted. */
  initials?: string;
  /** Context line, e.g. "February 2026 · Parent of Nursery". */
  date: string;
  /** Whole-star rating 1–5. */
  rating: number;
  /** The review body. */
  text: string;
  /** Theme keys this review is tagged with (drives chip filtering). */
  themes?: string[];
  /** Sortable recency key (e.g. 202602 for Feb 2026); falls back to array order. */
  sortDate?: number;
}

export type RatingSort = "recent" | "high" | "low";

export interface RatingSummaryProps {
  /** Section heading. @default "Parent reviews" */
  title?: string;
  /** Optional supporting line under the heading. */
  subtitle?: ReactNode;
  /** Overall score, 0–5 (fractional allowed, e.g. 4.5). */
  score: number;
  /** Total number of reviews. */
  reviewCount: number;
  /** Per-star distribution rows; any missing star is treated as 0. */
  distribution: RatingDistributionBucket[];
  /** Full review list rendered inside the "see all" dialog. */
  reviews: RatingReview[];
  /** Optional "what parents mention most" theme chips. */
  themes?: RatingTheme[];
  /** Link target for "How we verify reviews". */
  verifyHref?: string;
  /** Fires whenever the reviews dialog is opened. */
  onSeeAllReviews?: () => void;
  className?: string;
}

const SORT_OPTIONS = [
  { value: "recent", label: "Most recent" },
  { value: "high", label: "Highest rated" },
  { value: "low", label: "Lowest rated" }
];

function initialsFrom(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

/** One row of the per-star distribution bar chart. */
function StarBar({ stars, count, total }: { stars: number; count: number; total: number }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 text-[13px]">
      <span className="inline-flex w-8 items-center gap-1 font-semibold text-ink-2 tabular">
        {stars}
        <Star className="h-3 w-3 fill-rating text-rating" aria-hidden />
      </span>
      <div
        className="h-2 overflow-hidden rounded-full bg-surface-2"
        role="img"
        aria-label={`${count} reviews rated ${stars} out of 5`}
      >
        <div
          className="h-full rounded-full bg-rating transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-10 text-right text-ink-3 tabular">
        {count.toLocaleString("en-IN")}
      </span>
    </div>
  );
}

/** A read-only theme pill on a review card (not interactive). */
function ReviewTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-semibold text-ink-3">
      {children}
    </span>
  );
}

function ReviewCard({
  review,
  themeLabels
}: {
  review: RatingReview;
  themeLabels: Record<string, string>;
}) {
  const initials = review.initials ?? initialsFrom(review.author);
  return (
    <article className="rounded-lg border border-line bg-card p-4">
      <div className="mb-2.5 flex items-center gap-3">
        <span
          aria-hidden
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-[13px] font-bold text-primary-foreground"
        >
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-foreground">
            {review.author}
          </div>
          <div className="truncate text-xs text-ink-3">{review.date}</div>
        </div>
        <RatingStars value={review.rating} size="sm" />
      </div>
      <p className="text-sm leading-relaxed text-ink-2">&ldquo;{review.text}&rdquo;</p>
      {review.themes && review.themes.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {review.themes.map((t) => (
            <ReviewTag key={t}>{themeLabels[t] ?? t}</ReviewTag>
          ))}
        </div>
      )}
    </article>
  );
}

export function RatingSummary({
  title = "Parent reviews",
  subtitle,
  score,
  reviewCount,
  distribution,
  reviews,
  themes = [],
  verifyHref,
  onSeeAllReviews,
  className
}: RatingSummaryProps) {
  const [open, setOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<RatingSort>("recent");

  const themeLabels = useMemo(
    () => Object.fromEntries(themes.map((t) => [t.key, t.label])),
    [themes]
  );

  // Normalise the distribution to a full 5→1 ladder so gaps render as empty bars.
  const bars = useMemo(() => {
    const byStar = new Map(distribution.map((d) => [d.stars, d.count]));
    return [5, 4, 3, 2, 1].map((stars) => ({ stars, count: byStar.get(stars) ?? 0 }));
  }, [distribution]);
  const barTotal = useMemo(() => bars.reduce((sum, b) => sum + b.count, 0), [bars]);

  const visibleReviews = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = reviews.filter((r) => {
      const matchesTheme = !activeTheme || (r.themes?.includes(activeTheme) ?? false);
      const matchesQuery =
        !q ||
        r.text.toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q) ||
        (r.themes ?? []).some((t) => (themeLabels[t] ?? t).toLowerCase().includes(q));
      return matchesTheme && matchesQuery;
    });
    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sort === "high") return b.rating - a.rating;
      if (sort === "low") return a.rating - b.rating;
      return (b.sortDate ?? 0) - (a.sortDate ?? 0);
    });
    return sorted;
  }, [reviews, activeTheme, query, sort, themeLabels]);

  function openReviews(theme: string | null) {
    setActiveTheme(theme);
    setQuery("");
    setSort("recent");
    setOpen(true);
    onSeeAllReviews?.();
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) onSeeAllReviews?.();
  }

  return (
    <section
      aria-label={title}
      className={cn(
        "rounded-xl border border-border bg-card p-5 shadow-ds-sm sm:p-6",
        className
      )}
    >
      <div className="mb-5">
        <h2 className="text-lg font-bold tracking-[-0.02em] text-foreground">{title}</h2>
        {subtitle && <p className="mt-1 text-[13px] text-ink-3">{subtitle}</p>}
      </div>

      {/* Overview: big score card + per-star bars */}
      <div className="grid gap-6 sm:grid-cols-[minmax(160px,200px)_1fr] sm:items-center">
        <div className="grid place-items-center gap-1.5 rounded-lg bg-surface-2 p-5 text-center">
          <div className="flex items-end gap-0.5 leading-none">
            <span className="text-5xl font-bold tracking-[-0.03em] text-foreground tabular">
              {score.toFixed(1)}
            </span>
            <span className="mb-1 text-[22px] font-medium text-ink-3">/5</span>
          </div>
          <RatingStars value={score} size="md" />
          <div className="text-[12.5px] text-ink-3 tabular">
            {reviewCount.toLocaleString("en-IN")} reviews
          </div>
        </div>

        <div className="grid gap-2">
          {bars.map((b) => (
            <StarBar key={b.stars} stars={b.stars} count={b.count} total={barTotal} />
          ))}
        </div>
      </div>

      {/* "What parents mention most" theme rail — tap to open pre-filtered */}
      {themes.length > 0 && (
        <div className="mt-6 rounded-lg border border-line bg-surface-2 p-4">
          <div className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.04em] text-ink-3">
            What parents mention most
          </div>
          <div className="flex flex-wrap gap-2">
            {themes.map((t) => (
              <Tag
                key={t.key}
                selected={false}
                onClick={() => openReviews(t.key)}
                aria-label={`Read ${t.count} reviews about ${t.label}`}
              >
                {t.label}
                <span className="ml-0.5 rounded-full bg-surface-2 px-1.5 text-[11px] font-bold text-ink-3 tabular">
                  {t.count}
                </span>
              </Tag>
            ))}
          </div>
        </div>
      )}

      {/* CTA row */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" onClick={() => openReviews(null)}>
          See all {reviewCount.toLocaleString("en-IN")} reviews
        </Button>
        {verifyHref && (
          <a
            href={verifyHref}
            className="inline-flex items-center gap-1.5 text-[12.5px] text-ink-3 underline-offset-2 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ShieldCheck className="h-4 w-4 text-success" aria-hidden />
            How we verify reviews
          </a>
        )}
      </div>

      {/* Reviews dialog: theme chips + search + sort + scrollable list */}
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-2xl gap-0 p-0">
          <DialogHeader className="border-b border-line p-5 pr-12">
            <DialogTitle>All {reviewCount.toLocaleString("en-IN")} reviews</DialogTitle>
            <DialogDescription>
              {activeTheme
                ? `Showing reviews mentioning ${themeLabels[activeTheme] ?? activeTheme}.`
                : "Every verified parent review for this preschool."}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-3 border-b border-line p-5">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leftIcon={<Search className="h-4 w-4" aria-hidden />}
              placeholder="Search reviews — e.g. transport, food, settling in…"
              aria-label="Search reviews"
              sizeVariant="sm"
            />
            {themes.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <Tag
                  size="sm"
                  selected={activeTheme === null}
                  onClick={() => setActiveTheme(null)}
                >
                  All
                </Tag>
                {themes.map((t) => (
                  <Tag
                    key={t.key}
                    size="sm"
                    selected={activeTheme === t.key}
                    onClick={() =>
                      setActiveTheme((cur) => (cur === t.key ? null : t.key))
                    }
                  >
                    {t.label}
                    <span
                      className={cn(
                        "ml-0.5 rounded-full px-1.5 text-[11px] font-bold tabular",
                        activeTheme === t.key
                          ? "bg-white/20 text-primary-foreground"
                          : "bg-surface-2 text-ink-3"
                      )}
                    >
                      {t.count}
                    </span>
                  </Tag>
                ))}
              </div>
            )}
            <div className="flex items-center justify-between gap-3">
              <span className="text-[12.5px] text-ink-3 tabular">
                {visibleReviews.length.toLocaleString("en-IN")}{" "}
                {visibleReviews.length === 1 ? "review" : "reviews"}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[12.5px] font-semibold text-ink-3">Sort</span>
                <Select
                  value={sort}
                  onValueChange={(v) => setSort(v as RatingSort)}
                  options={SORT_OPTIONS}
                  fullWidth={false}
                  sizeVariant="sm"
                  aria-label="Sort reviews"
                  className="w-[150px]"
                />
              </div>
            </div>
          </div>

          <div className="grid max-h-[min(60vh,520px)] gap-3 overflow-y-auto p-5">
            {visibleReviews.length > 0 ? (
              visibleReviews.map((r) => (
                <ReviewCard key={r.id} review={r} themeLabels={themeLabels} />
              ))
            ) : (
              <p className="py-10 text-center text-sm text-ink-3">
                No reviews match your search.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default RatingSummary;
