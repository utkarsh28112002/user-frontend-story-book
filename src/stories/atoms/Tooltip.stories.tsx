import type { Meta, StoryObj } from "@storybook/react";
import { BadgeCheck, HelpCircle, Info, Share2 } from "lucide-react";
import { Tooltip } from "@/components/atoms/Tooltip";
import { Button } from "@/components/atoms/Button";
import { IconButton } from "@/components/atoms/IconButton";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Tooltip.tsx";

/**
 * `Tooltip` is the hover/focus hint atom, built on Radix. It explains an
 * icon-only control, a badge or a truncated value without stealing space in the
 * layout.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `children` (trigger) | The element the hint is anchored to. |
 * | `content` | The floating bubble text. |
 * | `Arrow` | Optional pointer toward the trigger (`arrow`). |
 *
 * ### When to use
 * - Naming an icon-only action (share, save, info).
 * - Expanding on a status badge ("Verified", "Claimed").
 * - Explaining a metric or abbreviation inline.
 * Don't use it for essential content, long copy, or interactive elements.
 *
 * ### Accessibility
 * Opens on **hover and keyboard focus**, dismisses on `Escape`, and is exposed
 * as `role="tooltip"`. A single `TooltipProvider` is already mounted globally in
 * preview — do not add another.
 */
const meta = {
  title: "Atoms/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Radix-based hover/focus hint — configurable side, alignment, arrow and open delay, on an accessible `role=\"tooltip\"` bubble."
      }
    }
  },
  argTypes: {
    content: { description: "Hint text shown in the bubble.", control: "text" },
    side: {
      description: "Edge of the trigger to render against.",
      control: "inline-radio",
      options: ["top", "right", "bottom", "left"],
      table: { defaultValue: { summary: "top" } }
    },
    align: {
      description: "Alignment along the chosen edge.",
      control: "inline-radio",
      options: ["start", "center", "end"],
      table: { defaultValue: { summary: "center" } }
    },
    sideOffset: {
      description: "Gap in px between trigger and bubble.",
      control: { type: "number", min: 0, max: 24 },
      table: { defaultValue: { summary: "6" } }
    },
    arrow: { description: "Show the pointer arrow.", control: "boolean", table: { defaultValue: { summary: "true" } } },
    delayDuration: {
      description: "Hover dwell before opening (ms).",
      control: { type: "number", min: 0, max: 1000, step: 50 },
      table: { defaultValue: { summary: "200" } }
    },
    children: { control: false },
    open: { control: false },
    defaultOpen: { control: false }
  },
  args: {
    content: "Independently verified by Super Schools",
    side: "top",
    align: "center",
    sideOffset: 6,
    arrow: true,
    delayDuration: 200,
    children: <Button variant="outline">Hover me</Button>
  }
} satisfies Meta<typeof Tooltip>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Naming an icon-only action — the most common real usage. */
export const OnIconButton: Story = {
  args: {
    content: "Share this preschool",
    children: <IconButton aria-label="Share" icon={<Share2 className="h-4 w-4" />} />
  }
};

/** Explaining a status badge. */
export const OnBadge: Story = {
  args: {
    content: "Documents & site visit checked by our team",
    children: (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-[13px] font-semibold text-success">
        <BadgeCheck className="h-4 w-4" aria-hidden />
        Verified
      </span>
    )
  }
};

/** Open by default, so the docs frame captures the bubble without hovering. */
export const OpenByDefault: Story = {
  args: {
    defaultOpen: true,
    content: "Fees are per year, exclusive of admission charges",
    children: (
      <button
        type="button"
        aria-label="About fees"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-3 hover:bg-surface-2 hover:text-ink-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <Info className="h-4 w-4" aria-hidden />
      </button>
    )
  }
};

/** Instant open (`delayDuration: 0`) for dense toolbars. */
export const NoDelay: Story = {
  args: { delayDuration: 0, content: "Opens instantly", children: <Button variant="ghost">No delay</Button> }
};

/** All four sides, each shown open for comparison. */
export const Sides: Story = {
  parameters: { layout: "centered", controls: { disable: true } },
  render: () => (
    <div className="grid grid-cols-2 gap-10 p-10">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side} side={side} defaultOpen content={`Side: ${side}`}>
          <Button variant="secondary" className="capitalize">
            {side}
          </Button>
        </Tooltip>
      ))}
    </div>
  )
};

/** Showcase of realistic Super Schools hints across triggers. */
export const Showcase: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-6 p-8">
      <Tooltip content="Independently verified by Super Schools" side="top">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-[13px] font-semibold text-success">
          <BadgeCheck className="h-4 w-4" aria-hidden />
          Verified
        </span>
      </Tooltip>

      <Tooltip content="Share Sunshine Montessori, Koramangala" side="bottom">
        <IconButton aria-label="Share" icon={<Share2 className="h-4 w-4" />} />
      </Tooltip>

      <Tooltip content="Rs 1,20,000 / year · ages 2–6" side="right">
        <Button variant="tertiary" leftIcon={<HelpCircle className="h-4 w-4" />}>
          Fee details
        </Button>
      </Tooltip>

      <Tooltip content="Listing claimed by the school owner" side="left" arrow={false}>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[13px] font-semibold text-primary">
          Claimed
        </span>
      </Tooltip>
    </div>
  )
};
