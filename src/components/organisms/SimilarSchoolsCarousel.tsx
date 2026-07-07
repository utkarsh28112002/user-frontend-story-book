import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PropertyCard, type PropertyCardProps } from "@/components/molecules/PropertyCard";

/**
 * SimilarSchoolsCarousel — the "Other preschools nearby" / "Similar schools"
 * organism from the SuperSchools preschool detail page (organism).
 *
 * A heading + optional "browse all" link, then a horizontal, snap-scrolling
 * embla carousel of {@link PropertyCard}s with prev/next arrow controls. On the
 * live pages this section is a responsive grid that collapses to a horizontal
 * snap-scroller on narrow screens; here it is a single, always-swipeable snap
 * carousel with keyboard-operable arrows that disable at the ends.
 *
 * Composes: `PropertyCard` (which itself composes RatingStars/Badge/SaveHeartButton).
 */

/** One school in the carousel — the full PropertyCard prop set, keyed by `id`. */
export interface SimilarSchool extends PropertyCardProps {
  /** Stable key for the card. */
  id: string;
}

export interface SimilarSchoolsCarouselProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Section heading (e.g. "Other preschools nearby"). */
  heading?: string;
  /** Optional supporting line under the heading. */
  subheading?: string;
  /** Optional "browse all" link shown top-right of the heading row. */
  browseAllHref?: string;
  /** Label for the browse-all link. */
  browseAllLabel?: string;
  /** The schools to render as cards. */
  schools: SimilarSchool[];
  /** Fires with a school's saved state when its heart toggles. */
  onSaveToggle?: (id: string, saved: boolean) => void;
}

export function SimilarSchoolsCarousel({
  className,
  heading = "Other preschools nearby",
  subheading,
  browseAllHref,
  browseAllLabel = "Browse all",
  schools,
  onSaveToggle,
  ...props
}: SimilarSchoolsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps"
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      className={cn("w-full border-t border-line pt-10", className)}
      aria-roledescription="carousel"
      aria-label={heading}
      {...props}
    >
      {/* ---- Heading row ---- */}
      <div className="mb-4 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] text-foreground">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-1 text-sm text-ink-3">{subheading}</p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {browseAllHref && (
            <a
              href={browseAllHref}
              className="hidden text-[13px] font-semibold text-foreground underline underline-offset-4 outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:inline"
            >
              {browseAllLabel}
            </a>
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              disabled={!canPrev}
              aria-label="Previous schools"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-ink-2 shadow-ds-sm outline-none transition-all hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              disabled={!canNext}
              aria-label="Next schools"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-ink-2 shadow-ds-sm outline-none transition-all hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* ---- Track ---- */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex touch-pan-y">
          {schools.map(({ id, onSaveToggle: cardSave, ...card }) => (
            <div
              key={id}
              role="group"
              aria-roledescription="slide"
              className="min-w-0 shrink-0 grow-0 basis-[78%] pl-4 sm:basis-[45%] lg:basis-1/3 xl:basis-1/4"
            >
              <PropertyCard
                {...card}
                className="max-w-none"
                onSaveToggle={(saved) => {
                  cardSave?.(saved);
                  onSaveToggle?.(id, saved);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {browseAllHref && (
        <a
          href={browseAllHref}
          className="mt-4 inline-flex text-[13px] font-semibold text-primary underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:hidden"
        >
          {browseAllLabel}
        </a>
      )}
    </section>
  );
}

export default SimilarSchoolsCarousel;
