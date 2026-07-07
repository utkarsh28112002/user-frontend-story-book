import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Mail, Search } from "lucide-react";
import { Input } from "@/components/atoms/Input";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Input.tsx";

/**
 * `Input` is the single-line text field used across enquiry forms and search.
 * Supports a label (with required asterisk), left icon, hint text, and an accessible
 * error state.
 *
 * ### Accessibility
 * Label is associated via `htmlFor`/`id`; errors render with `role="alert"` and the field
 * exposes `aria-invalid` + `aria-describedby`. Fully keyboard operable with a brand-blue focus.
 */
const meta = {
  title: "Atoms/Input",
  component: Input,
  parameters: {
    layout: "centered",
    docs: { description: { component: "Single-line text field (46px), with label, icon, hint and accessible error state." } }
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "text" },
    hint: { control: "text" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    sizeVariant: { control: "inline-radio", options: ["sm", "md"], table: { defaultValue: { summary: "md" } } },
    leftIcon: { control: false }
  },
  args: { label: "Parent name", placeholder: "Enter your name" },
  decorators: [(S) => <div className="w-80"><S /></div>]
} satisfies Meta<typeof Input>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Controlled playground — type into the field. */
export const Playground: Story = {
  render: (args) => {
    const [v, setV] = useState("");
    return <Input {...args} value={v} onChange={(e) => setV(e.target.value)} />;
  }
};

export const WithLabel: Story = { args: { label: "Email address", placeholder: "you@example.com", type: "email" } };
export const Required: Story = { args: { label: "Child's name", placeholder: "Enter child's name", required: true } };
export const WithHint: Story = { args: { label: "Pincode", placeholder: "560095", hint: "Used to find preschools near you." } };
export const WithError: Story = { args: { label: "Email address", value: "not-an-email", error: "Enter a valid email address." } };
export const WithIcon: Story = { args: { label: "Search", placeholder: "Search preschools in Bengaluru", leftIcon: <Search className="h-4 w-4" /> } };
export const EmailWithIcon: Story = { args: { label: "Email", placeholder: "you@example.com", type: "email", leftIcon: <Mail className="h-4 w-4" /> } };
export const Disabled: Story = { args: { label: "Referral code", value: "SUPER2026", disabled: true } };
export const Small: Story = { args: { label: "City", placeholder: "City", sizeVariant: "sm" } };

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      <Input label="Default" placeholder="Enter your name" />
      <Input label="Required" required placeholder="Child's name" />
      <Input label="With hint" placeholder="560095" hint="Used to find preschools near you." />
      <Input label="Error" value="not-an-email" error="Enter a valid email address." onChange={() => {}} />
      <Input label="With icon" leftIcon={<Search className="h-4 w-4" />} placeholder="Search preschools" />
      <Input label="Disabled" value="SUPER2026" disabled />
    </div>
  )
};
