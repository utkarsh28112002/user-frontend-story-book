import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ArrowLeftRight } from "lucide-react";
import { StickyCtaBar } from "@/components/organisms/StickyCtaBar";
import { Button } from "@/components/atoms/Button";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/StickyCtaBar.tsx";

/**
 * `StickyCtaBar` is the mobile/tablet conversion bar pinned to the bottom of the
 * preschool detail page (≤1023px). It keeps the headline fee and the three ways
 * to act — **WhatsApp**, **Call**, **Enquire** — one tap away as the parent scrolls.
 *
 * ### Anatomy
 * | Slot | Contents |
 * | --- | --- |
 * | Fee | `From` caption + tabular amount + `/yr` period. |
 * | Channels | Call (brand-outlined) and WhatsApp (`Button` **whatsapp** variant). |
 * | Primary | The `Enquire` CTA — elevated glow, disabled for unclaimed schools. |
 *
 * ### When to use
 * Detail / listing pages on narrow viewports where the persistent enquiry sidebar
 * is hidden. Reserve bottom page padding (~88px) so content is not occluded.
 *
 * ### Accessibility
 * Wrapped in a labelled `role="region"`. Icon-only Call has an `aria-label`; the
 * disabled CTA announces why via `aria-label`. All controls keep a visible focus ring.
 *
 * > Stories preview the bar with `position="absolute"` inside a bounded relative
 * > phone frame; production uses the default `position="fixed"`.
 */
const meta = {
  title: "Organisms/StickyCtaBar",
  component: StickyCtaBar,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Bottom-pinned mobile CTA bar: headline fee + WhatsApp + Call + Enquire, with iOS safe-area inset."
      }
    }
  },
  argTypes: {
    feeLabel: { description: "Uppercase caption above the amount.", control: "text", table: { defaultValue: { summary: "From" } } },
    feeAmount: { description: "Headline fee (tabular figures).", control: "text" },
    feePeriod: { description: "Trailing period suffix.", control: "text", table: { defaultValue: { summary: "/yr" } } },
    enquireLabel: { description: "Primary CTA label.", control: "text", table: { defaultValue: { summary: "Enquire" } } },
    enquireDisabled: { description: "Grey out the CTA (unclaimed schools).", control: "boolean", table: { defaultValue: { summary: "false" } } },
    position: { description: "`fixed` (production) or `absolute` (bounded preview).", control: "inline-radio", options: ["fixed", "absolute"], table: { defaultValue: { summary: "fixed" } } },
    callHref: { control: "text" },
    whatsappHref: { control: "text" },
    extraAction: { control: false },
    onEnquire: { action: "enquire", table: { disable: true } }
  },
  args: {
    feeLabel: "From",
    feeAmount: "₹4.5L",
    feePeriod: "/yr",
    enquireLabel: "Enquire",
    enquireDisabled: false,
    position: "absolute",
    callHref: "tel:+918045678901",
    whatsappHref: "https://wa.me/919980833777",
    onEnquire: fn()
  },
  decorators: [
    (Story) => (
      <div className="relative mx-auto h-[520px] w-full max-w-[420px] overflow-hidden rounded-xl border border-line bg-surface-2">
        <div className="p-4">
          <div className="mb-1 text-lg font-bold tracking-[-0.02em] text-foreground">
            Sunshine Montessori
          </div>
          <div className="text-sm text-ink-3">Electronic City, Bengaluru · Ages 2–6 · Verified</div>
          <div className="mt-4 space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-14 rounded-lg border border-line bg-card" />
            ))}
          </div>
        </div>
        <Story />
      </div>
    )
  ]
} satisfies Meta<typeof StickyCtaBar>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Verified school — full enquiry path enabled. */
export const Verified: Story = {
  args: { feeAmount: "₹4.5L", enquireLabel: "Enquire", enquireDisabled: false }
};

/** Claimed school with a different fee band. */
export const Claimed: Story = {
  args: { feeAmount: "₹1.8L", feePeriod: "/yr", enquireLabel: "Enquire" }
};

/** Unclaimed school — no enquiry backend yet, so the CTA nudges to fees instead. */
export const Unclaimed: Story = {
  args: { feeAmount: "₹96K", enquireLabel: "See fees", enquireDisabled: false }
};

/** Enquiries temporarily unavailable — CTA disabled with an explanatory label. */
export const EnquiryDisabled: Story = {
  args: { enquireDisabled: true }
};

/** With an extra utility control (Compare) between the channels and the CTA. */
export const WithCompare: Story = {
  args: {
    extraAction: (
      <Button variant="outline" size="sm" aria-label="Compare schools" className="h-11 w-11 px-0">
        <ArrowLeftRight className="h-[18px] w-[18px]" aria-hidden />
      </Button>
    )
  }
};

/** All states stacked in separate phone frames. */
export const Showcase: Story = {
  parameters: { controls: { disable: true } },
  decorators: [],
  render: () => {
    const frames = [
      { title: "Verified", props: { feeAmount: "₹4.5L", enquireLabel: "Enquire" } },
      { title: "Claimed", props: { feeAmount: "₹1.8L", enquireLabel: "Enquire" } },
      { title: "Unclaimed", props: { feeAmount: "₹96K", enquireLabel: "See fees" } },
      { title: "Disabled", props: { feeAmount: "₹4.5L", enquireDisabled: true } }
    ] as const;
    return (
      <div className="flex flex-wrap gap-6 p-6">
        {frames.map((f) => (
          <div key={f.title} className="flex flex-col gap-2">
            <span className="font-mono text-[11px] text-muted-foreground">{f.title}</span>
            <div className="relative h-[180px] w-[360px] overflow-hidden rounded-xl border border-line bg-surface-2">
              <StickyCtaBar
                position="absolute"
                feeLabel="From"
                feePeriod="/yr"
                callHref="tel:+918045678901"
                whatsappHref="https://wa.me/919980833777"
                onEnquire={fn()}
                {...f.props}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }
};
