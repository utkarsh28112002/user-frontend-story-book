import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { CalendarCheck, GraduationCap, School, Sparkles } from "lucide-react";
import { CtaBand } from "@/components/molecules/CtaBand";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/CtaBand.tsx";

/**
 * `CtaBand` is the full-width promotional strip that closes almost every SuperSchools
 * page — the reusable form of the `.cta-strip` / `.cta-card` band. A brand-blue
 * gradient panel carries a white heading, a line of subcopy and one or two pill CTAs
 * ("Found the right preschool yet?", "Own or manage a preschool? → Claim school
 * profile", "Meet the teacher before day one").
 *
 * ### Tones
 * - `brand` — blue gradient, white text. The default promo band.
 * - `warm` — amber-tinted surface for softer, lower-urgency nudges.
 * - `plain` — bordered card for in-page sections near an existing brand band.
 *
 * ### Actions
 * `primaryAction` is required; `secondaryAction` is optional. Each action either
 * fires `onClick` (rendered as a `<button>`) or navigates via `href` (rendered as an
 * anchor) — never both.
 *
 * ### Accessibility
 * Renders a heading + subcopy with real button/anchor CTAs, so it is fully keyboard
 * operable with visible focus rings. The leading icon is decorative (`aria-hidden`).
 */
const meta = {
  title: "Molecules/CtaBand",
  component: CtaBand,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Full-width promo band with brand-gradient / warm / plain tones, an optional eyebrow + icon, and one or two pill CTAs (onClick or href)."
      }
    }
  },
  argTypes: {
    tone: {
      description: "Visual treatment of the band.",
      control: "inline-radio",
      options: ["brand", "warm", "plain"],
      table: { type: { summary: '"brand" | "warm" | "plain"' }, defaultValue: { summary: "brand" } }
    },
    title: { control: "text" },
    description: { control: "text" },
    eyebrow: { control: "text" },
    icon: { control: false },
    primaryAction: { control: false },
    secondaryAction: { control: false },
    className: { control: false }
  },
  args: {
    tone: "brand",
    title: "Found the right preschool yet?",
    description:
      "Compare verified fees, safety, daycare and parent reviews — then book a visit in a couple of taps.",
    primaryAction: { label: "Book a visit", onClick: fn() }
  }
} satisfies Meta<typeof CtaBand>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive — tweak tone, copy and CTAs from the controls panel. */
export const Playground: Story = {};

/** The default brand-blue gradient band that closes the school-detail page. */
export const BrandBand: Story = {
  args: {
    icon: <CalendarCheck className="h-5 w-5" />,
    primaryAction: { label: "Book a visit", onClick: fn() }
  }
};

/** "For schools" claim band with two CTAs — the homepage `Own or manage a preschool?` strip. */
export const ForSchools: Story = {
  args: {
    eyebrow: "For schools",
    icon: <School className="h-5 w-5" />,
    title: "Own or manage a preschool?",
    description:
      "Claim your profile to update fees, photos and admissions, and reply to parent enquiries — free to start.",
    primaryAction: { label: "Claim school profile", href: "/for-schools/claim" },
    secondaryAction: { label: "Learn how", href: "/for-schools" }
  }
};

/** Warm tone — a softer nudge that does not compete with a nearby brand band. */
export const WarmNudge: Story = {
  args: {
    tone: "warm",
    icon: <GraduationCap className="h-5 w-5" />,
    title: "Meet the teacher before day one",
    description:
      "Book a short intro call with the class teacher so your child walks in on the first day already knowing a friendly face.",
    primaryAction: { label: "Request a call", onClick: fn() }
  }
};

/** Plain bordered card — for in-page sections that must stay quiet. */
export const Plain: Story = {
  args: {
    tone: "plain",
    icon: <Sparkles className="h-5 w-5" />,
    title: "Not sure which board suits your child?",
    description: "Take the 2-minute fit quiz and get a shortlist of schools matched to your priorities.",
    primaryAction: { label: "Start the quiz", onClick: fn() },
    secondaryAction: { label: "How it works", onClick: fn() }
  }
};

/** Minimal — a single primary CTA and no icon or eyebrow. */
export const SingleCta: Story = {
  args: {
    icon: undefined,
    title: "Ready to book a visit?",
    description: "See open slots at Starcare Preschool this week.",
    primaryAction: { label: "See available slots", href: "/schools/starcare/visit" }
  }
};

/** All three tones stacked, as they read across the product. */
export const AllTones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <CtaBand
        icon={<CalendarCheck className="h-5 w-5" />}
        title="Found the right preschool yet?"
        description="Compare verified fees, safety and parent reviews — then book a visit in a couple of taps."
        primaryAction={{ label: "Book a visit", onClick: fn() }}
      />
      <CtaBand
        tone="warm"
        icon={<GraduationCap className="h-5 w-5" />}
        title="Meet the teacher before day one"
        description="Book a short intro call with the class teacher before the term begins."
        primaryAction={{ label: "Request a call", onClick: fn() }}
      />
      <CtaBand
        tone="plain"
        eyebrow="For schools"
        icon={<School className="h-5 w-5" />}
        title="Own or manage a preschool?"
        description="Claim your profile to manage fees, photos and admissions."
        primaryAction={{ label: "Claim school profile", href: "/for-schools/claim" }}
        secondaryAction={{ label: "Learn how", href: "/for-schools" }}
      />
    </div>
  )
};
