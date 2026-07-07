import type { Meta, StoryObj } from "@storybook/react";
import {
  BadgeCheck,
  Building2,
  CheckCheck,
  Clock,
  Eye,
  Info,
  MessageSquare,
  RefreshCw,
  Users
} from "lucide-react";
import { QuickFactsStrip, type QuickFact } from "@/components/molecules/QuickFactsStrip";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/QuickFactsStrip.tsx";

/**
 * `QuickFactsStrip` is a row of **icon + value + label** facts separated by thin
 * dividers — the trust/signal strip that sits under the hero on a preschool
 * detail page.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Icon tile | 36px tinted square; `tone` (`success` / `primary` / `warning` / `neutral`) sets the colour. |
 * | Value | Bold headline fact (e.g. *Verified school*, *1,247 enquiries*). |
 * | Label | Muted supporting caption below the value. |
 * | Divider | 1px `line` rule between facts; suppressed on the last item. |
 *
 * ### When to use
 * Surface 3–6 at-a-glance credibility signals (verification, response time,
 * founding year, profile views, last updated). Keep values short — this is a
 * scan strip, not prose.
 *
 * ### Accessibility & responsiveness
 * Rendered as a labelled `<section>` (`aria-label`). Icons are decorative
 * (`aria-hidden`). On mobile the strip scrolls horizontally with a hidden
 * scrollbar (`hide-scrollbar`) so no fact is clipped.
 */
const meta = {
  title: "Molecules/QuickFactsStrip",
  component: QuickFactsStrip,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Horizontal strip of icon+value+label trust facts with dividers; scrolls horizontally on mobile with a hidden scrollbar."
      }
    }
  },
  argTypes: {
    facts: {
      description: "Ordered list of facts (icon, value, label, tone).",
      control: false,
      table: { type: { summary: "QuickFact[]" } }
    },
    ariaLabel: {
      description: "Accessible label for the strip region.",
      control: "text",
      table: { defaultValue: { summary: '"Quick facts"' } }
    }
  },
  args: {
    ariaLabel: "Trust signals",
    facts: [
      {
        icon: <BadgeCheck />,
        value: "Verified school",
        label: "SuperSchools team visited Feb 2026",
        tone: "success"
      },
      {
        icon: <Users />,
        value: "1,247 enquiries",
        label: "platform-tracked, last 30 days",
        tone: "primary"
      },
      { icon: <Clock />, value: "Responds in 2 hrs", label: "on weekdays", tone: "neutral" },
      { icon: <Building2 />, value: "Founded 2008", label: "18 years in Bengaluru", tone: "neutral" }
    ] satisfies QuickFact[]
  }
} satisfies Meta<typeof QuickFactsStrip>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Verified preschool — the full trust set as it appears on a claimed, verified profile. */
export const VerifiedProfile: Story = {
  args: {
    ariaLabel: "Trust signals",
    facts: [
      { icon: <BadgeCheck />, value: "Verified school", label: "Visited Feb 2026", tone: "success" },
      { icon: <CheckCheck />, value: "42 fields confirmed", label: "by the school", tone: "success" },
      { icon: <Users />, value: "1,247 enquiries", label: "last 30 days", tone: "primary" },
      { icon: <Clock />, value: "Responds in 2 hrs", label: "on weekdays", tone: "neutral" }
    ]
  }
};

/** Unclaimed profile — neutral/informational tones, built from public records. */
export const UnclaimedProfile: Story = {
  args: {
    ariaLabel: "Profile signals",
    facts: [
      { icon: <Info />, value: "Unclaimed profile", label: "Built from public records", tone: "primary" },
      { icon: <Eye />, value: "5,300 profile views", label: "by parents", tone: "neutral" },
      { icon: <RefreshCw />, value: "Updated Jun 2026", label: "from public records", tone: "neutral" },
      { icon: <Building2 />, value: "Founded 2008", label: "18 years in Electronic City", tone: "neutral" }
    ]
  }
};

/** Three-up minimal strip — a compact set for tighter layouts. */
export const ThreeFacts: Story = {
  args: {
    facts: [
      { icon: <BadgeCheck />, value: "Verified", label: "Feb 2026", tone: "success" },
      { icon: <MessageSquare />, value: "Responds fast", label: "under 4 hrs", tone: "primary" },
      { icon: <Eye />, value: "5,300 views", label: "this month", tone: "neutral" }
    ]
  }
};

/** Narrow container — demonstrates the mobile horizontal-scroll (hidden scrollbar) behaviour. */
export const MobileScroll: Story = {
  decorators: [(S) => <div className="max-w-[360px]"><S /></div>]
};

/** Every tone side by side, for reference. */
export const AllTones: Story = {
  parameters: { controls: { disable: true } },
  args: {
    ariaLabel: "Tone reference",
    facts: [
      { icon: <BadgeCheck />, value: "Success tone", label: "verification / positive", tone: "success" },
      { icon: <Info />, value: "Primary tone", label: "informational / brand", tone: "primary" },
      { icon: <Clock />, value: "Warning tone", label: "time-sensitive", tone: "warning" },
      { icon: <Building2 />, value: "Neutral tone", label: "factual / default", tone: "neutral" }
    ]
  }
};
