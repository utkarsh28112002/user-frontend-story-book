import type { Meta, StoryObj } from "@storybook/react";
import { useEffect, useState } from "react";
import { Progress } from "@/components/molecules/Progress";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/Progress.tsx";

/**
 * `Progress` communicates how far along a task is — profile completion, a preschool
 * visit checklist, document upload/verification, or an onboarding stepper.
 *
 * ### Anatomy
 * - **Track** — the neutral `bg-surface-2` rail (linear) or background ring (circular).
 * - **Indicator** — the filled portion, coloured by `tone` and clamped to `0…max`.
 * - **Label** *(optional)* — auto percentage or custom text; a `Check` badge on completion.
 *
 * ### When to use which
 * | Prop | Use for |
 * | --- | --- |
 * | `variant="linear"` | Inline meters, list rows, wide cards (profile completion, checklist). |
 * | `variant="circular"` | Compact stat tiles / dashboards where the number sits inside the ring. |
 * | `tone="success"` | A finished / verified state (teal). |
 * | `tone="warning"` | An at-risk / incomplete state (amber). |
 *
 * ### Accessibility
 * Renders `role="progressbar"` with `aria-valuenow / -valuemin / -valuemax`. Provide
 * `ariaLabel` when there is no visible label, and `valueText` for a human phrasing
 * (e.g. "7 of 12 questions selected").
 */
const meta = {
  title: "Molecules/Progress",
  component: Progress,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Linear + circular progress with value/max, animated fill, optional completion label and a proper `role=progressbar`."
      }
    }
  },
  argTypes: {
    value: { description: "Current value (clamped to 0…max).", control: { type: "range", min: 0, max: 100, step: 1 }, table: { type: { summary: "number" } } },
    max: { description: "Maximum value the indicator represents.", control: "number", table: { defaultValue: { summary: "100" } } },
    variant: { description: "Linear bar or circular ring.", control: "inline-radio", options: ["linear", "circular"], table: { defaultValue: { summary: "linear" } } },
    size: { description: "Track thickness / ring diameter.", control: "inline-radio", options: ["sm", "md", "lg"], table: { defaultValue: { summary: "md" } } },
    tone: { description: "Colour intent (semantic token).", control: "select", options: ["primary", "success", "warning", "destructive"], table: { defaultValue: { summary: "primary" } } },
    animated: { description: "Animate the fill on mount / value change.", control: "boolean", table: { defaultValue: { summary: "true" } } },
    showLabel: { description: "Show percentage / label.", control: "boolean" },
    completeAccent: { description: "Show a check badge once value ≥ max.", control: "boolean" },
    label: { control: "text", description: "Custom label overriding the auto percentage." },
    ariaLabel: { control: "text" },
    valueText: { control: "text" }
  },
  args: {
    value: 62,
    max: 100,
    variant: "linear",
    size: "md",
    tone: "primary",
    animated: true,
    showLabel: true
  }
} satisfies Meta<typeof Progress>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  decorators: [(S) => <div className="w-80"><S /></div>]
};

/** Profile-completion meter on a Sunshine Montessori listing card. */
export const Linear: Story = {
  args: { value: 62, showLabel: true, label: "Profile completeness", ariaLabel: "Profile completeness" },
  decorators: [(S) => <div className="w-80"><S /></div>]
};

/** Compact ring for a dashboard stat tile. */
export const Circular: Story = {
  args: { variant: "circular", value: 62, showLabel: true, ariaLabel: "Profile completeness" }
};

/** Verified / finished — teal success tone with a completion check. */
export const Complete: Story = {
  args: { value: 100, tone: "success", showLabel: true, completeAccent: true, label: "Verification", ariaLabel: "Verification complete" },
  decorators: [(S) => <div className="w-80"><S /></div>]
};

/** Amber warning tone for an incomplete / at-risk profile. */
export const Warning: Story = {
  args: { value: 35, tone: "warning", showLabel: true, label: "Documents uploaded", ariaLabel: "Documents uploaded" },
  decorators: [(S) => <div className="w-80"><S /></div>]
};

/** Circular ring that fills to 100% and swaps to a success check. */
export const CircularComplete: Story = {
  args: { variant: "circular", size: "lg", value: 100, tone: "success", showLabel: true, completeAccent: true, ariaLabel: "Onboarding complete" }
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6 w-80">
      {(["sm", "md", "lg"] as const).map((s) => (
        <div key={s} className="flex flex-col gap-1">
          <span className="font-mono text-[11px] text-muted-foreground">{s}</span>
          <Progress variant="linear" size={s} value={64} ariaLabel={`${s} progress`} />
        </div>
      ))}
      <div className="flex items-end gap-6">
        {(["sm", "md", "lg"] as const).map((s) => (
          <Progress key={s} variant="circular" size={s} value={64} showLabel ariaLabel={`${s} ring`} />
        ))}
      </div>
    </div>
  )
};

export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      {([
        ["primary", 62, "In progress"],
        ["success", 100, "Verified"],
        ["warning", 40, "Needs attention"],
        ["destructive", 18, "Overdue"]
      ] as const).map(([tone, v, lbl]) => (
        <Progress key={tone} tone={tone} value={v} showLabel label={lbl} completeAccent ariaLabel={lbl} />
      ))}
    </div>
  )
};

/**
 * Live preschool visit-checklist meter — mirrors the checklist-builder tool where
 * parents select questions to take on a school tour. Fills automatically over time.
 */
export const VisitChecklist: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const total = 12;
    const [selected, setSelected] = useState(3);
    useEffect(() => {
      const id = setInterval(() => setSelected((n) => (n >= total ? 3 : n + 1)), 900);
      return () => clearInterval(id);
    }, []);
    const done = selected >= total;
    return (
      <div className="w-96 rounded-xl border border-line bg-card p-5 shadow-ds-sm">
        <div className="mb-1 text-[15px] font-bold tracking-[-0.02em] text-foreground">Your visit checklist</div>
        <p className="mb-4 text-[13px] text-ink-3">Sunshine Montessori, Koramangala · Bengaluru</p>
        <Progress
          value={selected}
          max={total}
          tone={done ? "success" : "primary"}
          showLabel
          completeAccent
          label={`${selected} of ${total} questions`}
          ariaLabel="Checklist progress"
          valueText={`${selected} of ${total} questions selected`}
        />
        <p className="mt-3 text-[12.5px] text-ink-3">
          {done ? "All set — take this checklist on every tour." : "Pick the questions that matter to your family."}
        </p>
      </div>
    );
  }
};

export const Showcase: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-4">
        <span className="font-mono text-[11px] text-muted-foreground">linear</span>
        <Progress value={82} tone="primary" showLabel label="Profile completeness" ariaLabel="Profile completeness" />
        <Progress value={100} tone="success" showLabel completeAccent label="Verification" ariaLabel="Verification complete" />
        <Progress value={35} tone="warning" showLabel label="Documents" ariaLabel="Documents" />
      </div>
      <div className="flex items-center gap-6">
        <span className="font-mono text-[11px] text-muted-foreground">circular</span>
        <Progress variant="circular" value={68} showLabel ariaLabel="68 percent" />
        <Progress variant="circular" value={100} tone="success" showLabel completeAccent ariaLabel="Complete" />
      </div>
    </div>
  )
};
