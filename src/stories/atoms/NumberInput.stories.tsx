import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { NumberInput } from "@/components/atoms/NumberInput";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/NumberInput.tsx";

/**
 * `NumberInput` is the numeric stepper atom — a text field flanked by `−` / `+`
 * buttons, with `min`/`max` clamping and an optional currency `prefix`. It powers
 * the fee / 80C figures in the **FeeCalculator**, where parents nudge amounts up
 * and down in fixed steps.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `−` button | Decrements by `step`; disabled at `min`. |
 * | input | Center-aligned tabular number; type to set directly. |
 * | `prefix` | Leading adornment such as `Rs` / `₹`. |
 * | `+` button | Increments by `step`; disabled at `max`. |
 *
 * ### When to use
 * - Bounded, steppable quantities: number of children, tuition in ₹5,000 steps.
 * - Prefer a plain text `Input` for free-form numbers with no natural step/bounds.
 *
 * ### Accessibility
 * Icon buttons carry `aria-label` (Increase / Decrease). `ArrowUp` / `ArrowDown`
 * step the value. Errors render with `role="alert"` + `aria-invalid`. The input is
 * labelled by `label` (via `htmlFor`) or a supplied `aria-label`.
 */
const meta = {
  title: "Atoms/NumberInput",
  component: NumberInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Numeric stepper with −/+ buttons, min/max clamping and an optional currency prefix — the input behind the FeeCalculator's fee and 80C figures."
      }
    }
  },
  argTypes: {
    value: { description: "Controlled numeric value.", control: "number" },
    defaultValue: { description: "Initial value when uncontrolled.", control: "number", table: { category: "Uncontrolled" } },
    min: { description: "Lower bound (inclusive).", control: "number", table: { defaultValue: { summary: "0" } } },
    max: { description: "Upper bound (inclusive).", control: "number" },
    step: { description: "Increment for buttons and arrow keys.", control: "number", table: { defaultValue: { summary: "1" } } },
    prefix: { description: "Leading adornment (currency symbol).", control: "text" },
    suffix: { description: "Trailing adornment (unit).", control: "text" },
    label: { description: "Visible field label.", control: "text" },
    hint: { description: "Helper text under the field.", control: "text" },
    error: { description: "Error message; sets aria-invalid + red border.", control: "text" },
    size: { description: "Height scale (sm 40 / md 46px).", control: "inline-radio", options: ["sm", "md"], table: { defaultValue: { summary: "md" } } },
    disabled: { control: "boolean" },
    onValueChange: { action: "valueChange", table: { disable: true } }
  },
  args: {
    label: "Children in preschool",
    min: 1,
    max: 2,
    step: 1,
    defaultValue: 1,
    size: "md",
    onValueChange: fn()
  }
} satisfies Meta<typeof NumberInput>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Number of children in preschool — 80C covers up to two, so bounds are 1–2. */
export const ChildrenCount: Story = {
  args: { label: "Children in preschool", hint: "Section 80C covers up to two", min: 1, max: 2, defaultValue: 1 }
};

/** Annual tuition in ₹5,000 steps with an `Rs` prefix — the FeeCalculator's main field. */
export const CurrencyPrefix: Story = {
  args: {
    label: "Annual tuition fee",
    prefix: "Rs",
    min: 0,
    max: 2000000,
    step: 5000,
    defaultValue: 500000,
    hint: "Use the tuition figure only — not admission, transport or meals."
  }
};

/** Small (40px) height for dense rows. */
export const Small: Story = {
  args: { size: "sm", label: "Number of siblings", min: 0, max: 5, defaultValue: 2 }
};

/** Trailing unit via `suffix`, e.g. visit slots per day. */
export const WithSuffix: Story = {
  args: { label: "Campus visit slots", suffix: "/ day", min: 0, max: 12, defaultValue: 4, prefix: undefined }
};

/** Error state — `role="alert"` message and red border. */
export const WithError: Story = {
  args: { label: "Annual tuition fee", prefix: "Rs", min: 0, max: undefined, step: 5000, defaultValue: 0, error: "Enter a tuition amount to estimate your saving." }
};

/** Disabled — non-interactive, dimmed. */
export const Disabled: Story = {
  args: { label: "Children in preschool", defaultValue: 2, disabled: true }
};

/**
 * Fully controlled — state lives in a parent harness, mirroring how the
 * FeeCalculator keeps the number and a slider in sync. Args spread BEFORE
 * `value`/`onValueChange` so Storybook controls can't clobber the live state.
 */
export const Controlled: Story = {
  args: { label: "Annual tuition fee", prefix: "Rs", min: 0, max: 1000000, step: 5000 },
  render: (args) => {
    const [amount, setAmount] = useState(450000);
    return (
      <div className="w-80 space-y-3">
        <NumberInput {...args} value={amount} onValueChange={setAmount} />
        <p className="tabular text-sm text-ink-2">
          Committed value: <span className="font-semibold text-ink">Rs {amount.toLocaleString("en-IN")}</span>
        </p>
      </div>
    );
  }
};

/** All key states at a glance. */
export const Showcase: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="grid w-[340px] gap-6">
      <NumberInput label="Children in preschool" hint="80C covers up to two" min={1} max={2} defaultValue={1} onValueChange={fn()} />
      <NumberInput label="Annual tuition fee" prefix="Rs" min={0} max={2000000} step={5000} defaultValue={500000} onValueChange={fn()} />
      <NumberInput size="sm" label="Siblings (small)" min={0} max={5} defaultValue={2} onValueChange={fn()} />
      <NumberInput label="Annual tuition fee" prefix="Rs" step={5000} defaultValue={0} error="Enter an amount to estimate." onValueChange={fn()} />
      <NumberInput label="Children in preschool" defaultValue={2} disabled onValueChange={fn()} />
    </div>
  )
};
