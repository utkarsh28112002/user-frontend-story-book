import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { fn } from "@storybook/test";
import {
  Select,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator
} from "@/components/atoms/Select";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Select.tsx";

/**
 * `Select` is the dropdown atom used across enquiry forms and listing filters —
 * choosing a city, board, age group or class. It is built on **Radix Select**, so
 * it is fully keyboard operable (arrow keys, typeahead, Home/End), exposes proper
 * ARIA roles, and shows a brand-blue focus ring.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `label` | Field label wired via `htmlFor`, with an optional required asterisk. |
 * | Trigger | The 46px control showing the value or placeholder + chevron. |
 * | Content | Portalled popover panel (matches trigger width) holding the items. |
 * | `SelectItem` | A selectable row with a check indicator when active. |
 * | `error` / `hint` | Accessible helper line (`role="alert"` on error). |
 *
 * ### When to use
 * Use for single-choice from a known, finite list (5-15 options). For 2-4 options
 * prefer segmented buttons/radios; for free text use `Input`.
 *
 * ### Accessibility
 * Radix manages `role="listbox"`/`option`, `aria-expanded` and active-descendant.
 * The trigger sets `aria-invalid`, `aria-required` and `aria-describedby`, and
 * errors render with `role="alert"`.
 */
const meta = {
  title: "Atoms/Select",
  component: Select,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Radix-powered dropdown (46px) with label, hint, accessible error state and a keyboard/typeahead-searchable items list."
      }
    }
  },
  argTypes: {
    label: { description: "Field label above the trigger.", control: "text" },
    placeholder: { description: "Shown when nothing is selected.", control: "text", table: { defaultValue: { summary: "Select…" } } },
    error: { description: "Accessible error message; turns the trigger red.", control: "text" },
    hint: { description: "Helper line under the trigger (hidden when error is set).", control: "text" },
    required: { description: "Adds asterisk + aria-required.", control: "boolean" },
    disabled: { description: "Disables the whole field.", control: "boolean" },
    sizeVariant: { description: "Trigger height (sm 40 / md 46px).", control: "inline-radio", options: ["sm", "md"], table: { defaultValue: { summary: "md" } } },
    fullWidth: { description: "Stretch trigger to 100% width.", control: "boolean", table: { defaultValue: { summary: "true" } } },
    options: { description: "Flat option list `{ label, value, disabled? }[]`.", control: false },
    children: { control: false },
    onValueChange: { action: "valueChange", table: { disable: true } }
  },
  args: {
    label: "City",
    placeholder: "Select a city",
    options: [
      { label: "Bengaluru", value: "bengaluru" },
      { label: "Pune", value: "pune" },
      { label: "Mumbai", value: "mumbai" },
      { label: "Hyderabad", value: "hyderabad" },
      { label: "Chennai", value: "chennai" }
    ],
    onValueChange: fn()
  },
  decorators: [(S) => <div className="w-80"><S /></div>]
} satisfies Meta<typeof Select>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Controlled playground — open the dropdown and pick a city. */
export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | undefined>(undefined);
    return <Select {...args} value={value} onValueChange={setValue} />;
  }
};

export const Default: Story = {};

/** Pre-selected value via `defaultValue`. */
export const WithValue: Story = {
  args: { label: "Board", placeholder: "Select a board", defaultValue: "montessori",
    options: [
      { label: "Montessori", value: "montessori" },
      { label: "Play-way", value: "playway" },
      { label: "CBSE (pre-primary)", value: "cbse" },
      { label: "ICSE (pre-primary)", value: "icse" }
    ]
  }
};

export const Required: Story = {
  args: { label: "Age group", placeholder: "Select age group", required: true,
    options: [
      { label: "Toddler (1.5-2.5 yrs)", value: "toddler" },
      { label: "Nursery (2.5-3.5 yrs)", value: "nursery" },
      { label: "LKG (3.5-4.5 yrs)", value: "lkg" },
      { label: "UKG (4.5-6 yrs)", value: "ukg" }
    ]
  }
};

export const WithHint: Story = {
  args: { label: "City", hint: "We use this to show preschools near you." }
};

export const WithError: Story = {
  args: { label: "City", error: "Please select a city to continue.", required: true }
};

export const Disabled: Story = {
  args: { label: "City", disabled: true, defaultValue: "bengaluru" }
};

export const Small: Story = {
  args: { label: "Sort by", sizeVariant: "sm", placeholder: "Relevance",
    options: [
      { label: "Relevance", value: "relevance" },
      { label: "Fees: low to high", value: "fees-asc" },
      { label: "Fees: high to low", value: "fees-desc" },
      { label: "Rating", value: "rating" }
    ]
  }
};

/** Grouped + separated content using the exported primitives. */
export const Grouped: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [value, setValue] = useState<string | undefined>(undefined);
    return (
      <Select label="Preferred preschool" placeholder="Choose a centre" value={value} onValueChange={setValue}>
        <SelectGroup>
          <SelectLabel>Bengaluru</SelectLabel>
          <SelectItem value="sunshine-koramangala">Sunshine Montessori, Koramangala</SelectItem>
          <SelectItem value="little-scholars-indiranagar">Little Scholars, Indiranagar</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Pune</SelectLabel>
          <SelectItem value="sunshine-kothrud">Sunshine Montessori, Kothrud</SelectItem>
          <SelectItem value="bright-buds-baner" disabled>
            Bright Buds, Baner (full)
          </SelectItem>
        </SelectGroup>
      </Select>
    );
  }
};

/** A disabled option within a flat list. */
export const WithDisabledOption: Story = {
  args: { label: "Fee plan", placeholder: "Select a plan",
    options: [
      { label: "Monthly — Rs 8,000", value: "monthly" },
      { label: "Quarterly — Rs 22,500", value: "quarterly" },
      { label: "Annual — Rs 84,000", value: "annual" },
      { label: "Sibling plan (waitlist)", value: "sibling", disabled: true }
    ]
  }
};

export const AllStates: Story = {
  parameters: { controls: { disable: true }, layout: "padded" },
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <Select label="Default" placeholder="Select a city" options={[
        { label: "Bengaluru", value: "bengaluru" },
        { label: "Pune", value: "pune" }
      ]} />
      <Select label="Required" required placeholder="Select age group" options={[
        { label: "Nursery", value: "nursery" },
        { label: "LKG", value: "lkg" }
      ]} />
      <Select label="With hint" hint="We use this to show preschools near you." placeholder="Select a city" options={[
        { label: "Mumbai", value: "mumbai" },
        { label: "Chennai", value: "chennai" }
      ]} />
      <Select label="Error" error="Please select a city." placeholder="Select a city" options={[
        { label: "Hyderabad", value: "hyderabad" }
      ]} />
      <Select label="Pre-filled" defaultValue="montessori" options={[
        { label: "Montessori", value: "montessori" },
        { label: "Play-way", value: "playway" }
      ]} />
      <Select label="Disabled" disabled defaultValue="bengaluru" options={[
        { label: "Bengaluru", value: "bengaluru" }
      ]} />
    </div>
  )
};
