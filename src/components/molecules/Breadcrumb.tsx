import { Fragment, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Breadcrumb — the location trail molecule of the Super Schools user-side design
 * system. It mirrors the `.crumb` nav on the preschool detail pages: a horizontal
 * trail of links separated by a chevron, ending in the current page rendered as
 * plain (non-link) text. Semantic `<nav aria-label>` + ordered list, with the last
 * crumb carrying `aria-current="page"`.
 */
export interface BreadcrumbItem {
  /** Visible label, e.g. "Electronic City". */
  label: ReactNode;
  /** Destination. Omit (or leave off the last item) to render as current-page text. */
  href?: string;
}

export interface BreadcrumbProps
  extends Omit<React.ComponentPropsWithoutRef<"nav">, "children"> {
  /** Ordered trail from root → current page. The last item is treated as the current page. */
  items: BreadcrumbItem[];
  /** Separator rendered between crumbs. Defaults to a chevron; the product also uses `›`. */
  separator?: ReactNode;
  /** Accessible label for the landmark nav. */
  "aria-label"?: string;
}

/**
 * Renders an accessible breadcrumb trail. The final item is always rendered as the
 * current page (non-interactive, `aria-current="page"`) even if it carries an `href`.
 */
export function Breadcrumb({
  items,
  separator,
  className,
  "aria-label": ariaLabel = "Breadcrumb",
  ...props
}: BreadcrumbProps) {
  const sep = separator ?? (
    <ChevronRight className="h-3.5 w-3.5 text-ink-4" aria-hidden />
  );

  return (
    <nav aria-label={ariaLabel} className={cn("text-[13px]", className)} {...props}>
      <ol className="flex flex-wrap items-center gap-2 text-ink-3">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isLink = !isLast && !!item.href;

          return (
            <Fragment key={index}>
              <li className="inline-flex items-center">
                {isLink ? (
                  <a
                    href={item.href}
                    className="rounded-sm outline-none transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={cn(isLast && "font-medium text-foreground")}
                  >
                    {item.label}
                  </span>
                )}
              </li>
              {!isLast && (
                <li
                  aria-hidden
                  className="inline-flex select-none items-center text-[11px] text-ink-4"
                >
                  {sep}
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
