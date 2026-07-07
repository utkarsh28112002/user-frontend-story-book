import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { DecisionSummaryBox } from "@/components/molecules/DecisionSummaryBox";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/DecisionSummaryBox.tsx";

/**
 * `DecisionSummaryBox` is the **Parent decision summary** card from the preschool
 * detail page. It compresses a shortlisting decision into three colour-coded,
 * labelled lists — **Best fit** (positive/teal), **Watch out** (caution/amber) and
 * **Ask on visit** (neutral/blue) — each led by a tinted icon and coloured heading.
 *
 * ### Product usage
 * Sits near the top of a claimed/verified detail page so a parent can weigh the
 * trade-offs before reading the full profile. Keep each bullet to one scannable line.
 *
 * ### Accessibility
 * Renders a labelled `region`. Colour is never the only signal — every section keeps
 * a text heading, so meaning survives for colour-blind and screen-reader users.
 */
const meta = {
  title: "Molecules/DecisionSummaryBox",
  component: DecisionSummaryBox,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Three-section decision card: Best fit / Watch out / Ask on visit, each a colour-coded labelled list."
      }
    }
  },
  argTypes: {
    title: { control: "text" },
    bestFit: { control: "object" },
    watchOut: { control: "object" },
    askOnVisit: { control: "object" }
  },
  args: {
    title: "Parent decision summary",
    onClick: fn(),
    bestFit: [
      "Parents wanting Montessori-style early years with a daycare extension",
      "Families who value a low teacher-child ratio and strong safety disclosures"
    ],
    watchOut: [
      "Fees are above the local average for this area",
      "Transport, daycare and annual activity costs are billed separately"
    ],
    askOnVisit: [
      "Latest seat count and refund terms in writing",
      "CCTV access rules, teacher assignment and the food/allergy process"
    ]
  }
} satisfies Meta<typeof DecisionSummaryBox>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** The card exactly as it appears on the verified preschool detail page. */
export const VerifiedDetailPage: Story = {};

/** A custom heading — e.g. when embedded inside a longer comparison flow. */
export const CustomTitle: Story = {
  args: { title: "Should you shortlist this preschool?" }
};

/** A budget-conscious daycare where the caveats list runs longer than the rest. */
export const BudgetDaycare: Story = {
  args: {
    title: "Parent decision summary",
    bestFit: [
      "Working parents needing full-day care from 8am to 6:30pm",
      "Families on a tight budget — fees are below the neighbourhood average"
    ],
    watchOut: [
      "Class sizes reach 25 children per two staff at peak hours",
      "No dedicated outdoor play area; nearby park is used instead",
      "Annual re-registration fee is non-refundable"
    ],
    askOnVisit: [
      "Staff turnover over the last year",
      "Nap and meal routines for the youngest age group",
      "Emergency and sick-child pickup policy"
    ]
  }
};

/** A premium Montessori school where "Best fit" carries the most weight. */
export const PremiumMontessori: Story = {
  args: {
    title: "Parent decision summary",
    bestFit: [
      "Parents seeking an authentic AMI-aligned Montessori environment",
      "Children who thrive with mixed-age classrooms and self-directed work",
      "Families wanting phonics, French and structured music from age three"
    ],
    watchOut: [
      "Waitlist is 8–12 months for the toddler programme",
      "Fees are among the highest in the city and paid termly in advance"
    ],
    askOnVisit: [
      "Guide-to-child ratio and lead guide's Montessori certification",
      "Transition support when a child moves up an age band"
    ]
  }
};

/** Only two sections have content — an empty list is dropped entirely. */
export const PartialSummary: Story = {
  args: {
    title: "Early read on this playgroup",
    bestFit: [
      "Parents wanting a gentle first-school experience for under-threes",
      "Families near the campus wanting short 3-hour morning sessions"
    ],
    watchOut: [
      "Playgroup does not extend into full daycare hours"
    ],
    askOnVisit: []
  }
};
