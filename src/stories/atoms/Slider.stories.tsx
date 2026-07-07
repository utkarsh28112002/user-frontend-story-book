import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { useState } from "react";
import { Slider } from "@/components/atoms/Slider";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Slider.tsx";

/**
 * `Slider` is the single-value range slider used across the Super Schools fee & tax
 * calculators (annual tuition, 80C investment room, distance radius). Brand-blue or
 * success/teal track fill, a 22px thumb, and a value bubble that follows the thumb.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Track | 6px rounded rail (`bg-line`). |
 * | Fill | Portion from `min` → current value (`bg-primary` / `bg-success`). |
 * | Thumb | 22px draggable handle with white ring + `role="slider"`. |
 * | Bubble | Formatted value shown above the thumb on hover / drag / focus. |
 * | Scale | Optional min · mid · max captions under the track. |
 *
 * ### When to use
 * Continuous numeric input where the exact figure is less important than quick,
 * approximate selection — fees, budgets, distance, ages. Pair with a number field
 * when a precise value must also be typed.
 *
 * ### Accessibility
 * The thumb is a focusable `role="slider"` with `aria-valuemin/max/now/text` and
 * `aria-orientation`. Fully keyboard operable: arrows (± step), PageUp/PageDown
 * (± 10%), Home/End (min/max), with a visible focus ring. Provide `label` or
 * `aria-label` for a name.
 */
const meta = {
  title: "Atoms/Slider",
  component: Slider,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Single-value range slider — brand track/thumb, following value bubble, min/max/step, controlled or uncontrolled, fully keyboard operable."
      }
    }
  },
  argTypes: {
    value: { control: false, description: "Controlled value (omit for uncontrolled)." },
    defaultValue: { control: "number", description: "Initial value when uncontrolled." },
    min: { control: "number", table: { defaultValue: { summary: "0" } } },
    max: { control: "number", table: { defaultValue: { summary: "100" } } },
    step: { control: "number", table: { defaultValue: { summary: "1" } } },
    variant: {
      control: "inline-radio",
      options: ["primary", "success"],
      description: "Track fill + thumb colour.",
      table: { defaultValue: { summary: "primary" } }
    },
    bubble: {
      control: "inline-radio",
      options: ["active", "always", "off"],
      description: "When to show the value bubble.",
      table: { defaultValue: { summary: "active" } }
    },
    disabled: { control: "boolean" },
    label: { control: "text" },
    formatValue: { control: false },
    scale: { control: false },
    onValueChange: { action: "valueChange", table: { disable: true } }
  },
  args: {
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 40,
    variant: "primary",
    bubble: "active",
    "aria-label": "Value",
    onValueChange: fn()
  },
  decorators: [(S) => <div className="w-80"><S /></div>]
} satisfies Meta<typeof Slider>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

const inr = (v: number) =>
  "₹" + new Intl.NumberFormat("en-IN").format(v);

/** Uncontrolled playground — drag the thumb or focus it and use the arrow keys. */
export const Playground: Story = {};

/** Brand-blue slider, value bubble pinned on. */
export const Default: Story = {
  args: { defaultValue: 60, bubble: "always", "aria-label": "Rating" }
};

/** Success/teal variant — used for the "80C room already used" slider. */
export const Success: Story = {
  args: { variant: "success", defaultValue: 45, bubble: "always", "aria-label": "Investment" }
};

/** With a visible label and a min · mid · max scale. */
export const WithLabelAndScale: Story = {
  args: {
    label: "Distance from home",
    min: 0,
    max: 20,
    step: 1,
    defaultValue: 5,
    bubble: "always",
    formatValue: (v) => `${v} km`,
    scale: { min: "0 km", mid: "10 km", max: "20 km" }
  }
};

/** Annual tuition — money formatting, ₹5,000 steps, teal fill on a wide range. */
export const AnnualTuition: Story = {
  args: {
    label: "Annual tuition (Sunshine Montessori, Bengaluru)",
    min: 0,
    max: 1_000_000,
    step: 5_000,
    defaultValue: 500_000,
    bubble: "always",
    formatValue: inr,
    scale: { min: "₹0", mid: "₹5L", max: "₹10L+" }
  }
};

export const Disabled: Story = {
  args: { label: "Locked", defaultValue: 30, disabled: true, bubble: "always" }
};

/** Bubble hidden entirely (`bubble="off"`) for compact rows. */
export const NoBubble: Story = {
  args: { defaultValue: 50, bubble: "off", "aria-label": "Volume" }
};

/** Fully controlled — the parent owns state and echoes it live. */
export const Controlled: Story = {
  render: (args) => {
    const [age, setAge] = useState(3);
    return (
      <div className="flex w-80 flex-col gap-3">
        <Slider
          {...args}
          value={age}
          onValueChange={setAge}
          min={2}
          max={6}
          step={1}
          label="Child's age"
          bubble="always"
          formatValue={(v) => `${v} yrs`}
          scale={{ min: "2 yrs", max: "6 yrs" }}
        />
        <p className="text-[13px] text-ink-2">
          Showing preschools for a <span className="font-semibold text-ink">{age}-year-old</span> in Pune.
        </p>
      </div>
    );
  }
};

/** All key configurations side by side. */
export const Showcase: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  decorators: [(S) => <S />],
  render: () => (
    <div className="flex w-96 flex-col gap-8">
      <Slider label="Primary" defaultValue={65} bubble="always" aria-label="Primary" />
      <Slider label="Success" variant="success" defaultValue={40} bubble="always" aria-label="Success" />
      <Slider
        label="Monthly fee budget"
        min={0}
        max={50_000}
        step={1_000}
        defaultValue={18_000}
        bubble="always"
        formatValue={inr}
        scale={{ min: "₹0", mid: "₹25K", max: "₹50K" }}
      />
      <Slider label="Disabled" defaultValue={30} disabled bubble="always" aria-label="Disabled" />
    </div>
  )
};
