import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Textarea } from "@/components/atoms/Textarea";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Textarea.tsx";

/**
 * `Textarea` is the multi-line text field used for enquiry messages, review write-ups
 * and admin notes. It matches `Input` styling and adds a configurable `rows` height
 * with vertical resize.
 *
 * ### Anatomy
 * Optional label (with required asterisk) → the multi-line field → a hint **or** an
 * accessible error message below.
 *
 * ### When to use
 * | Use it for | Not for |
 * | --- | --- |
 * | Enquiry messages, reviews, longer notes | Single values (name, pincode) → use `Input` |
 *
 * ### Accessibility
 * Label is tied to the field via `htmlFor`/`id`; errors render with `role="alert"` and the
 * field exposes `aria-invalid` + `aria-describedby`. Fully keyboard operable with a
 * brand-blue focus ring.
 */
const meta = {
  title: "Atoms/Textarea",
  component: Textarea,
  parameters: {
    layout: "centered",
    docs: { description: { component: "Multi-line text field with label, hint, `rows`, vertical resize and an accessible error state — matches `Input` styling." } }
  },
  argTypes: {
    label: { control: "text", table: { type: { summary: "string" } } },
    placeholder: { control: "text", table: { type: { summary: "string" } } },
    error: { control: "text", table: { type: { summary: "string" } } },
    hint: { control: "text", table: { type: { summary: "string" } } },
    rows: { control: { type: "number", min: 1, max: 12 }, table: { type: { summary: "number" }, defaultValue: { summary: "3" } } },
    required: { control: "boolean", table: { type: { summary: "boolean" } } },
    disabled: { control: "boolean", table: { type: { summary: "boolean" } } }
  },
  args: { label: "Message", placeholder: "Tell the preschool what you'd like to know…" },
  decorators: [(S) => <div className="w-96"><S /></div>]
} satisfies Meta<typeof Textarea>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Controlled playground — type into the field. */
export const Playground: Story = {
  render: (args) => {
    const [v, setV] = useState("");
    return <Textarea {...args} value={v} onChange={(e) => setV(e.target.value)} />;
  }
};

export const WithLabel: Story = {
  args: { label: "Message to Sunshine Montessori", placeholder: "I want fee details, seat availability and a school visit slot." }
};

export const Required: Story = {
  args: { label: "Your review", required: true, placeholder: "Share your experience with other parents…" }
};

export const WithHint: Story = {
  args: { label: "Message", placeholder: "Ask about fees, timings, admissions…", hint: "Mention your child's age (2–6 yrs) and preferred program." }
};

export const WithError: Story = {
  args: {
    label: "Your review",
    required: true,
    value: "Great",
    readOnly: true,
    error: "Please write at least 20 characters so parents get a useful review."
  }
};

export const Prefilled: Story = {
  args: {
    label: "Enquiry message",
    defaultValue: "Hi, I'm interested in the Nursery program at Sunshine Montessori, Koramangala. Please share fee details (₹) and the next available visit slot for my 3-year-old.",
    rows: 4
  }
};

export const TallRows: Story = {
  args: { label: "Admission notes", rows: 6, placeholder: "Add internal notes about this enquiry…" }
};

export const Disabled: Story = {
  args: { label: "Message", value: "This enquiry has already been submitted.", disabled: true }
};

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-96 flex-col gap-4">
      <Textarea label="Default" placeholder="Tell the preschool what you'd like to know…" />
      <Textarea label="Required" required placeholder="Share your experience…" />
      <Textarea label="With hint" placeholder="Ask about fees, timings, admissions…" hint="Mention your child's age and preferred program." />
      <Textarea label="Error" value="Great" required error="Please write at least 20 characters." onChange={() => {}} />
      <Textarea label="Disabled" value="Enquiry already submitted." disabled />
    </div>
  )
};
