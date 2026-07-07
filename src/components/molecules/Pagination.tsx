import { forwardRef, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Pagination — the results-navigation molecule used on Super Schools listing
 * pages (e.g. "10 preschools per page"). Renders a Previous/Next pair around a
 * windowed run of page numbers with ellipsis gaps, a highlighted active page,
 * and disabled boundary controls. Fully controlled: the parent owns `page`.
 */

/** One rendered slot in the control: either a page number or an ellipsis gap. */
type PageItem = number | "gap";

/**
 * Build the page window. Always shows first & last page; keeps `siblingCount`
 * pages either side of the current page; inserts a `"gap"` where pages are
 * skipped. Never renders a gap in place of a single hidden page.
 */
export function getPaginationRange(
  currentPage: number,
  totalPages: number,
  siblingCount = 1
): PageItem[] {
  // Numbers we always try to show: first, last, current +/- siblings, and the
  // two boundary neighbours so a gap only appears when >1 page is hidden.
  const totalNumbers = siblingCount * 2 + 5;
  if (totalPages <= totalNumbers) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSibling = Math.max(currentPage - siblingCount, 1);
  const rightSibling = Math.min(currentPage + siblingCount, totalPages);

  const showLeftGap = leftSibling > 2;
  const showRightGap = rightSibling < totalPages - 1;

  const items: PageItem[] = [1];

  if (showLeftGap) {
    items.push("gap");
  } else {
    for (let p = 2; p < leftSibling; p++) items.push(p);
  }

  for (let p = leftSibling; p <= rightSibling; p++) {
    if (p !== 1 && p !== totalPages) items.push(p);
  }

  if (showRightGap) {
    items.push("gap");
  } else {
    for (let p = rightSibling + 1; p < totalPages; p++) items.push(p);
  }

  if (totalPages > 1) items.push(totalPages);

  return items;
}

export interface PaginationProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Current 1-based active page (controlled). */
  page: number;
  /** Total number of pages. */
  totalPages: number;
  /** Called with the next page when a control is activated. */
  onPageChange: (page: number) => void;
  /** Pages kept either side of the active page before collapsing to a gap. */
  siblingCount?: number;
  /** Accessible label for the surrounding `<nav>`. */
  "aria-label"?: string;
}

const pillBase =
  "inline-flex h-[38px] min-w-[38px] items-center justify-center rounded-full px-2.5 text-sm font-semibold transition-all outline-none tabular focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/**
 * Pagination control. Renders a `<nav>` with an ordered list of Prev, page
 * numbers / gaps, and Next. Boundary controls disable at the first/last page
 * and the active page carries `aria-current="page"`.
 */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  function Pagination(
    {
      page,
      totalPages,
      onPageChange,
      siblingCount = 1,
      className,
      "aria-label": ariaLabel = "Results pagination",
      ...props
    },
    ref
  ) {
    const range = useMemo(
      () => getPaginationRange(page, totalPages, siblingCount),
      [page, totalPages, siblingCount]
    );

    if (totalPages <= 1) return null;

    const atStart = page <= 1;
    const atEnd = page >= totalPages;

    const goTo = (target: number) => {
      const next = Math.min(Math.max(target, 1), totalPages);
      if (next !== page) onPageChange(next);
    };

    return (
      <nav
        ref={ref}
        aria-label={ariaLabel}
        className={cn("flex justify-center", className)}
        {...props}
      >
        <ul className="flex flex-wrap items-center justify-center gap-1.5">
          <li>
            <button
              type="button"
              onClick={() => goTo(page - 1)}
              disabled={atStart}
              aria-label="Go to previous page"
              className={cn(
                pillBase,
                "border border-line bg-card text-ink-2 hover:border-primary/30 hover:bg-accent hover:text-primary",
                "disabled:pointer-events-none disabled:opacity-45"
              )}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
          </li>

          {range.map((item, i) =>
            item === "gap" ? (
              <li key={`gap-${i}`} aria-hidden>
                <span className="inline-flex h-[38px] min-w-[38px] items-center justify-center text-sm font-semibold text-ink-4 select-none">
                  &#8230;
                </span>
              </li>
            ) : (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => goTo(item)}
                  aria-current={item === page ? "page" : undefined}
                  aria-label={
                    item === page ? `Page ${item}, current page` : `Go to page ${item}`
                  }
                  className={cn(
                    pillBase,
                    item === page
                      ? "cursor-default border border-primary bg-primary text-primary-foreground shadow-ds-sm"
                      : "border border-line bg-card text-ink-2 hover:border-primary/30 hover:bg-accent hover:text-primary"
                  )}
                >
                  {item}
                </button>
              </li>
            )
          )}

          <li>
            <button
              type="button"
              onClick={() => goTo(page + 1)}
              disabled={atEnd}
              aria-label="Go to next page"
              className={cn(
                pillBase,
                "border border-line bg-card text-ink-2 hover:border-primary/30 hover:bg-accent hover:text-primary",
                "disabled:pointer-events-none disabled:opacity-45"
              )}
            >
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </li>
        </ul>
      </nav>
    );
  }
);

export default Pagination;
