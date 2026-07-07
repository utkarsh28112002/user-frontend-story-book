import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { FeeCalculator } from "@/components/organisms/FeeCalculator";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/FeeCalculator.tsx";

/**
 * `FeeCalculator` is the **Section-80C preschool tax-savings calculator** — a real,
 * live-computing organism. A control panel drives a **sticky result panel** that
 * recomputes on every keystroke, drag or select.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Regime `Select` | Old (allows 80C) vs New (no 80C) — flips the whole tool into its zero-state. |
 * | Class chips | Preset tuition figures (Playgroup / Nursery / LKG / UKG). |
 * | Tuition field | `NumberInput` ⇄ `Slider`, kept in sync on the same figure. |
 * | Children toggle | 1 or 2 kids — 80C covers up to two. |
 * | Slab `Select` | Old-regime marginal rate (5 / 20 / 30%). |
 * | Other-80C `Slider` | How much of the ₹1.5L cap is already used by PF/PPF/ELSS/insurance. |
 * | Result hero | Headline saving; teal when it applies, grey in the zero-state. |
 * | `CapacityMeter` | Splits the ₹1.5L cap into Tuition / Other-80C / Unused. |
 * | Effective fee | Tuition after the benefit is applied. |
 *
 * ### Formula (FY 2025-26)
 * `totalTuition = tuition × children` · `roomLeft = max(0, cap − other80C)` ·
 * `eligible = oldRegime ? min(totalTuition, roomLeft) : 0` ·
 * `saving = round(eligible × slab × 1.04)` · `effective = totalTuition − saving`.
 *
 * ### When to use
 * On parent-guide / fee pages where a family wants to see how much income tax
 * their preschool tuition can save under the old regime — and what fees really
 * cost after the benefit.
 *
 * ### Accessibility
 * Every control is labelled; the class/children chip rows are `role="group"` with
 * `aria-pressed` chips; the result is an `aria-live="polite"` region so the updated
 * saving is announced. Decorative icons are `aria-hidden`.
 */
const meta = {
  title: "Organisms/FeeCalculator",
  component: FeeCalculator,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Live Section-80C tax-savings calculator: synced NumberInput/Slider tuition field, preset chips, regime/slab selects and a sticky result panel with a CapacityMeter of the ₹1.5L cap."
      }
    }
  },
  argTypes: {
    cap: {
      description: "Combined 80C cap (the meter denominator).",
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "150000" } }
    },
    cess: {
      description: "Health & education cess multiplier.",
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "1.04" } }
    },
    defaultTuition: {
      description: "Initial annual tuition (rupees).",
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "500000" } }
    },
    maxTuition: {
      description: "Upper bound for the tuition NumberInput.",
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "2000000" } }
    },
    sliderMax: {
      description: "Upper bound for the tuition Slider.",
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "1000000" } }
    },
    presets: {
      description: "Class preset chips (label + tuition + note).",
      control: false,
      table: { type: { summary: "FeeCalculatorPreset[]" }, defaultValue: { summary: "Playgroup…UKG" } }
    },
    slabs: {
      description: "Old-regime slab options (rate + label).",
      control: false,
      table: { type: { summary: "FeeCalculatorSlab[]" }, defaultValue: { summary: "5 / 20 / 30%" } }
    },
    onChange: {
      description: "Fires with the computed result on every recompute.",
      table: { disable: true }
    },
    className: { control: false, table: { disable: true } }
  },
  args: {
    defaultTuition: 500000,
    onChange: fn()
  }
} satisfies Meta<typeof FeeCalculator>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Default old-regime state — ₹5L Nursery tuition, 30% slab, nothing else used → ₹46,800 saved. */
export const Playground: Story = {};

/**
 * The **zero-state** walkthrough. The tool always boots on the *old* regime, so it
 * opens live; switch the “Which tax regime are you on?” select to **New regime** and
 * Section 80C no longer applies — the hero and meter swap to muted grey, the slab /
 * other-80C inputs dim, and a heads-up note appears.
 */
export const NewRegimeZeroState: Story = {
  args: { defaultTuition: 500000 },
  render: (args) => (
    <div className="mx-auto max-w-5xl">
      {/* Renders in the default old regime; use the in-tool select to switch to New. */}
      <FeeCalculator {...args} />
      <p className="mt-3 text-xs text-ink-4">
        Switch the “Which tax regime are you on?” select to <b>New regime</b> to see the muted zero-state.
      </p>
    </div>
  )
};

/** A modest ₹1.2L fee. Drop the income-tax slab select to **5%** to see a much smaller (but real) saving. */
export const LowSlab: Story = {
  args: { defaultTuition: 120000 }
};

/** Premium tuition well above the ₹1.5L cap — the eligible amount is capped at the room left. */
export const HighTuition: Story = {
  args: { defaultTuition: 900000 }
};

/**
 * A school that only runs Nursery → UKG — custom preset chips with a matching
 * default tuition, showing that the class presets are fully configurable.
 */
export const CustomPresets: Story = {
  args: {
    defaultTuition: 550000,
    presets: [
      { label: "Nursery", tuition: 500000, note: "₹5.0L" },
      { label: "LKG", tuition: 550000, note: "₹5.5L" },
      { label: "UKG", tuition: 600000, note: "₹6.0L" }
    ]
  }
};

/** Full-width showcase on a muted page background, as it appears on a parent-guide page. */
export const OnPage: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div className="min-h-screen bg-surface-2 px-4 py-10">
      <div className="mx-auto mb-6 max-w-5xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-success">
          Often missed by parents
        </span>
        <h1 className="mt-3 text-[clamp(1.6rem,4vw,2.4rem)] font-bold leading-tight tracking-[-0.02em] text-foreground">
          Save on tax with your preschool fees
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-2">
          The tuition portion of your fees can count toward a Section 80C deduction of up to ₹1,50,000
          a year. Adjust the inputs to estimate how much income tax you could save.
        </p>
      </div>
      <FeeCalculator {...args} />
    </div>
  )
};
