import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Check, ChevronDown, Info, SlidersHorizontal } from "lucide-react";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "@/components/molecules/Popover";
import { Button } from "@/components/atoms/Button";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/Popover.tsx";

/**
 * `Popover` floats a small, anchored panel next to a trigger **without dimming the
 * page** — the workhorse of the listing-page `SearchFilterBar` (Fees, Age group,
 * Distance and Sort-by dropdowns) and of inline info bubbles.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `Popover` | Root, owns open state (`open` / `defaultOpen` / `onOpenChange`). |
 * | `PopoverTrigger` | The control that toggles the panel (`asChild` to wrap a `Button`). |
 * | `PopoverAnchor` | Optional — anchor the panel to a different element than the trigger. |
 * | `PopoverContent` | The floating panel (`align`, `side`, `sideOffset`, `showClose`). |
 * | `PopoverHeader` / `PopoverTitle` / `PopoverDescription` | Panel heading block. |
 * | `PopoverFooter` / `PopoverClose` | Divider + right-aligned Clear/Apply actions. |
 *
 * ### When to use
 * Use a Popover for a **lightweight, dismissible** set of options anchored to its
 * trigger. Reach for `Dialog` instead when the task must interrupt the page (lead
 * forms, confirmations) or needs a scrim.
 *
 * ### Accessibility
 * Radix-backed: portalled + collision-aware, focus is trapped while open and
 * returned to the trigger on close, `Escape` / outside-click dismiss, and the
 * trigger gets `aria-haspopup` / `aria-expanded`.
 */
const meta = {
  title: "Molecules/Popover",
  component: PopoverContent,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Anchored, non-modal overlay panel (Radix) — the filter/sort dropdowns of the listing SearchFilterBar and inline info bubbles."
      }
    }
  },
  argTypes: {
    align: {
      description: "Alignment of the panel against the trigger along the side.",
      control: "inline-radio",
      options: ["start", "center", "end"],
      table: { type: { summary: "start | center | end" }, defaultValue: { summary: "center" } }
    },
    side: {
      description: "Which side of the trigger the panel opens on.",
      control: "inline-radio",
      options: ["top", "right", "bottom", "left"],
      table: { type: { summary: "top | right | bottom | left" }, defaultValue: { summary: "bottom" } }
    },
    sideOffset: {
      description: "Gap in px between the trigger and the panel.",
      control: { type: "number", min: 0, max: 24, step: 1 },
      table: { type: { summary: "number" }, defaultValue: { summary: "8" } }
    },
    showClose: {
      description: "Render the built-in top-right close (X) button.",
      control: "boolean",
      table: { type: { summary: "boolean" }, defaultValue: { summary: "false" } }
    },
    children: { control: false }
  },
  args: { align: "start", side: "bottom", sideOffset: 8, showClose: false }
} satisfies Meta<typeof PopoverContent>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Playground — drive `align` / `side` / `sideOffset` / `showClose` from the controls. */
export const Playground: Story = {
  render: (args) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" rightIcon={<ChevronDown className="h-4 w-4" />}>
          Filters
        </Button>
      </PopoverTrigger>
      <PopoverContent {...args}>
        <PopoverHeader>
          <PopoverTitle>Refine results</PopoverTitle>
          <PopoverDescription>Narrow preschools near Koramangala, Bengaluru.</PopoverDescription>
        </PopoverHeader>
        <p className="text-[13px] text-ink-2">
          Add filter controls here — checkboxes, sliders or a radio group.
        </p>
      </PopoverContent>
    </Popover>
  )
};

/** The Fees filter as used in `SearchFilterBar` — a range radio group with Clear / Apply. */
export const FeesFilter: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const ranges = [
      "Under Rs 5,000 / mo",
      "Rs 5,000 – 10,000 / mo",
      "Rs 10,000 – 20,000 / mo",
      "Above Rs 20,000 / mo"
    ];
    function FeesHarness() {
      const [value, setValue] = useState<string | null>("Rs 5,000 – 10,000 / mo");
      return (
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button variant="outline" rightIcon={<ChevronDown className="h-4 w-4" />}>
              Fees{value ? ": 1" : ""}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>Monthly fees</PopoverTitle>
            </PopoverHeader>
            <div role="radiogroup" aria-label="Monthly fees" className="flex flex-col">
              {ranges.map((r) => {
                const active = value === r;
                return (
                  <button
                    key={r}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setValue(r)}
                    className="flex items-center justify-between rounded-md px-2 py-2 text-left text-[13px] text-ink-2 transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className={active ? "font-semibold text-foreground" : ""}>{r}</span>
                    {active && <Check className="h-4 w-4 text-primary" aria-hidden />}
                  </button>
                );
              })}
            </div>
            <PopoverFooter>
              <Button variant="ghost" size="sm" onClick={() => setValue(null)}>
                Clear
              </Button>
              <PopoverClose asChild>
                <Button size="sm">Apply</Button>
              </PopoverClose>
            </PopoverFooter>
          </PopoverContent>
        </Popover>
      );
    }
    return <FeesHarness />;
  }
};

/** Sort-by menu — single-select list, closes on choose. */
export const SortMenu: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const options = ["Relevance", "Nearest first", "Highest rated", "Fees: low to high"];
    function SortHarness() {
      const [sort, setSort] = useState("Relevance");
      return (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary" rightIcon={<ChevronDown className="h-4 w-4" />}>
              Sort: {sort}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-56 p-1.5">
            <div role="menu" aria-label="Sort results" className="flex flex-col">
              {options.map((o) => (
                <PopoverClose asChild key={o}>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={sort === o}
                    onClick={() => setSort(o)}
                    className="flex items-center justify-between rounded-md px-3 py-2 text-left text-[13px] text-ink-2 transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className={sort === o ? "font-semibold text-foreground" : ""}>{o}</span>
                    {sort === o && <Check className="h-4 w-4 text-primary" aria-hidden />}
                  </button>
                </PopoverClose>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      );
    }
    return <SortHarness />;
  }
};

/** Icon-only info trigger with a built-in close button. */
export const InfoBubble: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" aria-label="About Verified badge">
          <Info className="h-4 w-4" aria-hidden />
        </Button>
      </PopoverTrigger>
      <PopoverContent showClose className="w-64">
        <PopoverHeader>
          <PopoverTitle>Verified preschool</PopoverTitle>
        </PopoverHeader>
        <PopoverDescription>
          Sunshine Montessori has confirmed its address, phone and admission details with the
          Super Schools team.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  )
};

/** Open by default — mirror of how the panel appears once the trigger is activated. */
export const DefaultOpen: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button variant="outline" leftIcon={<SlidersHorizontal className="h-4 w-4" />}>
          Age group
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Age group</PopoverTitle>
          <PopoverDescription>Ages served, 2–6 years.</PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-wrap gap-2">
          {["Playgroup (2–3)", "Nursery (3–4)", "LKG (4–5)", "UKG (5–6)"].map((a) => (
            <span
              key={a}
              className="rounded-full border border-line bg-surface-2 px-3 py-1 text-[12px] font-medium text-ink-2"
            >
              {a}
            </span>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
};

/** Placement matrix — how `side` × `align` position the panel. */
export const Placements: Story = {
  parameters: { layout: "centered", controls: { disable: true } },
  render: () => {
    const combos = [
      { side: "bottom", align: "start" },
      { side: "bottom", align: "end" },
      { side: "top", align: "center" },
      { side: "right", align: "start" }
    ] as const;
    return (
      <div className="grid grid-cols-2 gap-10 p-12">
        {combos.map((c) => (
          <Popover key={`${c.side}-${c.align}`}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm">
                {c.side} / {c.align}
              </Button>
            </PopoverTrigger>
            <PopoverContent side={c.side} align={c.align} className="w-44">
              <PopoverTitle>Sunshine Montessori</PopoverTitle>
              <PopoverDescription>Koramangala, Bengaluru</PopoverDescription>
            </PopoverContent>
          </Popover>
        ))}
      </div>
    );
  }
};
