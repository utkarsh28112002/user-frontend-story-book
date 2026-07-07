import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { List, Map, Grid2x2, CalendarDays, IndianRupee } from "lucide-react";
import {
  SegmentControl,
  type SegmentControlProps
} from "@/components/molecules/SegmentControl";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/SegmentControl.tsx";

/**
 * `SegmentControl` is the pill-shaped **segmented toggle** used to switch between
 * mutually-exclusive views — most visibly the **List / Map** switch on the preschool
 * listing page. A single white indicator slides beneath the active segment.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Track | Muted `bg-surface-2` pill, `rounded-full`, houses the segments. |
 * | Indicator | White `bg-card` pill with `shadow-ds-sm` that slides to the active segment. |
 * | Segment | Native `<button role="radio">`; brand text when active, ink-3 when not. |
 *
 * ### When to use
 * | Use it for | Don't use it for |
 * | --- | --- |
 * | 2–4 short, equal-weight view options (List/Map, Weekly/Monthly). | Many options or long labels — use Tabs. |
 * | A binary/ternary display toggle that changes the *view*, not the page. | Primary navigation with panels — use Tabs. |
 *
 * ### Accessibility
 * The group is a `radiogroup` of `role="radio"` buttons with a roving tabindex:
 * arrow keys move **and** select between enabled segments, `Home`/`End` jump to the
 * ends, and disabled segments are skipped. The active segment carries `aria-checked`.
 * Supply an `aria-label` so the group is named.
 */
const meta = {
  title: "Molecules/SegmentControl",
  component: SegmentControl,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A controlled, pill-shaped segmented toggle with a sliding active indicator and full keyboard support — the List/Map view switcher of the Super Schools listing page."
      }
    }
  },
  argTypes: {
    options: { control: false, description: "Segments to render, in order." },
    value: { control: false, description: "Selected value (controlled)." },
    onValueChange: { action: "valueChange", table: { disable: true } },
    size: {
      description: "Height / label scale (sm 36 / md 44px).",
      control: "inline-radio",
      options: ["sm", "md"],
      table: { defaultValue: { summary: "md" } }
    },
    fullWidth: {
      description: "Stretch the track to 100% width (segments share it equally).",
      control: "boolean",
      table: { defaultValue: { summary: "false" } }
    },
    "aria-label": { control: "text", description: "Accessible name for the group." }
  },
  args: {
    size: "md",
    fullWidth: false,
    "aria-label": "View mode",
    onValueChange: fn()
  }
} satisfies Meta<typeof SegmentControl>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

const LIST_MAP = [
  { value: "list", label: "List", icon: <List className="h-4 w-4" /> },
  { value: "map", label: "Map", icon: <Map className="h-4 w-4" /> }
];

/** Controlled harness — args spread first, then live `value`/`onValueChange`. */
function Harness({
  options,
  initial,
  ...args
}: Partial<SegmentControlProps> & {
  options: SegmentControlProps["options"];
  initial: string;
}) {
  const [value, setValue] = useState(initial);
  return (
    <SegmentControl
      {...args}
      options={options}
      value={value}
      onValueChange={(v) => {
        setValue(v);
        args.onValueChange?.(v);
      }}
    />
  );
}

export const Playground: Story = {
  render: (args) => <Harness {...args} options={LIST_MAP} initial="list" />,
  args: { options: LIST_MAP, value: "list" }
};

/** The canonical List / Map switch from the preschool listing page. */
export const ListMap: Story = {
  render: (args) => <Harness {...args} options={LIST_MAP} initial="map" />,
  args: { options: LIST_MAP, value: "map", "aria-label": "Listing view" }
};

/** Three text-only segments — a fee-cadence toggle. */
export const ThreeUp: Story = {
  render: (args) => (
    <Harness
      {...args}
      initial="monthly"
      options={[
        { value: "monthly", label: "Monthly" },
        { value: "quarterly", label: "Quarterly" },
        { value: "annual", label: "Annual" }
      ]}
    />
  ),
  args: {
    options: [
      { value: "monthly", label: "Monthly" },
      { value: "quarterly", label: "Quarterly" },
      { value: "annual", label: "Annual" }
    ],
    value: "monthly",
    "aria-label": "Fee cadence"
  }
};

/** Compact `sm` size with icons — sits neatly in a listing toolbar. */
export const Small: Story = {
  render: (args) => (
    <Harness
      {...args}
      initial="grid"
      options={[
        { value: "list", label: "List", icon: <List className="h-3.5 w-3.5" /> },
        { value: "grid", label: "Grid", icon: <Grid2x2 className="h-3.5 w-3.5" /> },
        { value: "map", label: "Map", icon: <Map className="h-3.5 w-3.5" /> }
      ]}
    />
  ),
  args: {
    size: "sm",
    options: [
      { value: "list", label: "List" },
      { value: "grid", label: "Grid" },
      { value: "map", label: "Map" }
    ],
    value: "grid",
    "aria-label": "Result layout"
  }
};

/** Stretches to fill its container; segments share the width equally. */
export const FullWidth: Story = {
  parameters: { layout: "padded" },
  decorators: [(S) => <div className="w-80"><S /></div>],
  render: (args) => <Harness {...args} options={LIST_MAP} initial="list" />,
  args: { fullWidth: true, options: LIST_MAP, value: "list" }
};

/** A disabled segment is visibly dimmed and skipped by arrow-key navigation. */
export const WithDisabled: Story = {
  render: (args) => (
    <Harness
      {...args}
      initial="list"
      options={[
        { value: "list", label: "List", icon: <List className="h-4 w-4" /> },
        { value: "map", label: "Map", icon: <Map className="h-4 w-4" /> },
        {
          value: "3d",
          label: "3D tour",
          icon: <Grid2x2 className="h-4 w-4" />,
          disabled: true
        }
      ]}
    />
  ),
  args: {
    options: LIST_MAP,
    value: "list",
    "aria-label": "View mode"
  }
};

/** Every size / content combination in one place. */
export const Showcase: Story = {
  args: { options: LIST_MAP, value: "list" },
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">md · List/Map</span>
        <Harness options={LIST_MAP} initial="list" aria-label="View mode md" onValueChange={fn()} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">sm · icons</span>
        <Harness
          size="sm"
          initial="map"
          aria-label="View mode sm"
          onValueChange={fn()}
          options={[
            { value: "list", label: "List", icon: <List className="h-3.5 w-3.5" /> },
            { value: "map", label: "Map", icon: <Map className="h-3.5 w-3.5" /> }
          ]}
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">md · three-up</span>
        <Harness
          initial="monthly"
          aria-label="Fee cadence"
          onValueChange={fn()}
          options={[
            { value: "monthly", label: "Monthly", icon: <IndianRupee className="h-4 w-4" /> },
            { value: "termly", label: "Termly", icon: <CalendarDays className="h-4 w-4" /> },
            { value: "annual", label: "Annual", icon: <CalendarDays className="h-4 w-4" /> }
          ]}
        />
      </div>
      <div className="flex max-w-sm flex-col gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">fullWidth</span>
        <Harness fullWidth options={LIST_MAP} initial="map" aria-label="View mode full" onValueChange={fn()} />
      </div>
    </div>
  )
};
