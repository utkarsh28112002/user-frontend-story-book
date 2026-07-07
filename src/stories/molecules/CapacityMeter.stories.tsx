import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { CapacityMeter } from "@/components/molecules/CapacityMeter";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/CapacityMeter.tsx";

/**
 * `CapacityMeter` is a segmented, stacked meter that shows how a fixed capacity
 * is split across labelled segments, with a value legend underneath. It powers
 * the **FeeCalculator** and the **80C tax-savings calculator**, visualising how
 * the ₹1,50,000 Section-80C limit fills up with *Tuition*, *Other 80C* and the
 * leftover *Unused* room.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Heading + `% used` | Optional caps label and live utilisation readout. |
 * | Track | Rounded pill; leftover capacity shows through as the muted track. |
 * | Segments | Ordered coloured fills, widths proportional to `value / total`. |
 * | Legend | Colour dot + label + tabular value per segment (plus *Unused*). |
 * | Note | Optional amber callout (e.g. the new-regime heads-up). |
 *
 * ### When to use
 * Use it whenever a total budget or quota is consumed by two or more parts and
 * the split matters — 80C usage, fee-component breakdowns, seat capacity.
 *
 * ### Zero-state colour swap
 * When nothing is used, or when `inactive` is set (e.g. the new tax regime has
 * no 80C benefit), every fill and dot swaps to a muted grey so the meter clearly
 * reads as "not contributing".
 *
 * ### Accessibility
 * The track is a `role="meter"` with `aria-valuemin/max/now` and an
 * `aria-valuetext` (e.g. "₹1,50,000 of ₹1,50,000 used"); it is labelled by the
 * heading. The legend is a real `<ul>` and colour dots are `aria-hidden`.
 */
const meta = {
  title: "Molecules/CapacityMeter",
  component: CapacityMeter,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Segmented, stacked capacity meter with a value legend and a muted zero-state — used by the Fee and 80C tax-savings calculators."
      }
    }
  },
  argTypes: {
    title: { description: "Caps heading above the bar.", control: "text" },
    total: { description: "Total capacity (the denominator).", control: "number", table: { type: { summary: "number" } } },
    segments: { description: "Ordered used segments ({ label, value, color }).", control: false, table: { type: { summary: "MeterSegment[]" } } },
    showUnused: { description: "Render leftover capacity as an 'Unused' legend entry.", control: "boolean", table: { defaultValue: { summary: "true" } } },
    unusedLabel: { description: "Label for the leftover-capacity legend entry.", control: "text", table: { defaultValue: { summary: "Unused" } } },
    showPercent: { description: "Show the used-percentage beside the heading.", control: "boolean", table: { defaultValue: { summary: "true" } } },
    inactive: { description: "Force the muted zero-state (fills grey, percent dimmed).", control: "boolean", table: { defaultValue: { summary: "false" } } },
    size: { description: "Bar thickness.", control: "inline-radio", options: ["sm", "md"], table: { defaultValue: { summary: "md" } } },
    note: { control: false },
    formatValue: { control: false, table: { disable: true } }
  },
  args: {
    title: "How your ₹1.5L 80C limit is used",
    total: 150000,
    showUnused: true,
    showPercent: true,
    inactive: false,
    size: "md",
    segments: [
      { label: "Tuition", value: 150000, color: "success" },
      { label: "Other 80C", value: 0, color: "primary-soft" }
    ]
  }
} satisfies Meta<typeof CapacityMeter>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Full ₹1.5L cap consumed by tuition alone — 100% used, nothing free. */
export const FullyUsedByTuition: Story = {
  args: {
    segments: [
      { label: "Tuition", value: 150000, color: "success" },
      { label: "Other 80C", value: 0, color: "primary-soft" }
    ]
  }
};

/** Split cap: some 80C room already taken by PF/ELSS, tuition fills the rest. */
export const SharedWithOther80C: Story = {
  args: {
    segments: [
      { label: "Tuition", value: 90000, color: "success" },
      { label: "Other 80C", value: 60000, color: "primary-soft" }
    ]
  }
};

/** Partly filled — leftover capacity shows through as the muted "Unused" track. */
export const PartiallyUsed: Story = {
  args: {
    segments: [
      { label: "Tuition", value: 70000, color: "success" },
      { label: "Other 80C", value: 30000, color: "primary-soft" }
    ]
  }
};

/**
 * Zero-state colour swap — the new tax regime allows no Section-80C benefit, so
 * every fill greys out and an amber heads-up explains why.
 */
export const InactiveNewRegime: Story = {
  args: {
    inactive: true,
    segments: [
      { label: "Tuition", value: 0, color: "success" },
      { label: "Other 80C", value: 0, color: "primary-soft" }
    ],
    note: (
      <span>
        <b className="font-bold text-foreground">Heads up:</b> Section 80C isn&apos;t
        available under the new tax regime, so there&apos;s no preschool-fee
        deduction to claim here.
      </span>
    )
  }
};

/** Slim variant for tighter card layouts. */
export const Small: Story = {
  args: {
    size: "sm",
    title: "Seats filled — Nursery 2026",
    total: 40,
    unusedLabel: "Open seats",
    formatValue: (n: number) => `${Math.round(n)} seats`,
    segments: [
      { label: "Confirmed", value: 28, color: "success" },
      { label: "On hold", value: 6, color: "warning" }
    ]
  }
};

/**
 * Live harness — the interactive path used inside the FeeCalculator. Drag the
 * sliders for "Other 80C already used" and eligible tuition; the meter, legend
 * and percentage recompute against the ₹1,50,000 cap and flip to the muted
 * zero-state when nothing lands inside the limit.
 */
export const LiveHarness: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const CAP = 150000;

    function Harness() {
      const [other, setOther] = useState(40000);
      const [tuition, setTuition] = useState(150000);

      const otherInCap = Math.min(other, CAP);
      const roomLeft = Math.max(0, CAP - otherInCap);
      const tuitionInCap = Math.min(tuition, roomLeft);

      const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

      return (
        <div className="max-w-md space-y-6 rounded-xl border border-line bg-card p-6 shadow-ds-sm">
          <div className="space-y-4">
            <label className="block">
              <span className="mb-2 flex items-center justify-between text-[13px] font-semibold text-ink-2">
                Other 80C already used
                <span className="tabular text-foreground">{fmt(other)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={CAP}
                step={5000}
                value={other}
                onChange={(e) => setOther(Number(e.target.value))}
                className="w-full accent-primary"
                aria-label="Other 80C already used"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center justify-between text-[13px] font-semibold text-ink-2">
                Eligible annual tuition
                <span className="tabular text-foreground">{fmt(tuition)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={600000}
                step={10000}
                value={tuition}
                onChange={(e) => setTuition(Number(e.target.value))}
                className="w-full accent-success"
                aria-label="Eligible annual tuition"
              />
            </label>
          </div>

          <CapacityMeter
            title="How your ₹1.5L 80C limit is used"
            total={CAP}
            segments={[
              { label: "Tuition", value: tuitionInCap, color: "success" },
              { label: "Other 80C", value: otherInCap, color: "primary-soft" }
            ]}
          />
        </div>
      );
    }

    return <Harness />;
  }
};

/** Showcase of the meter across its key states. */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-md gap-8">
      <CapacityMeter
        title="Full — tuition uses the whole cap"
        total={150000}
        segments={[{ label: "Tuition", value: 150000, color: "success" }]}
      />
      <CapacityMeter
        title="Shared with other 80C"
        total={150000}
        segments={[
          { label: "Tuition", value: 90000, color: "success" },
          { label: "Other 80C", value: 60000, color: "primary-soft" }
        ]}
      />
      <CapacityMeter
        title="Partly used"
        total={150000}
        segments={[
          { label: "Tuition", value: 55000, color: "success" },
          { label: "Other 80C", value: 25000, color: "primary-soft" }
        ]}
      />
      <CapacityMeter
        title="Inactive (new regime)"
        total={150000}
        inactive
        segments={[
          { label: "Tuition", value: 0, color: "success" },
          { label: "Other 80C", value: 0, color: "primary-soft" }
        ]}
      />
    </div>
  )
};
