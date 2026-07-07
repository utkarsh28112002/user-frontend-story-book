import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { useState } from "react";
import { Switch } from "@/components/atoms/Switch";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Switch.tsx";

/**
 * `Switch` is the on/off toggle atom for instant-preference settings — notification
 * opt-ins, "only show verified", WhatsApp updates and compare-mode. Built on Radix
 * `Switch`, the track fills **brand blue** when on and the thumb slides across.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Track | Rounded-full rail; `bg-input` off, `bg-primary` on. |
 * | Thumb | White circle that slides on toggle. |
 * | Label / description | Optional associated text, wired via `htmlFor`. |
 *
 * ### When to use
 * Use a Switch for a setting that takes effect **immediately** (no Save). For
 * choosing options in a form that is submitted, use a Checkbox or Radio instead.
 *
 * ### Accessibility
 * Radix renders `role="switch"` with `aria-checked`; operable with Space/Enter and
 * shows a visible brand `focus-visible` ring. The label is linked via `htmlFor`.
 */
const meta = {
  title: "Atoms/Switch",
  component: Switch,
  parameters: {
    layout: "centered",
    docs: { description: { component: "Radix on/off toggle — brand-blue track when on, sliding thumb, optional label/description, keyboard operable with a visible focus ring." } }
  },
  argTypes: {
    label: { description: "Text label wired via htmlFor.", control: "text" },
    description: { description: "Secondary helper line under the label.", control: "text" },
    sizeVariant: { description: "Track/thumb scale.", control: "inline-radio", options: ["sm", "md"], table: { defaultValue: { summary: "md" } } },
    labelPosition: { description: "Label before or after the switch.", control: "inline-radio", options: ["left", "right"], table: { defaultValue: { summary: "right" } } },
    checked: { description: "Controlled on/off state.", control: "boolean" },
    defaultChecked: { description: "Uncontrolled initial state.", control: "boolean" },
    disabled: { control: "boolean" },
    onCheckedChange: { action: "checkedChange", table: { disable: true } }
  },
  args: { label: "Notify me about admissions", onCheckedChange: fn() }
} satisfies Meta<typeof Switch>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const On: Story = { args: { label: "Only show verified schools", defaultChecked: true } };
export const Off: Story = { args: { label: "Only show verified schools", defaultChecked: false } };

/** Icon-free bare switch (no label) — provide an aria-label for screen readers. */
export const Standalone: Story = {
  args: { label: undefined, description: undefined, defaultChecked: true, "aria-label": "Toggle verified filter" }
};

export const WithDescription: Story = {
  args: {
    label: "WhatsApp updates",
    description: "Get admission dates & fee reminders on WhatsApp.",
    defaultChecked: true
  }
};

/** Settings-row layout: label on the left, switch pushed to the right edge. */
export const LabelLeft: Story = {
  args: {
    label: "Compare mode",
    description: "Pick up to 3 preschools to compare side by side.",
    labelPosition: "left",
    defaultChecked: true
  },
  parameters: { layout: "padded" },
  decorators: [(S) => <div className="w-80"><S /></div>]
};

export const Disabled: Story = { args: { label: "Premium alerts (upgrade required)", disabled: true } };
export const DisabledOn: Story = { args: { label: "Managed by admin", disabled: true, defaultChecked: true } };

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-8">
      <Switch sizeVariant="sm" defaultChecked label="Small" />
      <Switch sizeVariant="md" defaultChecked label="Medium" />
    </div>
  )
};

/** Controlled — a real preferences panel with live state. */
export const ControlledSettings: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => {
    const [prefs, setPrefs] = useState({ verified: true, whatsapp: true, newsletter: false, sms: false });
    const set = (k: keyof typeof prefs) => (v: boolean) => setPrefs((p) => ({ ...p, [k]: v }));
    return (
      <div className="w-96 rounded-xl border border-line bg-card p-5 shadow-ds-sm">
        <h3 className="mb-4 text-base font-bold tracking-[-0.02em] text-foreground">
          Sunshine Montessori · Notifications
        </h3>
        <div className="flex flex-col gap-4">
          <Switch labelPosition="left" checked={prefs.verified} onCheckedChange={set("verified")}
            label="Only verified schools" description="Hide unclaimed listings in results." />
          <Switch labelPosition="left" checked={prefs.whatsapp} onCheckedChange={set("whatsapp")}
            label="WhatsApp updates" description="Admission dates & fee reminders." />
          <Switch labelPosition="left" checked={prefs.newsletter} onCheckedChange={set("newsletter")}
            label="Monthly newsletter" description="Parenting tips for ages 2–6." />
          <Switch labelPosition="left" checked={prefs.sms} onCheckedChange={set("sms")}
            label="SMS reminders" description="Standard message rates may apply." />
        </div>
      </div>
    );
  }
};

export const AllStates: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Disabled off" disabled />
      <Switch label="Disabled on" disabled defaultChecked />
    </div>
  )
};
