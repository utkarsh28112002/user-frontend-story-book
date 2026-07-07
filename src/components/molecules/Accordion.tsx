import { forwardRef, type ReactNode } from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import {
  Building2,
  ChevronDown,
  ClipboardList,
  GraduationCap,
  Home,
  ShieldCheck,
  Users,
  Wallet,
  type LucideIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Accordion — the category-themed disclosure molecule used down the length of a
 * school-detail page (Overview, Fees, Admissions, Academics, Safety, Facilities,
 * Team). Built on Radix `@radix-ui/react-accordion`, so it is fully keyboard
 * operable and manages `aria-expanded` / `role` wiring for you.
 *
 * Each item carries a `cat` (category) that paints a tinted, rounded icon tile
 * and — when a `count` is supplied — a matching pill badge, giving each section
 * an at-a-glance identity while staying inside the design-system palette.
 */

/** The seven school-detail categories; each maps to a coloured icon tile. */
export type AccordionCategory =
  | "overview"
  | "fees"
  | "admissions"
  | "academics"
  | "safety"
  | "facilities"
  | "team";

interface CategoryTheme {
  /** Tinted tile + pill background and icon/text colour (design-system tokens). */
  tile: string;
  pill: string;
  icon: LucideIcon;
  label: string;
}

const CATEGORY_THEME: Record<AccordionCategory, CategoryTheme> = {
  overview: { tile: "bg-primary/10 text-primary", pill: "bg-primary/10 text-primary", icon: Home, label: "Overview" },
  fees: { tile: "bg-success/10 text-success", pill: "bg-success/10 text-success", icon: Wallet, label: "Fees" },
  admissions: { tile: "bg-warning/15 text-warning", pill: "bg-warning/15 text-warning", icon: ClipboardList, label: "Admissions" },
  academics: { tile: "bg-ink-2/10 text-ink-2", pill: "bg-ink-2/10 text-ink-2", icon: GraduationCap, label: "Academics" },
  safety: { tile: "bg-destructive/10 text-destructive", pill: "bg-destructive/10 text-destructive", icon: ShieldCheck, label: "Safety" },
  facilities: { tile: "bg-amber-100 text-amber-800", pill: "bg-amber-100 text-amber-800", icon: Building2, label: "Facilities" },
  team: { tile: "bg-success/10 text-success", pill: "bg-success/10 text-success", icon: Users, label: "Team" }
};

export interface AccordionItemData {
  /** Unique value used by Radix to track open/closed state. */
  value: string;
  /** Heading text (e.g. "School Overview"). */
  title: string;
  /** Optional muted line beneath the title (e.g. "Snapshot · Learning"). */
  subtitle?: string;
  /** Category theme for the coloured icon tile + badge. */
  cat?: AccordionCategory;
  /** Override the default category icon. */
  icon?: ReactNode;
  /** Optional count rendered as a pill badge beside the title. */
  count?: number;
  /** Body content, revealed when the item is open. */
  children: ReactNode;
}

type AccordionCommon = {
  /** Items to render, top to bottom. */
  items: AccordionItemData[];
  className?: string;
};

type SingleProps = AccordionCommon & {
  /** One item open at a time (default). */
  type?: "single";
  /** Allow the open item to be collapsed back to none (default true). */
  collapsible?: boolean;
  /** Initially-open item value. */
  defaultValue?: string;
};

type MultipleProps = AccordionCommon & {
  /** Any number of items open at once. */
  type: "multiple";
  /** Initially-open item values. */
  defaultValue?: string[];
};

export type AccordionProps = SingleProps | MultipleProps;

function AccordionRow({ value, title, subtitle, cat, icon, count, children }: AccordionItemData) {
  const theme = cat ? CATEGORY_THEME[cat] : undefined;
  const Icon = theme?.icon ?? Home;

  return (
    <AccordionPrimitive.Item
      value={value}
      data-cat={cat}
      className="overflow-hidden rounded-lg border border-line bg-card transition-colors data-[state=open]:shadow-ds-sm"
    >
      <AccordionPrimitive.Header className="flex">
        <AccordionPrimitive.Trigger
          className={cn(
            "group flex w-full items-center gap-3.5 px-5 py-4 text-left outline-none transition-colors",
            "hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-inset"
          )}
        >
          <span
            className={cn(
              "grid h-[42px] w-[42px] shrink-0 place-items-center rounded-lg",
              theme?.tile ?? "bg-surface-2 text-ink-2"
            )}
            aria-hidden
          >
            {icon ?? <Icon className="h-5 w-5" strokeWidth={1.8} />}
          </span>

          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2">
              <span className="truncate text-[17px] font-bold tracking-[-0.01em] text-foreground">{title}</span>
              {typeof count === "number" && (
                <span
                  className={cn(
                    "tabular inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold",
                    theme?.pill ?? "bg-surface-2 text-ink-2"
                  )}
                >
                  {count}
                </span>
              )}
            </span>
            {subtitle && <span className="mt-0.5 block truncate text-[13px] text-ink-3">{subtitle}</span>}
          </span>

          <ChevronDown
            className="h-5 w-5 shrink-0 text-ink-3 transition-transform duration-200 group-data-[state=open]:rotate-180"
            aria-hidden
          />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>

      <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className="px-5 pb-6 pt-1 text-[15px] text-ink-2">{children}</div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  );
}

/**
 * Category-themed accordion. Pass `type="single"` (string `defaultValue`) for a
 * one-open-at-a-time list, or `type="multiple"` (string[] `defaultValue`) to let
 * several sections stay open together.
 */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(props, ref) {
  const { items, className } = props;
  const rows = items.map((item) => <AccordionRow key={item.value} {...item} />);
  const rootClass = cn("flex flex-col gap-3", className);

  if (props.type === "multiple") {
    return (
      <AccordionPrimitive.Root ref={ref} type="multiple" defaultValue={props.defaultValue} className={rootClass}>
        {rows}
      </AccordionPrimitive.Root>
    );
  }

  return (
    <AccordionPrimitive.Root
      ref={ref}
      type="single"
      collapsible={props.collapsible ?? true}
      defaultValue={props.defaultValue}
      className={rootClass}
    >
      {rows}
    </AccordionPrimitive.Root>
  );
});

export default Accordion;
