import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ScrollSpySubnav, type ScrollSpyItem } from "@/components/organisms/ScrollSpySubnav";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/ScrollSpySubnav.tsx";

/**
 * `ScrollSpySubnav` is the sticky section navigator used on long detail pages such
 * as the **preschool detail page**. As the reader scrolls, an `IntersectionObserver`
 * highlights the section currently in view; clicking a tab smooth-scrolls to that
 * section, offset by the sticky-header height so headings never tuck under the bar.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `nav` (sticky) | Pins to the top of the scroll container, blurred card surface. |
 * | Tab (`a`) | One per page section; active tab gets a brand underline + `aria-current`. |
 * | Section (`id`) | Plain page element observed by the spy; give it `scroll-margin-top`. |
 *
 * ### When to use
 * On any page long enough to need in-page wayfinding (detail, pricing, policy pages).
 * Desktop-first — on mobile the pattern is usually replaced by a sticky bottom CTA bar.
 *
 * ### Accessibility
 * Semantic `<nav aria-label>` with real anchors (keyboard + Enter native), a visible
 * `focus-visible` ring, and `aria-current="location"` on the active section.
 */
const SECTIONS: (ScrollSpyItem & { body: string })[] = [
  {
    id: "overview",
    label: "Overview",
    body: "Sunshine Montessori is a Verified preschool in Indiranagar, Bengaluru, welcoming children aged 2–6 across Playgroup, Nursery and Kindergarten."
  },
  {
    id: "fees",
    label: "Fees",
    body: "Annual fees range from ₹85,000 (Playgroup) to ₹1,45,000 (Kindergarten), payable termly. A one-time admission fee of ₹15,000 applies."
  },
  {
    id: "admissions",
    label: "Admissions",
    body: "Admissions for the 2026–27 session open in December. The process is a school tour, a parent interaction, and a child readiness observation."
  },
  {
    id: "academics",
    label: "Academics",
    body: "An authentic Montessori curriculum with mixed-age classrooms, trained AMI guides, and a 1:8 adult-to-child ratio across all levels."
  },
  {
    id: "safety",
    label: "Safety",
    body: "CCTV across all classrooms and play areas, biometric parent pickup, on-site nurse, and fire-safety certified premises."
  },
  {
    id: "facilities",
    label: "Facilities",
    body: "Purpose-built classrooms, an organic play garden, indoor gym, art studio, and a nutrition-planned in-house kitchen."
  },
  {
    id: "reviews",
    label: "Reviews",
    body: "Rated 4.7 from 128 verified parent reviews — praised for warm educators, communication, and a genuinely child-led environment."
  },
  {
    id: "location",
    label: "Location",
    body: "100-ft Road, Indiranagar, Bengaluru 560038 — 5 minutes from Indiranagar Metro, with drop-off parking on-site."
  },
  {
    id: "faq",
    label: "FAQ",
    body: "Common questions on timings, sibling policy, transport, and the daily schedule are answered here for prospective parents."
  }
];

const ITEMS: ScrollSpyItem[] = SECTIONS.map(({ id, label }) => ({ id, label }));

/** Renders the sticky subnav above a real, scrollable page so the spy actually works. */
function PreschoolDetailDemo(args: React.ComponentProps<typeof ScrollSpySubnav>) {
  return (
    <div>
      <ScrollSpySubnav {...args} />
      <main className="mx-auto max-w-6xl px-4 pb-40 sm:px-6 lg:px-10">
        {SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            style={{ scrollMarginTop: (args.scrollOffset ?? 80) + 16 }}
            className="min-h-[520px] border-b border-line py-10"
          >
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground">{section.label}</h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-2">{section.body}</p>
          </section>
        ))}
      </main>
    </div>
  );
}

const meta = {
  title: "Organisms/ScrollSpySubnav",
  component: ScrollSpySubnav,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Sticky section subnav with `IntersectionObserver` scroll-spy and offset smooth-scroll — the in-page wayfinding bar for the preschool detail page."
      }
    }
  },
  argTypes: {
    items: {
      description: "Ordered sections (must match top-to-bottom page order).",
      control: false,
      table: { type: { summary: "ScrollSpyItem[]" } }
    },
    scrollOffset: {
      description: "Sticky-header height (px) used as the active-line + scroll offset.",
      control: { type: "number" },
      table: { type: { summary: "number" }, defaultValue: { summary: "80" } }
    },
    sticky: {
      description: "Pin the bar to the top of the scroll container.",
      control: "boolean",
      table: { type: { summary: "boolean" }, defaultValue: { summary: "true" } }
    },
    defaultActiveId: {
      description: "Section highlighted before the first scroll (defaults to first item).",
      control: "text",
      table: { type: { summary: "string" } }
    },
    onActiveChange: { action: "activeChange", table: { disable: true } }
  },
  args: {
    items: ITEMS,
    scrollOffset: 80,
    sticky: true,
    onActiveChange: fn()
  },
  render: (args) => <PreschoolDetailDemo {...args} />
} satisfies Meta<typeof ScrollSpySubnav>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Scroll the canvas — the active tab tracks the section under the sticky bar. */
export const Playground: Story = {};

/** The default detail-page bar: scroll to watch the underline follow you. */
export const PreschoolDetail: Story = {};

/** Deep-linked entry — starts with the Fees section highlighted. */
export const StartAtFees: Story = { args: { defaultActiveId: "fees" } };

/** Non-sticky variant — the bar scrolls away with the page. */
export const NonSticky: Story = { args: { sticky: false } };

/** A shorter subnav for a lighter page with fewer sections. */
export const CompactSet: Story = {
  args: { items: ITEMS.filter((i) => ["overview", "fees", "admissions", "reviews"].includes(i.id)) }
};

/**
 * Static showcase of the three tab states — resting, hover-target, and the active
 * (brand-underlined) tab — rendered as standalone bars without a scroll context.
 */
export const AllStates: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-8">
      {(["overview", "academics", "reviews"] as const).map((id) => (
        <div key={id}>
          <p className="mb-2 font-mono text-[11px] text-ink-3">active: {id}</p>
          <ScrollSpySubnav items={ITEMS} sticky={false} defaultActiveId={id} onActiveChange={fn()} />
        </div>
      ))}
    </div>
  )
};
