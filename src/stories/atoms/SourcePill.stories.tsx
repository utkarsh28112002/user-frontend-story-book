import type { Meta, StoryObj } from "@storybook/react";
import { SourcePill } from "@/components/atoms/SourcePill";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/SourcePill.tsx";

/**
 * `SourcePill` is the tiny inline provenance marker that sits beside a sensitive
 * field label on a school detail page, answering *who stands behind this fact?*
 *
 * ### Sources
 * - **verified** → editorially checked by Super Schools (teal / success)
 * - **school-provided** → owner-supplied on a claimed profile (neutral blue)
 * - **public-record** → pulled from an unclaimed public source (muted grey)
 *
 * ### Accessibility
 * Renders a plain `<span>` — decorative by default. Colour is never the only
 * signal: the text label ("verified" …) always carries the meaning.
 */
const meta = {
  title: "Atoms/SourcePill",
  component: SourcePill,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Inline provenance marker for sensitive data-field labels: verified, school-provided, or public-record."
      }
    }
  },
  argTypes: {
    source: {
      control: "inline-radio",
      options: ["verified", "school-provided", "public-record"],
      table: { defaultValue: { summary: "verified" } }
    },
    size: {
      control: "inline-radio",
      options: ["xs", "sm"],
      table: { defaultValue: { summary: "xs" } }
    },
    children: { control: "text" },
    icon: { control: false }
  },
  args: { source: "verified", size: "xs" }
} satisfies Meta<typeof SourcePill>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Editorially checked by Super Schools — the strongest trust signal. */
export const Verified: Story = { args: { source: "verified" } };

/** Owner-supplied on a claimed profile. */
export const SchoolProvided: Story = { args: { source: "school-provided" } };

/** Pulled from an unclaimed public source (school hasn't claimed the profile). */
export const PublicRecord: Story = { args: { source: "public-record" } };

/**
 * How pills appear in context — beside the field labels of a preschool detail
 * page. The same fact can carry two markers when a claimed value has also been
 * independently verified.
 */
export const OnFieldLabels: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-80 flex-col gap-4 text-sm">
      <div>
        <div className="mb-1 flex flex-wrap items-center gap-1.5 font-medium text-ink-2">
          Annual fee range
          <SourcePill source="verified" />
          <SourcePill source="school-provided" />
        </div>
        <div className="font-semibold text-ink">&#8377;4.5L &#8211; &#8377;6L</div>
      </div>
      <div>
        <div className="mb-1 flex flex-wrap items-center gap-1.5 font-medium text-ink-2">
          Teacher-to-child ratio
          <SourcePill source="verified" />
        </div>
        <div className="font-semibold text-ink">1 teacher per 5 children</div>
      </div>
      <div>
        <div className="mb-1 flex flex-wrap items-center gap-1.5 font-medium text-ink-2">
          Fire safety NOC status
          <SourcePill source="public-record" />
        </div>
        <div className="font-semibold text-ink">Valid and current</div>
      </div>
    </div>
  )
};

/** Custom label text — the pill still reads clearly at a glance. */
export const CustomLabel: Story = {
  args: { source: "verified", children: "SS verified" }
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <SourcePill source="verified" />
      <SourcePill source="school-provided" />
      <SourcePill source="public-record" />
      <SourcePill source="verified" size="sm" />
      <SourcePill source="school-provided" size="sm" />
      <SourcePill source="public-record" size="sm" />
    </div>
  )
};
