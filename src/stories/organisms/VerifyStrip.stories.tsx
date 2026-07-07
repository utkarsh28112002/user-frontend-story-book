import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ShieldCheck, Sparkles, Star } from "lucide-react";
import { VerifyStrip } from "@/components/organisms/VerifyStrip";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/VerifyStrip.tsx";

/**
 * `VerifyStrip` is the editorial trust band from the Super Schools preschool
 * detail page (`.verify-strip`). It states, in plain English, how a profile was
 * checked — a verified badge + heading, a row of methodology `StatTile`s, and
 * trust links (report an issue / how we verify).
 *
 * ### Two forms
 * - **`editorial`** — the detail-page band: "Editorially verified profile", a
 *   zero-paid-placements promise and four methodology tiles (last verified,
 *   fields confirmed, paid placements, source signals).
 * - **`tiers`** — the listing "How we verify" four-tier model: Verified, Photos
 *   confirmed, Fees confirmed, Replies fast. No star ratings, no paid badges.
 *
 * ### Accessibility
 * Renders a labelled `<section>`; the badge/heading names the surface. Colour is
 * never the only signal — every tier and stat keeps a text label. Links carry a
 * visible focus ring from the `Link` atom.
 */
const meta = {
  title: "Organisms/VerifyStrip",
  component: VerifyStrip,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Editorial verification trust band — verified badge, methodology stat tiles and report / how-we-verify links, plus a four-tier 'How we verify' listing variant."
      }
    }
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["editorial", "tiers"],
      table: { defaultValue: { summary: "editorial" } }
    },
    density: {
      control: "inline-radio",
      options: ["comfortable", "compact"],
      table: { defaultValue: { summary: "comfortable" } }
    },
    heading: { control: "text" },
    description: { control: "text" },
    reportLabel: { control: "text" },
    verifyLabel: { control: "text" },
    stats: { control: false },
    tiers: { control: false },
    onReport: { action: "report" },
    onVerify: { action: "how-we-verify" }
  },
  args: {
    variant: "editorial",
    density: "comfortable",
    heading: "Editorially verified profile",
    description:
      "Fees, ratios, admissions and facilities on this page were checked by SuperSchools editors. We accept zero paid rank placements — what you see is what we observed and what the school confirmed.",
    stats: [
      { value: "Mar 2026", label: "Last verified" },
      { value: "42", label: "Fields school-confirmed" },
      { value: "0", label: "Paid rank placements", tone: "success" },
      { value: "7", label: "Source signals checked" }
    ],
    reportLabel: "Report an issue",
    reportHref: "/report-profile-issue?school=starcare-preschool-electronic-city",
    verifyLabel: "How we verify",
    verifyHref: "/how-we-verify-school-profiles",
    onReport: fn(),
    onVerify: fn()
  }
} satisfies Meta<typeof VerifyStrip>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive knobs — the detail-page editorial band. */
export const Playground: Story = {};

/** The `.verify-strip` band exactly as it ships on a verified detail page. */
export const EditorialBand: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div className="mx-auto max-w-4xl p-6">
      <VerifyStrip {...args} />
    </div>
  )
};

/** The listing "How we verify" four-tier trust model — no star ratings, no paid badges. */
export const FourTierTrust: Story = {
  args: {
    variant: "tiers",
    heading: "How we verify",
    description:
      "Four tiers, plainly earned. No star ratings. No paid badges — a school cannot buy any tier.",
    verifyLabel: "Read our verification policy",
    verifyHref: "/how-we-verify",
    reportHref: undefined,
    onReport: undefined
  }
};

/** Four-tier model with bespoke proof copy for a specific listing card. */
export const FourTierCustom: Story = {
  args: {
    variant: "tiers",
    heading: "How we verify this school",
    description: "Every tier below was earned against evidence we can show you on request.",
    tiers: [
      { label: "Verified", description: "Owner confirmed 42 core fields", icon: <ShieldCheck /> },
      { label: "Photos confirmed", description: "18 campus photos reviewed", icon: <Sparkles /> },
      { label: "Fees confirmed", description: "Fee sheet updated 6 days ago" },
      { label: "Replies fast", description: "Median reply time 3 hrs", icon: <Star /> }
    ],
    verifyLabel: "How we verify",
    verifyHref: "/how-we-verify"
  }
};

/** Compact density for tighter right-rail or in-card placements. */
export const Compact: Story = {
  args: {
    density: "compact",
    stats: [
      { value: "Mar 2026", label: "Last verified" },
      { value: "42", label: "Fields confirmed" },
      { value: "0", label: "Paid placements", tone: "success" },
      { value: "7", label: "Signals checked" }
    ]
  }
};

/** Both surfaces stacked — how the editorial band and listing note read together. */
export const BothVariants: Story = {
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 p-6">
      <VerifyStrip
        variant="editorial"
        description="Checked by SuperSchools editors — zero paid rank placements. What you see is what we observed and what the school confirmed."
        stats={[
          { value: "Mar 2026", label: "Last verified" },
          { value: "42", label: "Fields school-confirmed" },
          { value: "0", label: "Paid rank placements", tone: "success" },
          { value: "7", label: "Source signals checked" }
        ]}
        reportHref="/report-profile-issue"
        verifyHref="/how-we-verify-school-profiles"
        onReport={fn()}
        onVerify={fn()}
      />
      <VerifyStrip
        variant="tiers"
        description="Four tiers, plainly earned. No star ratings. No paid badges."
        verifyLabel="Read our verification policy"
        verifyHref="/how-we-verify"
        onVerify={fn()}
      />
    </div>
  )
};
