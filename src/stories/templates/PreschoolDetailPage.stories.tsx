import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { PreschoolDetailPage } from "@/components/templates/PreschoolDetailPage";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/templates/PreschoolDetailPage.tsx";

/**
 * `PreschoolDetailPage` is the full parent-facing detail **template** — the page a
 * parent lands on from search. It composes the design system end-to-end:
 *
 * ### Anatomy
 * `Breadcrumb` → header (`RatingStars` + trust `Badge` + locality) → `HeroGallery`
 * (mosaic + lightbox) → `QuickFactsStrip` → sticky `ScrollSpySubnav` → category
 * `Accordion`s (Overview / Fees / Admissions / Safety) → `RatingSummary` (reviews
 * dialog) → sticky `QuickContactCard` → brand-blue `EmailSignup` band → `Footer`,
 * with a mobile `StickyCtaBar` pinned to the viewport.
 *
 * ### The `profileState` prop
 * | State | Header badge | Enquiry channels | Extra sections |
 * | --- | --- | --- | --- |
 * | `unclaimed` | outline "Unclaimed profile" | disabled (leads with fees) | warning claim banner |
 * | `claimed` | primary "Claimed by school" | live (WhatsApp / Call / Enquire) | — |
 * | `verified` | teal "Verified by SuperSchools" | live | on-site verification band |
 *
 * ### When to use
 * As the route template for `/[city]/[school-slug]`. Feed it real school data via
 * props; the sub-components own their own interactions (gallery lightbox, reviews
 * filtering, save-to-localStorage, scroll-spy).
 *
 * ### Accessibility
 * Landmark regions throughout (`header`, `nav`, `section`, `aside`, `footer`),
 * `aria-current` on the active subnav tab, scroll-margin so headings clear the
 * sticky bar, and icon-only controls carry `aria-label`s.
 */
const meta = {
  title: "Templates/PreschoolDetailPage",
  component: PreschoolDetailPage,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Full parent-facing preschool detail template — composes breadcrumb, hero gallery, quick facts, scroll-spy subnav, category accordions, review summary, sticky contact card, email band and footer, themed by `profileState` (unclaimed / claimed / verified).",
      },
    },
  },
  argTypes: {
    profileState: {
      description: "Trust state — themes the header badge, quick facts, enquiry CTAs and visible trust sections.",
      control: "inline-radio",
      options: ["unclaimed", "claimed", "verified"],
      table: { defaultValue: { summary: "verified" }, type: { summary: "unclaimed | claimed | verified" } },
    },
    schoolName: { description: "School display name (H1).", control: "text", table: { defaultValue: { summary: "Starcare Preschool" } } },
    locality: { description: "Full locality line under the title.", control: "text" },
    tagline: { description: "One-line programme + age-band positioning statement.", control: "text" },
    rating: { description: "Overall parent rating (0–5).", control: { type: "number", min: 0, max: 5, step: 0.1 }, table: { defaultValue: { summary: "4.5" } } },
    reviewCount: { description: "Total number of parent reviews.", control: "number", table: { defaultValue: { summary: "202" } } },
    fee: { description: "Formatted starting fee.", control: "text", table: { defaultValue: { summary: "₹4,50,000" } } },
    feeShort: { description: "Compact fee for the mobile sticky bar.", control: "text", table: { defaultValue: { summary: "₹4.5L" } } },
    academicYear: { description: "Admissions academic-year label.", control: "text", table: { defaultValue: { summary: "2026–27" } } },
    phoneNumber: { description: "tel: number for the Call channel.", control: "text" },
    whatsappHref: { description: "wa.me deep link for WhatsApp.", control: "text" },
    photos: { control: false, table: { type: { summary: "GalleryPhoto[]" } } },
    onEnquire: { action: "enquire", table: { disable: true } },
    onSeeFees: { action: "seeFees", table: { disable: true } },
  },
  args: {
    profileState: "verified",
    schoolName: "Starcare Preschool",
    locality: "Anantnagar, Electronic City Phase II, Bengaluru",
    tagline: "Playgroup–UKG · 1.5–6 yrs · Montessori-inspired · English-medium",
    rating: 4.5,
    reviewCount: 202,
    fee: "₹4,50,000",
    feeShort: "₹4.5L",
    academicYear: "2026–27",
    phoneNumber: "+918041234567",
    whatsappHref: "https://wa.me/918041234567",
    onEnquire: fn(),
    onSeeFees: fn(),
  },
} satisfies Meta<typeof PreschoolDetailPage>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Strongest trust treatment — teal "Verified by SuperSchools" badge, on-site verification band, live enquiry channels. */
export const Verified: Story = { args: { profileState: "verified" } };

/** School owns the profile and answers enquiries — primary "Claimed" badge, WhatsApp / Call / Enquire live. */
export const Claimed: Story = { args: { profileState: "claimed" } };

/** No owner yet — outline badge, warning claim banner, disabled enquiry, page leads with fees. */
export const Unclaimed: Story = { args: { profileState: "unclaimed" } };

/** A different school + city to show the template with alternate content. */
export const AlternateSchool: Story = {
  args: {
    profileState: "claimed",
    schoolName: "Sunshine Montessori",
    locality: "Baner, Pune, Maharashtra",
    tagline: "Playgroup–Sr. KG · 2–6 yrs · Montessori · English-medium",
    rating: 4.7,
    reviewCount: 168,
    fee: "₹3,80,000",
    feeShort: "₹3.8L",
  },
};

/** Mobile viewport — hero carousel, hidden sidebar, and the pinned `StickyCtaBar`. */
export const Mobile: Story = {
  args: { profileState: "verified" },
  parameters: { viewport: { defaultViewport: "mobile1" } },
};

/** All three trust states side by side for a quick visual diff. */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-12">
      {(["unclaimed", "claimed", "verified"] as const).map((state) => (
        <div key={state}>
          <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-10">
            <span className="inline-block rounded-full bg-foreground px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-white">
              profileState = {state}
            </span>
          </div>
          <PreschoolDetailPage profileState={state} onEnquire={fn()} onSeeFees={fn()} />
        </div>
      ))}
    </div>
  ),
};
