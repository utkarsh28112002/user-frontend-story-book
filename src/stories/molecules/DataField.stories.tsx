import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { DataField } from "@/components/molecules/DataField";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/DataField.tsx";

/**
 * `DataField` is the label→value spec row repeated across the preschool detail-page
 * accordions (fees, ratios, safety, admissions). It supports three states
 * (`default` / `good` / `warn`), inline provenance pills (`verified` /
 * `school-provided`), and an optional hint line under the value.
 *
 * ### Accessibility
 * Each row is a labelled `role="group"`; the value is associated with its label via
 * `aria-labelledby`. The `good` ✓ is decorative (`aria-hidden`) — state is always
 * reinforced by text and colour, never colour alone.
 */
const meta = {
  title: "Molecules/DataField",
  component: DataField,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Label→value spec row with default / good / warn states, inline provenance pills and an optional hint line."
      }
    }
  },
  argTypes: {
    label: { control: "text" },
    value: { control: "text" },
    hint: { control: "text" },
    state: {
      control: "inline-radio",
      options: ["default", "good", "warn"],
      table: { defaultValue: { summary: "default" } }
    },
    provenance: {
      control: "inline-radio",
      options: ["verified", "school-provided"]
    },
    full: { control: "boolean" }
  },
  args: {
    label: "Annual fee range",
    value: "₹4.5L – ₹6L",
    onClick: fn()
  },
  decorators: [(S) => <div className="w-80"><S /></div>]
} satisfies Meta<typeof DataField>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** A plain neutral spec row — the default detail-page fact. */
export const Default: Story = {
  args: { label: "Student:teacher ratio", value: "1 teacher per 5 children" }
};

/** A positive/compliant fact — leading ✓ and teal value emphasis. */
export const Good: Story = {
  args: { label: "CCTV camera coverage", value: "All indoor and outdoor areas", state: "good" }
};

/** A caution fact — amber tint across the whole row. */
export const Warn: Story = {
  args: { label: "Fire safety NOC status", value: "Renewal pending — expired Mar 2026", state: "warn" }
};

/** Provenance pills mark where the datum came from. */
export const WithProvenance: Story = {
  args: {
    label: "Annual fee range",
    value: "₹4.5L – ₹6L",
    provenance: ["verified", "school-provided"]
  }
};

/** A hint / comparison line sits under the value. */
export const WithHint: Story = {
  args: {
    label: "Teacher-to-child ratio",
    value: "1 teacher per 5 children",
    provenance: "verified",
    hint: "Better than 78% of nearby preschools"
  }
};

/** Admissions row spanning the full grid width. */
export const FullWidth: Story = {
  args: {
    label: "Open seats count",
    value: "36 total · Nursery 18 · LKG 12 · UKG 6",
    provenance: "verified",
    full: true
  }
};

/** A realistic two-column detail-page accordion of spec rows. */
export const FieldGrid: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(S) => <div className="w-[520px]"><S /></div>],
  render: () => (
    <div className="grid grid-cols-2 gap-2.5">
      <DataField label="Annual fee range" value="₹4.5L – ₹6L" provenance={["verified", "school-provided"]} />
      <DataField label="Curriculum" value="Play-based + Montessori" provenance="school-provided" />
      <DataField label="Student:teacher ratio" value="1 teacher per 5 children" provenance="verified" hint="Better than 78% of nearby preschools" />
      <DataField label="CCTV camera coverage" value="All indoor and outdoor areas" state="good" provenance="verified" />
      <DataField label="Staff background checks" value="All staff police verified" state="good" provenance="verified" />
      <DataField label="Fire safety NOC status" value="Renewal pending — expired Mar 2026" state="warn" provenance="verified" />
      <DataField label="Current admission status" value="Open — limited seats" full provenance="verified" />
    </div>
  )
};

/** Every state and provenance combination, with controls disabled. */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(S) => <div className="w-96"><S /></div>],
  render: () => (
    <div className="flex flex-col gap-2.5">
      <DataField label="Default" value="₹5,00,000" />
      <DataField label="Good" value="Valid and current" state="good" />
      <DataField label="Warn" value="Vaccination card overdue" state="warn" />
      <DataField label="Verified source" value="1 teacher per 12 children" provenance="verified" />
      <DataField label="School-provided source" value="Transport available" provenance="school-provided" />
      <DataField label="With hint" value="₹4.5L – ₹6L" provenance={["verified", "school-provided"]} hint="Comparable to peer preschools in HSR Layout" />
    </div>
  )
};
