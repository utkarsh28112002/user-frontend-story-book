import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, type AccordionItemData } from "@/components/molecules/Accordion";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/Accordion.tsx";

/**
 * `Accordion` is the category-themed disclosure molecule that structures the
 * length of a school-detail page. Built on **Radix Accordion**, each section
 * carries a `cat` that paints a tinted icon tile + optional count badge.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Icon tile | 42px rounded tile, tinted per `cat` (overview blue, fees teal, admissions amber, academics gray, safety red, facilities amber-deep, team teal). |
 * | Title + subtitle | Bold heading with a muted secondary line. |
 * | Count badge | Optional pill showing e.g. number of programs / facilities. |
 * | Chevron | Rotates 180° when open. |
 * | Content | Revealed body, animated on open/close. |
 *
 * ### When to use
 * - Long, scannable reference content grouped into named sections.
 * - Use `type="single"` (string `defaultValue`) when only one section should
 *   stay open; use `type="multiple"` (string[] `defaultValue`) to let parents
 *   keep several open while comparing.
 *
 * ### Accessibility
 * Radix renders each trigger as a `<button>` inside a heading, manages
 * `aria-expanded`/`aria-controls`, and supports full keyboard operation
 * (Arrow keys, Home/End, Enter/Space). The trigger shows a visible inset
 * focus ring; the icon tile and chevron are `aria-hidden`.
 */

const overviewBody = (
  <div className="grid gap-2 sm:grid-cols-2">
    {[
      ["Age range accepted", "1.5 – 6 years"],
      ["Daily school hours", "8:30 AM – 3:00 PM"],
      ["Main teaching language", "English"],
      ["Year established", "2008"]
    ].map(([lbl, val]) => (
      <div key={lbl} className="rounded-lg bg-surface-2 px-4 py-3">
        <div className="text-xs text-ink-3">{lbl}</div>
        <div className="mt-1 font-semibold text-foreground">{val}</div>
      </div>
    ))}
  </div>
);

const chipRow = (chips: string[]) => (
  <div className="flex flex-wrap gap-2">
    {chips.map((c) => (
      <span key={c} className="rounded-full bg-surface-2 px-3 py-1 text-[13px] text-ink-2">
        {c}
      </span>
    ))}
  </div>
);

const ITEMS: AccordionItemData[] = [
  {
    value: "overview",
    cat: "overview",
    title: "School Overview",
    subtitle: "Snapshot · Learning · Trust & Care",
    children: overviewBody
  },
  {
    value: "fees",
    cat: "fees",
    title: "Programs & Fees",
    subtitle: "Class & Time · Fees & Food · Pay & Refund",
    count: 4,
    children: (
      <div className="space-y-3">
        <p>Annual fees range from ₹4.5L (Playgroup) to ₹6L (UKG). One-time admission fee ₹50,000; refundable security deposit ₹25,000.</p>
        {chipRow(["Playgroup (2–3 yrs)", "Nursery (3–4 yrs)", "LKG (4–5 yrs)", "UKG (5–6 yrs)"])}
      </div>
    )
  },
  {
    value: "admissions",
    cat: "admissions",
    title: "Admissions",
    subtitle: "Open year-round · 2026–27",
    children: <p>Admissions for 2026–27 are currently open with a rolling cycle — 18 seats in Nursery, 12 in LKG and 6 in UKG. Process takes 2–3 weeks.</p>
  },
  {
    value: "academics",
    cat: "academics",
    title: "Academics",
    subtitle: "Curriculum · Activities · Assessment",
    children: (
      <div className="space-y-3">
        <p>Montessori-inspired, play-based curriculum with Jolly Phonics and a strict no-screen-time policy.</p>
        {chipRow(["Play-led", "Activity-based", "Experiential"])}
      </div>
    )
  },
  {
    value: "safety",
    cat: "safety",
    title: "Safety & Care",
    subtitle: "CCTV · Staff checks · POCSO",
    count: 5,
    children: chipRow(["CCTV — all areas", "Biometric entry", "Police-verified staff", "Fire NOC valid", "POCSO compliant"])
  },
  {
    value: "facilities",
    cat: "facilities",
    title: "Facilities",
    subtitle: "Campus · Daily Care · Transport",
    count: 9,
    children: chipRow(["Slides & swings", "Sand play area", "Sensory corner", "Soft play area", "Nature / gardening", "GPS buses"])
  },
  {
    value: "team",
    cat: "team",
    title: "School Team",
    subtitle: "Leadership · Teachers · Ratio 1:5",
    children: <p>Led by Mrs. Priya Iyer (M.Ed, Montessori certified). Two adults are present in every classroom at all times.</p>
  }
];

const meta = {
  title: "Molecules/Accordion",
  component: Accordion,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Category-themed Radix accordion for school-detail sections — tinted icon tile + optional count badge per `cat`, single or multiple open modes."
      }
    }
  },
  argTypes: {
    type: {
      description: "single = one open at a time (string defaultValue); multiple = many open (string[] defaultValue).",
      control: "inline-radio",
      options: ["single", "multiple"],
      table: { type: { summary: '"single" | "multiple"' }, defaultValue: { summary: "single" } }
    },
    items: { description: "Sections to render, each with a `cat` theme.", control: false, table: { type: { summary: "AccordionItemData[]" } } },
    defaultValue: {
      description: "Initially-open value(s) — string for single, string[] for multiple.",
      control: false,
      table: { type: { summary: "string | string[]" } }
    },
    collapsible: { description: "single only — allow collapsing back to none.", control: "boolean", table: { defaultValue: { summary: "true" } } },
    className: { control: false }
  },
  args: { items: ITEMS }
} satisfies Meta<typeof Accordion>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { type: "single", defaultValue: "overview" }
};

/** Single mode — one section open at a time, seeded with a string `defaultValue`. */
export const Single: Story = {
  args: { type: "single", defaultValue: "overview" }
};

/** Multiple mode — several sections open together, seeded with a string[] `defaultValue`. */
export const Multiple: Story = {
  args: { type: "multiple", defaultValue: ["overview", "fees"] }
};

/** Count badges — pills echo the category colour beside the title (Fees, Safety, Facilities). */
export const WithCountBadges: Story = {
  args: { type: "single", defaultValue: "facilities", items: ITEMS.filter((i) => typeof i.count === "number") }
};

/** All seven category themes, expanded so every tinted tile and badge is visible. */
export const AllCategories: Story = {
  args: { type: "multiple", defaultValue: ITEMS.map((i) => i.value) },
  parameters: { controls: { disable: true } }
};
