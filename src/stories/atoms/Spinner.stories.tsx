import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "@/components/atoms/Spinner";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Spinner.tsx";

/**
 * `Spinner` is the indeterminate loading atom — a CSS/SVG ring that spins until
 * work completes and its duration is unknown.
 *
 * ### Anatomy
 * A `role="status"` wrapper (announces to assistive tech) containing an
 * `aria-hidden` spinning ring plus an `sr-only` label. The ring uses
 * `border-current` / `border-t-transparent`, so it draws itself entirely from
 * `currentColor`.
 *
 * ### When to use
 * | Situation | Use |
 * | --- | --- |
 * | Button submitting an enquiry | `sm` inline spinner, inherits button text colour |
 * | Card / section still fetching | `md`–`lg` centred spinner |
 * | Full-page / route transition | `xl` spinner on a neutral surface |
 *
 * ### Colour
 * The spinner has **no colour of its own** — set `text-*` on it or a parent and
 * it follows (`text-primary`, `text-white` on a CTA, `text-ink-3` on muted UI).
 *
 * ### Accessibility
 * `role="status"` + `aria-live="polite"` + `aria-label` (default `"Loading"`).
 * The visual ring is `aria-hidden`; a visually-hidden label carries the text.
 */
const meta = {
  title: "Atoms/Spinner",
  component: Spinner,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Indeterminate loading spinner — `currentColor` ring, 5 sizes, `role=status` with an accessible label."
      }
    }
  },
  argTypes: {
    size: {
      description: "Diameter / stroke scale (xs 12 / sm 16 / md 24 / lg 32 / xl 48px).",
      control: "inline-radio",
      options: ["xs", "sm", "md", "lg", "xl"],
      table: { defaultValue: { summary: "md" } }
    },
    label: {
      description: "Accessible label announced by screen readers.",
      control: "text",
      table: { defaultValue: { summary: "Loading" } }
    },
    className: { control: "text", description: "Extra classes — set a `text-*` colour here." }
  },
  args: { size: "md", label: "Loading" }
} satisfies Meta<typeof Spinner>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Default indeterminate spinner, inheriting the ambient ink text colour. */
export const Default: Story = {};

/** Inherits `currentColor` — here the brand primary. */
export const Primary: Story = {
  render: (args) => <Spinner {...args} className="text-primary" />
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-end gap-6 text-primary">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
        <div key={s} className="flex flex-col items-center gap-2">
          <Spinner size={s} />
          <span className="font-mono text-[11px] text-ink-3">{s}</span>
        </div>
      ))}
    </div>
  )
};

/** Because the ring is `currentColor`, it recolours purely from a `text-*` class. */
export const Colours: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-6">
      {[
        ["text-primary", "primary"],
        ["text-success", "success"],
        ["text-warning", "warning"],
        ["text-destructive", "destructive"],
        ["text-ink-3", "muted"]
      ].map(([cls, name]) => (
        <div key={name} className="flex flex-col items-center gap-2">
          <Spinner size="lg" className={cls} label={`Loading ${name}`} />
          <span className="font-mono text-[11px] text-ink-3">{name}</span>
        </div>
      ))}
    </div>
  )
};

/** On a dark CTA the spinner reads white via `text-white`. */
export const OnColouredSurface: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[15px] font-semibold text-white shadow-cta">
      <Spinner size="sm" className="text-white" label="Sending enquiry" />
      Sending enquiry…
    </div>
  )
};

/** Realistic loading state — a preschool card still fetching from the listing. */
export const CardLoading: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex h-40 w-72 flex-col items-center justify-center gap-3 rounded-xl border border-line bg-card text-ink-3 shadow-ds-sm">
      <Spinner size="lg" className="text-primary" label="Loading school details" />
      <p className="text-sm text-ink-2">Loading Sunshine Montessori…</p>
    </div>
  )
};

export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="flex items-end gap-6 text-primary">
        {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
          <Spinner key={s} size={s} />
        ))}
      </div>
      <div className="flex items-center gap-6">
        <Spinner size="lg" className="text-primary" />
        <Spinner size="lg" className="text-success" />
        <Spinner size="lg" className="text-warning" />
        <Spinner size="lg" className="text-destructive" />
        <Spinner size="lg" className="text-ink-3" />
      </div>
    </div>
  )
};
