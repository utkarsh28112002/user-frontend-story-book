import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  ReactNode
} from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

/**
 * Tabs — the underline-style section switcher used across the Super Schools user
 * side (the sub-navigation on a preschool detail page: Overview · Fees · Admissions
 * · Reviews). Built on Radix Tabs so it is fully keyboard operable — arrow keys move
 * between tabs, `Home`/`End` jump to the first/last, and the active tab is exposed via
 * `aria-selected` with `role="tab"` / `role="tabpanel"` wiring handled for you.
 *
 * Two ways to use it:
 * 1. **Convenience** — pass an `items` array (`{ value, label, icon?, content }`) to
 *    {@link Tabs} and it renders the list + panels for you.
 * 2. **Composition** — import the primitives ({@link TabsRoot}, {@link TabsList},
 *    {@link TabsTrigger}, {@link TabsContent}) for full control over layout.
 */

/** Re-exported Radix root for full-control composition. */
export const TabsRoot = TabsPrimitive.Root;

/**
 * The horizontal tab bar. Renders a bottom hairline; the active trigger paints a
 * 2px brand underline that sits flush on top of it. Scrolls horizontally (no
 * scrollbar) when the labels overflow on narrow screens.
 */
export const TabsList = forwardRef<
  ElementRef<typeof TabsPrimitive.List>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(function TabsList({ className, ...props }, ref) {
  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(
        "flex items-stretch gap-7 overflow-x-auto border-b border-line",
        "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
      {...props}
    />
  );
});

/**
 * A single tab. Inactive: ink-3, transparent underline. Hover: darkens to ink.
 * Active: brand text + 2px brand underline. Focus-visible shows the standard ring.
 */
export const TabsTrigger = forwardRef<
  ElementRef<typeof TabsPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(function TabsTrigger({ className, children, ...props }, ref) {
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        "-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 border-transparent",
        "py-3.5 text-sm font-semibold text-ink-3 outline-none transition-colors",
        "hover:text-foreground",
        "data-[state=active]:border-primary data-[state=active]:text-primary",
        "focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </TabsPrimitive.Trigger>
  );
});

/** A tab panel. Padded from the bar and fades in when its tab becomes active. */
export const TabsContent = forwardRef<
  ElementRef<typeof TabsPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(function TabsContent({ className, ...props }, ref) {
  return (
    <TabsPrimitive.Content
      ref={ref}
      className={cn(
        "mt-4 text-[15px] text-ink-2 outline-none",
        "data-[state=active]:animate-in data-[state=active]:fade-in-0",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:rounded-md",
        className
      )}
      {...props}
    />
  );
});

/** One entry in the convenience {@link Tabs} API. */
export interface TabItem {
  /** Stable value used for selection / `defaultValue`. */
  value: string;
  /** The visible tab label. */
  label: ReactNode;
  /** Optional leading icon (e.g. a lucide glyph). */
  icon?: ReactNode;
  /** The panel body shown when this tab is active. */
  content: ReactNode;
  /** Disable this tab. */
  disabled?: boolean;
}

export interface TabsProps
  extends Omit<ComponentPropsWithoutRef<typeof TabsPrimitive.Root>, "children"> {
  /** The tabs to render, in order. */
  items: TabItem[];
  /** Uncontrolled initial tab (defaults to the first item). */
  defaultValue?: string;
  /** Extra classes for the tab list bar. */
  listClassName?: string;
}

/**
 * Convenience wrapper — renders an underline tab bar plus one panel per item.
 * For custom layouts, compose {@link TabsRoot} / {@link TabsList} /
 * {@link TabsTrigger} / {@link TabsContent} directly instead.
 */
export const Tabs = forwardRef<ElementRef<typeof TabsPrimitive.Root>, TabsProps>(
  function Tabs({ items, defaultValue, className, listClassName, ...props }, ref) {
    return (
      <TabsPrimitive.Root
        ref={ref}
        defaultValue={defaultValue ?? items[0]?.value}
        className={cn("w-full", className)}
        {...props}
      >
        <TabsList className={listClassName}>
          {items.map((item) => (
            <TabsTrigger key={item.value} value={item.value} disabled={item.disabled}>
              {item.icon}
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {items.map((item) => (
          <TabsContent key={item.value} value={item.value}>
            {item.content}
          </TabsContent>
        ))}
      </TabsPrimitive.Root>
    );
  }
);

export default Tabs;
