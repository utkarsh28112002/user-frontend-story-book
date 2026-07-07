import type { Meta, StoryObj } from "@storybook/react";
import { BadgeCheck, Clock, Star } from "lucide-react";
import { Badge } from "@/components/atoms/Badge";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Badge.tsx";

/**
 * `Badge` is a pill for status / category / trust markers. Six variants; supply an
 * `icon` for trust cues. Keep labels to one or two words.
 *
 * ### Trust markers (product usage)
 * - **Verified** → `success` + check icon
 * - **Admissions Open** → `success`
 * - **Claimed** → `secondary`
 * - **Unclaimed** → `outline` / `warning`
 *
 * ### Accessibility
 * Renders a plain `<span>` — decorative by default. Always keep a text label so meaning
 * survives for colour-blind / screen-reader users. For live counts, add `role="status"`.
 */
const meta = {
  title: "Atoms/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
    docs: { description: { component: "Pill-shaped status / trust / category label. Six variants + optional icon." } }
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["default", "secondary", "success", "warning", "destructive", "outline"],
      table: { defaultValue: { summary: "default" } }
    },
    children: { control: "text" },
    icon: { control: false }
  },
  args: { variant: "default", children: "New" }
} satisfies Meta<typeof Badge>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Default: Story = { args: { variant: "default", children: "New" } };
export const Secondary: Story = { args: { variant: "secondary", children: "Claimed" } };
export const Success: Story = { args: { variant: "success", children: "Admissions Open" } };
export const Warning: Story = { args: { variant: "warning", children: "Few seats left" } };
export const Destructive: Story = { args: { variant: "destructive", children: "Closed" } };
export const Outline: Story = { args: { variant: "outline", children: "Playgroup" } };

/** Trust markers with icons — the most common product usage. */
export const TrustMarkers: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="success" icon={<BadgeCheck className="h-3.5 w-3.5" />}>Verified</Badge>
      <Badge variant="success">Admissions Open</Badge>
      <Badge variant="secondary">Claimed</Badge>
      <Badge variant="outline" icon={<Clock className="h-3 w-3" />}>Unclaimed</Badge>
      <Badge variant="default" icon={<Star className="h-3 w-3" />}>4.8</Badge>
    </div>
  )
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  )
};
