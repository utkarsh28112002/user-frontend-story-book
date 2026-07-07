import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { QuickContactCard } from "@/components/organisms/QuickContactCard";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/QuickContactCard.tsx";

/**
 * `QuickContactCard` is the sticky sidebar enquiry card on a preschool detail page.
 * It bundles the starting fee, an admission-status `Badge`, at-a-glance rows and a
 * full ladder of contact actions built from the atom `Button`.
 *
 * ### Anatomy
 * | Region | Contents |
 * | --- | --- |
 * | Header | Starting fee + period, area-average comparison, admission-status badge (pulsing when open). |
 * | Rows | Rating · reviews, distance · directions, school hours — each with an icon tile. |
 * | Actions | Primary Enquire / See-fees CTA → WhatsApp + Call row → Book-a-visit → Compare + Save. |
 * | Footer | Platform-tracked enquiry count / response time, and source-freshness meta. |
 *
 * ### When to use
 * - As the desktop right-rail on a school detail page (sticks below the subnav at `top-20`).
 * - Adapts to the profile's claim state: **unclaimed** leads with *See fees* (no live enquiry
 *   channel), **claimed / verified** lead with *Enquire Now* and show the trust footer.
 *
 * ### Accessibility
 * Rendered as a labelled `<aside role="region">`. Icon-only intent is carried in text; every
 * channel button has an `aria-label` naming the school. Save is a real toggle (`aria-pressed`)
 * that persists to `localStorage` when a `schoolId` is supplied. Focus rings are visible on all
 * controls.
 */
const meta = {
  title: "Organisms/QuickContactCard",
  component: QuickContactCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Sticky sidebar enquiry card — fee summary, admission-status badge and a WhatsApp / Call / Enquire action ladder, adapting to the profile's claim state.",
      },
    },
  },
  argTypes: {
    schoolName: { description: "School name — used in action aria-labels.", control: "text" },
    schoolId: { description: "Stable id; enables localStorage persistence of the Save toggle.", control: "text" },
    fee: { description: "Formatted starting fee, e.g. \"₹4,50,000\".", control: "text" },
    feePeriod: { description: "Period suffix.", control: "text", table: { defaultValue: { summary: "/year" } } },
    feeCaption: { description: "Context line under the price.", control: "text", table: { defaultValue: { summary: "Starting fee" } } },
    feeComparison: { description: "Area-average note, highlighted in amber.", control: "text" },
    admissionStatus: {
      description: "Admission cycle state → header badge.",
      control: "inline-radio",
      options: ["open", "closed", "neutral"],
      table: { defaultValue: { summary: "open" } },
    },
    academicYear: { description: "Academic year label.", control: "text" },
    claimStatus: {
      description: "Profile claim state — drives primary CTA + footer.",
      control: "inline-radio",
      options: ["unclaimed", "claimed", "verified"],
      table: { defaultValue: { summary: "verified" } },
    },
    enquiryEnabled: { description: "Whether the Enquire CTA is live.", control: "boolean", table: { defaultValue: { summary: "true" } } },
    rating: { description: "Parent rating out of 5.", control: { type: "number", min: 0, max: 5, step: 0.1 } },
    reviewCount: { description: "Number of reviews.", control: "number" },
    distance: { description: "Distance from the parent, e.g. \"3.2 km\".", control: "text" },
    hours: { description: "School hours line.", control: "text" },
    whatsappHref: { description: "wa.me deep link for the WhatsApp CTA.", control: "text" },
    phoneNumber: { description: "Phone number for the tel: link.", control: "text" },
    enquiryCount: { description: "Platform-tracked enquiries (trust footer).", control: "number" },
    responseTime: { description: "Typical response time, e.g. \"2 hrs\".", control: "text" },
    sourceNote: { description: "Source / provenance note.", control: "text" },
    updatedLabel: { description: "Freshness label, e.g. \"Updated Mar 2026\".", control: "text" },
    reportHref: { description: "Link to report a profile issue.", control: "text" },
    saved: { description: "Controlled saved state (omit for internal state).", control: false },
    rows: { control: false },
    onSavedChange: { table: { disable: true } },
    onEnquire: { table: { disable: true } },
    onSeeFees: { table: { disable: true } },
    onBookVisit: { table: { disable: true } },
    onCompare: { table: { disable: true } },
  },
  args: {
    schoolName: "Sunshine Montessori",
    schoolId: "sunshine-montessori-koramangala",
    fee: "₹4,50,000",
    feePeriod: "/year",
    feeCaption: "Starting fee",
    feeComparison: "~ 18% above area average",
    admissionStatus: "open",
    academicYear: "2026–27",
    claimStatus: "verified",
    enquiryEnabled: true,
    rating: 4.5,
    reviewCount: 202,
    distance: "3.2 km",
    hours: "Mon–Fri · 8:30 AM – 3:00 PM",
    whatsappHref: "https://wa.me/919980833777",
    phoneNumber: "+918045678901",
    enquiryCount: 1247,
    responseTime: "2 hrs",
    sourceNote: "Mixed sources: school-confirmed + editor-checked",
    updatedLabel: "Updated Mar 2026",
    reportHref: "#report",
    onEnquire: fn(),
    onSeeFees: fn(),
    onBookVisit: fn(),
    onCompare: fn(),
    onSavedChange: fn(),
  },
} satisfies Meta<typeof QuickContactCard>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Verified profile — admissions open, live Enquire CTA and the platform-tracked trust footer. */
export const Verified: Story = {
  args: { claimStatus: "verified", admissionStatus: "open" },
};

/** Claimed by the school — same live actions, but source is school-provided (not editor-checked). */
export const Claimed: Story = {
  args: {
    claimStatus: "claimed",
    responseTime: "4 hrs",
    enquiryCount: 613,
    sourceNote: "School-provided info · not editor-checked",
  },
};

/**
 * Unclaimed profile — no live enquiry channel, so the primary CTA leads with *See fees*
 * and the trust footer is hidden. WhatsApp / Call still route to public numbers.
 */
export const Unclaimed: Story = {
  args: {
    claimStatus: "unclaimed",
    admissionStatus: "neutral",
    academicYear: "Playgroup to UKG",
    feeComparison: undefined,
    enquiryCount: undefined,
    responseTime: undefined,
    sourceNote: "Built from public records",
  },
};

/** Enquiries not open yet — the Enquire CTA renders disabled while the rest stays actionable. */
export const EnquiryDisabled: Story = {
  args: { claimStatus: "verified", enquiryEnabled: false },
};

/** Admissions closed for the cycle — the header badge switches to the destructive state. */
export const AdmissionsClosed: Story = {
  args: { admissionStatus: "closed", academicYear: undefined, enquiryEnabled: false },
};

/** All three claim states side by side. */
export const Showcase: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">verified</span>
        <QuickContactCard
          schoolName="Sunshine Montessori"
          schoolId="sunshine-verified"
          fee="₹4,50,000"
          feeComparison="~ 18% above area average"
          academicYear="2026–27"
          claimStatus="verified"
          rating={4.5}
          reviewCount={202}
          distance="3.2 km"
          hours="Mon–Fri · 8:30 AM – 3:00 PM"
          whatsappHref="https://wa.me/919980833777"
          phoneNumber="+918045678901"
          enquiryCount={1247}
          responseTime="2 hrs"
          sourceNote="Mixed sources"
          updatedLabel="Updated Mar 2026"
          reportHref="#report"
          onEnquire={fn()}
          onBookVisit={fn()}
          onCompare={fn()}
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">claimed</span>
        <QuickContactCard
          schoolName="Little Roots Preschool"
          schoolId="little-roots-claimed"
          fee="₹3,20,000"
          feeCaption="Starting fee"
          academicYear="2026–27"
          claimStatus="claimed"
          rating={4.2}
          reviewCount={88}
          distance="1.4 km"
          hours="Mon–Sat · 9:00 AM – 12:30 PM"
          whatsappHref="https://wa.me/919980833778"
          phoneNumber="+912041234567"
          enquiryCount={613}
          responseTime="4 hrs"
          sourceNote="School-provided info"
          updatedLabel="Updated Feb 2026"
          reportHref="#report"
          onEnquire={fn()}
          onBookVisit={fn()}
          onCompare={fn()}
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">unclaimed</span>
        <QuickContactCard
          schoolName="Green Meadows Kindergarten"
          schoolId="green-meadows-unclaimed"
          fee="₹2,10,000"
          feeCaption="Estimated fee"
          admissionStatus="neutral"
          academicYear="Playgroup to UKG"
          claimStatus="unclaimed"
          rating={4.0}
          reviewCount={41}
          distance="5.8 km"
          hours="Mon–Fri · 9:00 AM – 1:00 PM"
          whatsappHref="https://wa.me/919980833779"
          phoneNumber="+912047654321"
          sourceNote="Built from public records"
          updatedLabel="Updated Jun 2026"
          reportHref="#report"
          onSeeFees={fn()}
          onBookVisit={fn()}
          onCompare={fn()}
        />
      </div>
    </div>
  ),
};
