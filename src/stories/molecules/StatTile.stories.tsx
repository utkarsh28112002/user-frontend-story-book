import type { Meta, StoryObj } from "@storybook/react";
import { Star, ShieldCheck, Users, IndianRupee, CalendarCheck, MessageSquare } from "lucide-react";
import { StatTile } from "@/components/molecules/StatTile";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/StatTile.tsx";

/**
 * `StatTile` is the **quick-fact molecule**: a big tabular value + supporting
 * label, with an optional leading icon. Rows of these summarise a preschool's
 * rating, verification signals, fees and capacity across the detail pages.
 *
 * ### Anatomy
 * | Part | Notes |
 * | --- | --- |
 * | `icon` | Optional. Sits in an `accent`-filled rounded square, tinted `primary`. |
 * | `value` | The headline figure, rendered `text-lg font-bold` with **tabular figures** so digits align in a row. |
 * | `suffix` | Optional small unit after the value (`/mo`, `reviews`). |
 * | `label` | Caption in `ink-3`, `11.5px`. |
 *
 * ### When to use
 * | Situation | Variant |
 * | --- | --- |
 * | Standalone bordered fact card (verify strip) | `card` |
 * | Cell inside a divided stats strip you border yourself | `plain` |
 *
 * ### Accessibility
 * Presentational by default — the value/label read naturally in order. The icon is
 * `aria-hidden` (decorative). Wrap a row in a `role="group"` with an `aria-label`
 * (see **StatRow**) when the group needs a name.
 */
const meta = {
  title: "Molecules/StatTile",
  component: StatTile,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Quick-fact molecule — big tabular value + label + optional icon, in a bordered `card` or chromeless `plain` cell."
      }
    }
  },
  argTypes: {
    value: { description: "Headline figure (tabular).", control: "text" },
    label: { description: "Supporting caption under the value.", control: "text" },
    suffix: { description: "Optional small unit shown after the value.", control: "text" },
    variant: {
      description: "Bordered surface card, or chromeless cell for a self-bordered strip.",
      control: "inline-radio",
      options: ["card", "plain"],
      table: { defaultValue: { summary: "card" } }
    },
    align: {
      description: "Horizontal alignment of the contents.",
      control: "inline-radio",
      options: ["start", "center"],
      table: { defaultValue: { summary: "start" } }
    },
    tone: {
      description: "Semantic colour applied to the value.",
      control: "select",
      options: ["default", "primary", "success", "warning", "destructive"],
      table: { defaultValue: { summary: "default" } }
    },
    icon: { control: false }
  },
  args: {
    value: "4.8",
    label: "Parent rating",
    variant: "card",
    align: "start",
    tone: "default"
  }
} satisfies Meta<typeof StatTile>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Bordered fact card as used in the verification strip. */
export const Card: Story = {
  args: { value: "42", label: "Fields school-confirmed", variant: "card" }
};

/** With a leading icon in the accent square. */
export const WithIcon: Story = {
  args: {
    value: "4.8",
    label: "Parent rating",
    icon: <Star fill="currentColor" />,
    tone: "warning"
  }
};

/** Value + small unit suffix (fees). */
export const WithSuffix: Story = {
  args: {
    value: "Rs 8,500",
    suffix: "/mo",
    label: "Monthly fee",
    icon: <IndianRupee />,
    tone: "primary"
  }
};

/** Centered layout for a symmetric 3-up strip. */
export const Centered: Story = {
  args: { value: "312", label: "Reviews", align: "center" }
};

/** Chromeless cell — border it yourself in a divided strip. */
export const Plain: Story = {
  args: { value: "Mar 2026", label: "Last verified", variant: "plain" }
};

/** A divided stats strip built from `plain` tiles (the `m-stats` pattern). */
export const StatStrip: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div
      role="group"
      aria-label="Sunshine Montessori key facts"
      className="grid w-[360px] grid-cols-3 divide-x divide-line rounded-lg border border-line bg-card"
    >
      <div className="px-2 py-4">
        <StatTile variant="plain" align="center" value="4.8" label="Rating" tone="warning" />
      </div>
      <div className="px-2 py-4">
        <StatTile variant="plain" align="center" value="Verified" label="Status" tone="success" />
      </div>
      <div className="px-2 py-4">
        <StatTile variant="plain" align="center" value="312" label="Reviews" />
      </div>
    </div>
  )
};

/** Verification-strip grid of bordered cards (Sunshine Montessori, Bengaluru). */
export const VerifyGrid: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="grid w-[520px] grid-cols-2 gap-2.5 sm:grid-cols-4">
      <StatTile value="Mar 2026" label="Last verified" icon={<ShieldCheck />} tone="success" />
      <StatTile value="42" label="Fields school-confirmed" icon={<CalendarCheck />} />
      <StatTile value="120" label="Seats · ages 2–6" icon={<Users />} tone="primary" />
      <StatTile value="312" label="Parent reviews" icon={<MessageSquare />} />
    </div>
  )
};

export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => {
    const tones = ["default", "primary", "success", "warning", "destructive"] as const;
    return (
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {tones.map((t) => (
            <div key={t} className="flex flex-col gap-2">
              <span className="font-mono text-[11px] text-muted-foreground">{t}</span>
              <StatTile value="4.8" label="Parent rating" tone={t} icon={<Star fill="currentColor" />} />
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-start gap-3">
          <StatTile value="Rs 8,500" suffix="/mo" label="Monthly fee" tone="primary" />
          <StatTile value="Mar 2026" label="Last verified" variant="plain" />
          <StatTile value="120" label="Total seats" align="center" icon={<Users />} />
        </div>
      </div>
    );
  }
};
