"use client";

import { forwardRef, useCallback, useEffect, useRef, useState, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * ScrollSpySubnav — a sticky, horizontally-scrolling section subnav for long
 * detail pages (e.g. the preschool detail page). It highlights the section the
 * reader is currently viewing via an `IntersectionObserver` scroll-spy, and
 * smooth-scrolls to a section — offset by the sticky header height — on click.
 *
 * The observed targets are plain page elements referenced by `id`; give each
 * target `scroll-margin-top: {scrollOffset}px` so its heading is not tucked
 * under the sticky bar after a jump (the component also applies the offset
 * manually, so this is belt-and-braces).
 */
export interface ScrollSpyItem {
  /** `id` of the section element on the page this tab points to. */
  id: string;
  /** Visible tab label. */
  label: string;
}

export interface ScrollSpySubnavProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Ordered list of sections — must match the top-to-bottom order on the page. */
  items: ScrollSpyItem[];
  /** Sticky-header height in px used as the active-line + smooth-scroll offset. */
  scrollOffset?: number;
  /** Pin the bar to the top of the scroll container. */
  sticky?: boolean;
  /** Section highlighted before the first scroll event (defaults to the first item). */
  defaultActiveId?: string;
  /** Fired whenever the active section changes. */
  onActiveChange?: (id: string) => void;
}

export const ScrollSpySubnav = forwardRef<HTMLElement, ScrollSpySubnavProps>(
  function ScrollSpySubnav(
    {
      items,
      scrollOffset = 80,
      sticky = true,
      defaultActiveId,
      onActiveChange,
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) {
    const [activeId, setActiveId] = useState<string | undefined>(
      defaultActiveId ?? items[0]?.id
    );

    // Keep the latest active id readable inside the observer callback without
    // re-subscribing the observer on every change.
    const activeRef = useRef(activeId);
    useEffect(() => {
      activeRef.current = activeId;
    }, [activeId]);

    const onActiveChangeRef = useRef(onActiveChange);
    useEffect(() => {
      onActiveChangeRef.current = onActiveChange;
    }, [onActiveChange]);

    // Scroll-spy: observe every section and mark the top-most one whose heading
    // has crossed the active line (scrollOffset from the top of the viewport).
    useEffect(() => {
      if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;

      const ratios = new Map<string, number>();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
          // The active tab is the first section (in page order) still inside the
          // spy band — this stays correct even for short/collapsed sections.
          let next: string | undefined;
          for (const item of items) {
            if ((ratios.get(item.id) ?? 0) > 0) {
              next = item.id;
              break;
            }
          }
          if (next && next !== activeRef.current) {
            setActiveId(next);
            onActiveChangeRef.current?.(next);
          }
        },
        // Band from the sticky-header line down to ~45% of the viewport.
        { rootMargin: `-${scrollOffset}px 0px -55% 0px`, threshold: [0, 0.25, 0.5, 1] }
      );

      for (const item of items) {
        const el = typeof document !== "undefined" ? document.getElementById(item.id) : null;
        if (el) observer.observe(el);
      }
      return () => observer.disconnect();
    }, [items, scrollOffset]);

    const handleClick = useCallback(
      (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        if (typeof document === "undefined") return;
        const el = document.getElementById(id);
        if (!el) return; // let the browser handle the plain anchor jump
        event.preventDefault();
        const top = el.getBoundingClientRect().top + window.scrollY - scrollOffset;
        window.scrollTo({ top, behavior: "smooth" });
        if (window.history?.replaceState) window.history.replaceState(null, "", `#${id}`);
        setActiveId(id);
        onActiveChangeRef.current?.(id);
      },
      [scrollOffset]
    );

    return (
      <nav
        ref={ref}
        aria-label={ariaLabel ?? "Page sections"}
        className={cn(
          "w-full border-b border-line bg-card/90 backdrop-blur supports-[backdrop-filter]:bg-card/75",
          sticky && "sticky top-0 z-40",
          className
        )}
        {...props}
      >
        <div className="mx-auto flex max-w-6xl items-center px-4 sm:px-6 lg:px-10">
          <div className="flex flex-1 gap-7 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {items.map((item) => {
              const active = item.id === activeId;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  onClick={(event) => handleClick(event, item.id)}
                  className={cn(
                    "whitespace-nowrap rounded-sm border-b-2 py-[18px] text-sm font-semibold outline-none transition-colors",
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    active
                      ? "border-primary text-primary"
                      : "border-transparent text-ink-3 hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    );
  }
);

export default ScrollSpySubnav;
