import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/atoms/RadioGroup";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/RadioGroup.tsx";

/**
 * `RadioGroup` is the single-choice atom for enquiry forms, filters and the
 * admission wizard (age-group, board, budget). It wraps Radix `radio-group`, so it
 * is a real roving-tabindex group with labelled, clickable rows.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `RadioGroup` (Root) | Owns the selected `value`; lays out items vertical/horizontal. |
 * | `RadioGroupItem` | A single dot + label + optional description row. |
 * | `options` prop | Declarative shortcut — pass an array instead of children. |
 *
 * ### When to use
 * Use for **mutually exclusive** choices where all options should be visible. For
 * many options or long lists, prefer a `Select`; for multi-select, use `Checkbox`.
 *
 * ### Accessibility
 * Arrow keys move selection (roving tabindex — the group is a single tab-stop).
 * Each item exposes `aria-checked`, is associated to its `<label>` via `htmlFor`,
 * describes itself with `aria-describedby`, and shows a brand-blue focus ring.
 */
const meta = {
  title: "Atoms/RadioGroup",
  component: RadioGroup,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Single-choice radio group (Radix) with labelled options, optional descriptions, vertical/horizontal layout and an accessible brand-blue focus ring."
      }
    }
  },
  argTypes: {
    orientation: {
      description: "Layout direction of the options.",
      control: "inline-radio",
      options: ["vertical", "horizontal"],
      table: { defaultValue: { summary: "vertical" } }
    },
    sizeVariant: {
      description: "Dot size (sm 16 / md 20px).",
      control: "inline-radio",
      options: ["sm", "md"],
      table: { defaultValue: { summary: "md" } }
    },
    disabled: { description: "Disable the whole group.", control: "boolean" },
    defaultValue: { control: "text", table: { type: { summary: "string" } } },
    value: { control: false },
    options: { control: false },
    onValueChange: { action: "valueChange", table: { disable: true } }
  },
  args: { orientation: "vertical", sizeVariant: "md", onValueChange: fn() }
} satisfies Meta<typeof RadioGroup>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

const ageGroups = [
  { value: "playgroup", label: "Playgroup", description: "Ages 1.5 – 2.5 years" },
  { value: "nursery", label: "Nursery", description: "Ages 2.5 – 3.5 years" },
  { value: "lkg", label: "Lower KG (LKG)", description: "Ages 3.5 – 4.5 years" },
  { value: "ukg", label: "Upper KG (UKG)", description: "Ages 4.5 – 5.5 years" }
];

/** Controlled playground — pick an age group for Sunshine Montessori, Bengaluru. */
export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = useState("nursery");
    return (
      <RadioGroup
        {...args}
        options={ageGroups}
        value={value}
        onValueChange={(v) => {
          setValue(v);
          args.onValueChange?.(v);
        }}
      />
    );
  }
};

/** The default stacked layout with descriptions. */
export const Vertical: Story = {
  args: { options: ageGroups, defaultValue: "nursery" }
};

/** Compact single-line choices — used in filter bars. */
export const Horizontal: Story = {
  args: {
    orientation: "horizontal",
    defaultValue: "cbse",
    options: [
      { value: "cbse", label: "CBSE" },
      { value: "icse", label: "ICSE" },
      { value: "ib", label: "IB" },
      { value: "state", label: "State board" }
    ]
  }
};

/** Simple labels, no descriptions. */
export const LabelsOnly: Story = {
  args: {
    defaultValue: "half",
    options: [
      { value: "half", label: "Half day (9 AM – 12 PM)" },
      { value: "full", label: "Full day (9 AM – 3 PM)" },
      { value: "daycare", label: "Full day + daycare (till 6 PM)" }
    ]
  }
};

/** A single option disabled (waitlisted), the rest selectable. */
export const WithDisabledOption: Story = {
  args: {
    defaultValue: "nursery",
    options: [
      { value: "playgroup", label: "Playgroup", description: "Ages 1.5 – 2.5 years" },
      { value: "nursery", label: "Nursery", description: "Ages 2.5 – 3.5 years" },
      {
        value: "lkg",
        label: "Lower KG (LKG)",
        description: "Waitlist only for 2026 intake",
        disabled: true
      }
    ]
  }
};

/** Entire group disabled. */
export const Disabled: Story = {
  args: { options: ageGroups, defaultValue: "playgroup", disabled: true }
};

/** Small dots for dense forms. */
export const SmallSize: Story = {
  args: { sizeVariant: "sm", options: ageGroups, defaultValue: "lkg" }
};

/** Composed manually with `RadioGroupItem` children instead of `options`. */
export const ComposedChildren: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <RadioGroup defaultValue="verified" className="max-w-md">
      <RadioGroupItem
        value="verified"
        label="Verified preschools only"
        description="Physically inspected and credential-checked by Super Schools."
      />
      <RadioGroupItem
        value="claimed"
        label="Claimed & unclaimed"
        description="Includes profiles managed by the preschool owner."
      />
      <RadioGroupItem
        value="all"
        label="All listings"
        description="Every preschool in our Bengaluru & Pune directory."
      />
    </RadioGroup>
  )
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-3 font-mono text-[11px] text-muted-foreground">vertical + descriptions</p>
        <RadioGroup options={ageGroups} defaultValue="nursery" />
      </div>
      <div>
        <p className="mb-3 font-mono text-[11px] text-muted-foreground">horizontal</p>
        <RadioGroup
          orientation="horizontal"
          defaultValue="cbse"
          options={[
            { value: "cbse", label: "CBSE" },
            { value: "icse", label: "ICSE" },
            { value: "ib", label: "IB" },
            { value: "state", label: "State board" }
          ]}
        />
      </div>
      <div>
        <p className="mb-3 font-mono text-[11px] text-muted-foreground">small + disabled option</p>
        <RadioGroup
          sizeVariant="sm"
          defaultValue="full"
          options={[
            { value: "half", label: "Half day" },
            { value: "full", label: "Full day" },
            { value: "daycare", label: "Daycare", disabled: true }
          ]}
        />
      </div>
    </div>
  )
};
