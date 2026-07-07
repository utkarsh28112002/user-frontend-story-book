import type { Meta, StoryObj } from "@storybook/react";
import { Divider } from "@/components/atoms/Divider";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Divider.tsx";

/**
 * `Divider` is a thin rule that separates sections of content.
 *
 * ### Anatomy
 * A hairline drawn with the `border-line` token. In `horizontal` mode it can
 * carry a **centered label** (rendered as line / text / line); in `vertical`
 * mode it self-stretches to the height of its flex row.
 *
 * ### When to use
 * | Situation | Use |
 * | --- | --- |
 * | Separate stacked sections (Overview / Fees / Reviews) | horizontal, `spacing="md"` |
 * | Split inline meta (Verified · 4.6★ · Play + Daycare) | vertical inside a flex row |
 * | Break an auth/CTA flow ("OR enquire on WhatsApp") | horizontal with `label` |
 *
 * ### Accessibility
 * Renders `role="separator"` with the correct `aria-orientation`. The two rule
 * segments are `aria-hidden`, so screen readers announce a single separator whose
 * optional label remains readable.
 */
const meta = {
  title: "Atoms/Divider",
  component: Divider,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A hairline separator using the `border-line` token — horizontal or vertical, with an optional centered label and configurable spacing."
      }
    }
  },
  argTypes: {
    orientation: {
      description: "Layout direction of the rule.",
      control: "inline-radio",
      options: ["horizontal", "vertical"],
      table: { type: { summary: "horizontal | vertical" }, defaultValue: { summary: "horizontal" } }
    },
    tone: {
      description: "Line colour weight.",
      control: "inline-radio",
      options: ["default", "strong", "accent"],
      table: { type: { summary: "default | strong | accent" }, defaultValue: { summary: "default" } }
    },
    spacing: {
      description: "Vertical margin around a horizontal divider.",
      control: "inline-radio",
      options: ["none", "sm", "md", "lg"],
      table: { type: { summary: "none | sm | md | lg" }, defaultValue: { summary: "none" } }
    },
    label: { description: "Optional centered label (horizontal only).", control: "text" },
    className: { control: false }
  },
  args: { orientation: "horizontal", tone: "default", spacing: "none" }
} satisfies Meta<typeof Divider>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  decorators: [
    (S) => (
      <div className="w-96 rounded-lg border border-line bg-card p-6">
        <S />
      </div>
    )
  ]
};

/** Plain horizontal rule separating two stacked sections. */
export const Horizontal: Story = {
  args: { spacing: "md" },
  render: (args) => (
    <div className="w-96">
      <p className="text-[15px] text-foreground">Sunshine Montessori, Koramangala</p>
      <Divider {...args} />
      <p className="text-[15px] text-ink-2">Ages 2–6 · Play, Nursery, LKG, UKG</p>
    </div>
  )
};

/** Centered label — used to break an enquiry / auth flow. */
export const WithLabel: Story = {
  args: { label: "OR", spacing: "md" },
  render: (args) => (
    <div className="w-96 rounded-lg border border-line bg-card p-6">
      <button className="h-11 w-full rounded-md bg-primary text-[15px] font-semibold text-primary-foreground">
        Book a visit
      </button>
      <Divider {...args} />
      <button className="h-11 w-full rounded-md bg-whatsapp text-[15px] font-semibold text-white">
        Enquire on WhatsApp
      </button>
    </div>
  )
};

/** Vertical divider splitting inline metadata inside a flex row. */
export const Vertical: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex h-6 items-center gap-3 text-sm text-ink-2">
      <span className="font-medium text-success">Verified</span>
      <Divider orientation="vertical" />
      <span className="tabular">4.6 ★</span>
      <Divider orientation="vertical" />
      <span>Bengaluru</span>
      <Divider orientation="vertical" />
      <span>₹8,500/mo</span>
    </div>
  )
};

/** All three tone weights. */
export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-96 flex-col gap-6">
      {(["default", "strong", "accent"] as const).map((t) => (
        <div key={t} className="flex flex-col gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">{t}</span>
          <Divider tone={t} />
        </div>
      ))}
    </div>
  )
};

/** Every orientation, spacing and label variant on realistic content. */
export const Showcase: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex max-w-lg flex-col gap-8">
      <section className="rounded-lg border border-line bg-card p-6">
        <h3 className="text-base font-bold tracking-[-0.02em] text-foreground">Overview</h3>
        <p className="mt-1 text-sm text-ink-2">A Montessori preschool in Pune for ages 2–6.</p>
        <Divider spacing="md" />
        <h3 className="text-base font-bold tracking-[-0.02em] text-foreground">Fees</h3>
        <p className="mt-1 text-sm text-ink-2 tabular">₹8,500 / month · Annual ₹12,000</p>
      </section>

      <div className="flex h-6 items-center gap-3 text-sm text-ink-2">
        <span className="font-medium text-success">Verified</span>
        <Divider orientation="vertical" />
        <span className="tabular">4.6 ★ (128)</span>
        <Divider orientation="vertical" />
        <span>Claimed</span>
      </div>

      <div className="rounded-lg border border-line bg-card p-6">
        <Divider label="More schools nearby" tone="accent" spacing="sm" />
      </div>
    </div>
  )
};
