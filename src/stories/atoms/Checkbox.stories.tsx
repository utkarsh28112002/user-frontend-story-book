import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { useMemo, useState } from "react";
import { Checkbox } from "@/components/atoms/Checkbox";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Checkbox.tsx";

/**
 * `Checkbox` is the selectable atom used across enquiry forms, listing filters and
 * the preschool **visit-checklist builder**. It is a thin, tokenised wrapper over
 * Radix Checkbox, so it is fully keyboard operable and correctly announces its state.
 *
 * ### Anatomy
 * | Part | Purpose |
 * | --- | --- |
 * | Box | 20px (or 18px `sm`) rounded square; brand-blue fill when checked/indeterminate. |
 * | Indicator | `Check` when checked, `Minus` when indeterminate. |
 * | Label | Clickable text wired to the box via `htmlFor`. |
 * | Description | Optional helper line (e.g. *why this question matters*). |
 *
 * ### When to use
 * | Use | Example |
 * | --- | --- |
 * | Multi-select | Pick amenities / focus questions for a school visit. |
 * | Standalone toggle | "I agree to be contacted about admissions." |
 * | Indeterminate | A parent "Select all" whose children are partially selected. |
 *
 * ### Accessibility
 * Renders a real `role="checkbox"` with `aria-checked` — `true`, `false`, or `mixed`
 * for the indeterminate state. The label uses `htmlFor`, the description is linked via
 * `aria-describedby`, and there is a visible `focus-visible` ring.
 */
const meta = {
  title: "Atoms/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Radix-based checkbox with brand fill, indeterminate (`aria-checked=mixed`) support, optional label + description, focus ring and disabled state."
      }
    }
  },
  argTypes: {
    label: { description: "Clickable label beside the box.", control: "text" },
    description: { description: "Secondary helper line under the label.", control: "text" },
    sizeVariant: {
      description: "Box size — sm 18px, md 20px.",
      control: "inline-radio",
      options: ["sm", "md"],
      table: { defaultValue: { summary: "md" } }
    },
    checked: {
      description: "Controlled state: true | false | \"indeterminate\".",
      control: "select",
      options: [true, false, "indeterminate"],
      table: { type: { summary: 'boolean | "indeterminate"' } }
    },
    defaultChecked: { description: "Uncontrolled initial state.", control: "boolean" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    onCheckedChange: { action: "checkedChange", table: { disable: true } }
  },
  args: {
    label: "Ask about the adult-to-child ratio",
    sizeVariant: "md",
    onCheckedChange: fn()
  }
} satisfies Meta<typeof Checkbox>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Controlled playground — toggle it and watch the state. */
export const Playground: Story = {
  render: (args) => {
    const [checked, setChecked] = useState<boolean | "indeterminate">(
      args.checked ?? false
    );
    return (
      <Checkbox
        {...args}
        checked={checked}
        onCheckedChange={(v) => {
          setChecked(v);
          args.onCheckedChange?.(v);
        }}
      />
    );
  }
};

export const Unchecked: Story = { args: { defaultChecked: false } };
export const Checked: Story = { args: { defaultChecked: true } };

/** Indeterminate — box shows a dash and announces `aria-checked="mixed"`. */
export const Indeterminate: Story = {
  args: { checked: "indeterminate", label: "Select all safety questions" }
};

/** Label + description — the checklist-item pattern from the visit-checklist builder. */
export const WithDescription: Story = {
  args: {
    label: "What is the adult-to-child ratio?",
    description: "Lower ratios mean more attention and safer supervision for each child."
  }
};

export const Disabled: Story = { args: { disabled: true, label: "CCTV in every classroom" } };
export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true, label: "Verified by SuperSchools" }
};
export const Small: Story = { args: { sizeVariant: "sm", label: "Show only verified preschools" } };

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate" checked="indeterminate" onCheckedChange={() => {}} />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled + checked" disabled defaultChecked />
      <Checkbox sizeVariant="sm" label="Small" defaultChecked />
    </div>
  )
};

/**
 * Realistic composition: the visit-checklist builder. A "Select all" parent uses the
 * indeterminate state; ticking children updates the count and the parent box.
 */
export const VisitChecklist: Story = {
  parameters: { controls: { disable: true }, layout: "padded" },
  render: () => {
    const questions = [
      {
        id: "ratio",
        label: "What is the adult-to-child ratio?",
        desc: "Lower ratios mean safer, more attentive care."
      },
      {
        id: "safety",
        label: "How do you handle drop-off and pick-up security?",
        desc: "Who is allowed to collect a child, and how is it verified?"
      },
      {
        id: "food",
        label: "Is a daily meal plan shared with parents?",
        desc: "Important for allergies and fussy eaters."
      },
      {
        id: "fees",
        label: "What is the full fee structure, in writing?",
        desc: "Ask about admission, term and hidden add-on fees."
      }
    ];
    const [picked, setPicked] = useState<Record<string, boolean>>({});
    const count = questions.filter((q) => picked[q.id]).length;
    const all: boolean | "indeterminate" = useMemo(() => {
      if (count === 0) return false;
      if (count === questions.length) return true;
      return "indeterminate";
    }, [count, questions.length]);

    return (
      <div className="w-[420px] max-w-full rounded-xl border border-line bg-card p-5 shadow-ds-sm">
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
          <Checkbox
            label="Select all questions"
            checked={all}
            onCheckedChange={(v) =>
              setPicked(
                v === true ? Object.fromEntries(questions.map((q) => [q.id, true])) : {}
              )
            }
          />
          <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-primary tabular-nums">
            {count}/{questions.length}
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {questions.map((q) => (
            <Checkbox
              key={q.id}
              label={q.label}
              description={q.desc}
              checked={!!picked[q.id]}
              onCheckedChange={(v) => setPicked((p) => ({ ...p, [q.id]: v === true }))}
            />
          ))}
        </div>
      </div>
    );
  }
};
