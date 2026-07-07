import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ShieldCheck, GraduationCap, Users, Sparkles, ClipboardList, MapPin } from "lucide-react";
import { StepCard, Steps } from "@/components/molecules/StepCard";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/StepCard.tsx";

/**
 * `StepCard` renders one numbered / iconed step: an ordinal badge (`01`, `02`…) or
 * a leading icon, a title and a description. It powers the recurring numbered-step
 * pattern across the parent pages:
 *
 * - **How this works** — the `.howto-steps` 3-step `flow` blocks
 * - **What we check** — the homepage methodology `01–04` `card` grid
 * - **Four lenses** — the detail-page `.framework-card` evaluation cards
 *
 * Compose several with the `Steps` grid wrapper. Use `accent` to colour a step to a
 * category and `final` to mark the terminal/success step.
 */
const meta = {
  title: "Molecules/StepCard",
  component: StepCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: "Numbered / iconed step molecule with a category accent, plus the `Steps` grid wrapper for numbered 01–04 layouts."
      }
    }
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["flow", "card"] },
    accent: { control: "inline-radio", options: ["primary", "success", "warning", "danger", "neutral"] },
    step: { control: { type: "number", min: 1, max: 20 } },
    title: { control: "text" },
    description: { control: "text" },
    final: { control: "boolean" },
    icon: { control: false }
  },
  args: {
    layout: "flow",
    accent: "primary",
    step: 1,
    title: "Tell us about your child",
    description: "Three quick taps — when school starts, time spent apart so far, and what's worrying you most.",
    onClick: fn()
  }
} satisfies Meta<typeof StepCard>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** A single `.howto-step` row — number badge, title, supporting copy. */
export const FlowStep: Story = {
  args: { layout: "flow", step: 2, title: "Get your plan & tick it off", description: "A personalised list of things to practise. Tick each one as you go and watch your progress fill up." }
};

/** Bordered `.framework-card` surface used in the methodology / lenses grids. */
export const CardStep: Story = {
  args: {
    layout: "card",
    accent: "success",
    step: 1,
    title: "Safety & wellbeing",
    description: "Staff ratios, safeguarding checks, hygiene and how the setting handles a child who's upset."
  }
};

/** A leading icon replaces the ordinal when a category glyph reads better. */
export const WithIcon: Story = {
  args: {
    layout: "card",
    accent: "warning",
    icon: <ShieldCheck />,
    title: "Verified on the ground",
    description: "Every claim is cross-checked against our on-site visit before it appears on a profile."
  }
};

/** The terminal step fills solid and swaps the number for a check. */
export const FinalStep: Story = {
  args: { layout: "flow", accent: "success", step: 3, final: true, title: "Keep it close", description: "Download or print the plan for the fridge, so the whole family is ready for the big morning." }
};

/** "How this works" — the 3-step `.howto-steps` flow block. */
export const HowItWorks: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Steps columns={3}>
      <StepCard step={1} title="Tell us about your child" description="Three quick taps — when school starts, time spent apart so far, and what's worrying you most." />
      <StepCard step={2} title="Get your plan & tick it off" description="A personalised list of things to practise. Tick each one as you go and watch your progress fill up." />
      <StepCard step={3} accent="success" final title="Keep it close" description="Download or print the plan for the fridge, so the whole family is ready for the big morning." />
    </Steps>
  )
};

/** "What we check" — the homepage methodology `01–04` numbered card grid. */
export const MethodologyGrid: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Steps columns={4}>
      <StepCard layout="card" accent="primary" step={1} icon={<ClipboardList />} title="Curriculum & outcomes" description="Boards, learning approach and how children actually progress year on year." />
      <StepCard layout="card" accent="success" step={2} icon={<ShieldCheck />} title="Safety & wellbeing" description="Ratios, safeguarding, hygiene and the emotional care children receive daily." />
      <StepCard layout="card" accent="warning" step={3} icon={<Users />} title="Faculty & culture" description="Teacher qualifications, retention and the everyday tone of the classroom." />
      <StepCard layout="card" accent="danger" step={4} icon={<MapPin />} title="Access & value" description="Fees, location, transport and what families genuinely get for the cost." />
    </Steps>
  )
};

/** "Four lenses" — the detail-page `.framework-card` evaluation grid. */
export const FourLenses: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Steps columns={2}>
      <StepCard layout="card" accent="primary" step={1} icon={<GraduationCap />} title="Academic rigour" description="How stretching the programme is, and whether children are supported to meet it." />
      <StepCard layout="card" accent="success" step={2} icon={<Sparkles />} title="Whole-child growth" description="Arts, sport, character and the space to develop beyond the report card." />
      <StepCard layout="card" accent="warning" step={3} icon={<Users />} title="Community & belonging" description="How included every family feels and how the school handles difference." />
      <StepCard layout="card" accent="danger" step={4} icon={<ShieldCheck />} title="Trust & transparency" description="Clear fees, honest communication and verifiable claims on the profile." />
    </Steps>
  )
};
