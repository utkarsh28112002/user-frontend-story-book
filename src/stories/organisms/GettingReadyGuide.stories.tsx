import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { GettingReadyGuide } from "@/components/organisms/GettingReadyGuide";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/GettingReadyGuide.tsx";

/**
 * `GettingReadyGuide` is an editorial **parent-guide organism** — the "Getting your
 * child ready for preschool" page rebuilt as one composable React section.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Hero | Warm eyebrow pill, headline and lead paragraph. |
 * | Lede `InfoCallout` | The warm "your personalised prep plan" read. |
 * | Numbered step grid | Checkable `Card` of practise steps — ticks drive a progress bar and persist to `localStorage`. |
 * | `InfoCallout` blocks | What's normal (teal) · first morning (amber) · when to check in (red). |
 * | How-this-works strip | A 3-step numbered `Card`. |
 * | Related links | A `Card` of arrow `Link`s to sibling guides. |
 * | CTA | Gradient "book a visit" panel. |
 *
 * ### When to use
 * On parent-guide / editorial pages that pair prose with a light, actionable
 * checklist. The step grid is the interactive core; everything else is prose.
 *
 * ### Accessibility
 * Semantic `article` / `header` / headings; each step is an `aria-pressed` toggle
 * button; the plan exposes a `role="progressbar"` with `aria-valuenow` and a polite
 * live count; callout tones map to `status` / `alert` roles; decorative icons are
 * `aria-hidden`; the CTA has a visible focus ring.
 */
const meta = {
  title: "Organisms/GettingReadyGuide",
  component: GettingReadyGuide,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Editorial preschool prep guide: hero + lede callout, a checkable numbered step grid that persists to localStorage, tinted InfoCallouts, a how-it-works strip, related links and a gradient CTA."
      }
    }
  },
  argTypes: {
    eyebrow: {
      description: "Uppercase eyebrow pill above the headline.",
      control: "text",
      table: { type: { summary: "string" }, defaultValue: { summary: "Prep for day one" } }
    },
    title: {
      description: "Page headline.",
      control: "text",
      table: { type: { summary: "string" } }
    },
    intro: {
      description: "Lead paragraph under the headline.",
      control: "text",
      table: { type: { summary: "string" } }
    },
    lede: {
      description: "Warm 'the read' callout body (rich node).",
      control: false,
      table: { type: { summary: "ReactNode" } }
    },
    practiseTitle: {
      description: "Heading for the numbered step grid.",
      control: "text",
      table: { type: { summary: "string" }, defaultValue: { summary: "What to practise" } }
    },
    steps: {
      description: "Numbered, checkable practise steps.",
      control: false,
      table: { type: { summary: "GuideStep[]" }, defaultValue: { summary: "6 preschool steps" } }
    },
    callouts: {
      description: "Tinted InfoCallout blocks.",
      control: false,
      table: { type: { summary: "GuideCallout[]" }, defaultValue: { summary: "normal / morning / flags" } }
    },
    howItWorks: {
      description: "The 3-step 'how this works' strip.",
      control: false,
      table: { type: { summary: "GuideHowStep[]" } }
    },
    relatedLinks: {
      description: "Related guide links.",
      control: false,
      table: { type: { summary: "GuideLink[]" } }
    },
    cta: {
      description: "Closing gradient CTA (pass null to hide).",
      control: false,
      table: { type: { summary: "GuideCta | null" } }
    },
    storageKey: {
      description: "localStorage key for persisted ticks (null disables persistence).",
      control: "text",
      table: { type: { summary: "string | null" }, defaultValue: { summary: "ss_getready_v1" } }
    },
    onStepToggle: {
      description: "Fires when a step is ticked / un-ticked.",
      table: { disable: true }
    },
    className: { control: false, table: { disable: true } }
  },
  args: {
    onStepToggle: fn()
  }
} satisfies Meta<typeof GettingReadyGuide>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** The full default guide — tick the steps to watch the progress bar fill. */
export const Playground: Story = {};

/** Just the interactive numbered step grid in context — callouts, how-to and links stripped away. */
export const StepGridOnly: Story = {
  args: {
    callouts: [],
    howItWorks: [],
    relatedLinks: [],
    cta: null,
    storageKey: "ss_getready_stepgrid"
  }
};

/**
 * The three tinted `InfoCallout` blocks on their own — teal (what's normal),
 * amber (first morning) and red (when to check in).
 */
export const CalloutsShowcase: Story = {
  args: {
    eyebrow: "",
    title: "Good to know",
    intro: "",
    lede: null,
    steps: [],
    howItWorks: [],
    relatedLinks: [],
    cta: null,
    practiseTitle: ""
  }
};

/**
 * Tailored to a different family — a child who has already started, with a
 * separation-and-friends focus. Shows how all copy is prop-driven.
 */
export const AlreadyStarted: Story = {
  args: {
    eyebrow: "Settling in",
    title: "Helping your child settle into preschool",
    intro:
      "You've already begun — so this is less about prep and more about smoothing the settling-in days at Sunshine Montessori, Koramangala, and keeping things steady and predictable.",
    lede: (
      <>
        Early wobbles after starting are <strong>completely normal</strong> — steady,
        consistent drop-offs are what settle a 3-year-old in.
      </>
    ),
    steps: [
      {
        title: "Keep goodbyes short and warm",
        description:
          "A quick hug, your ritual line — “see you after snack” — then go. A long, hesitant exit makes it harder for everyone.",
        tag: "Every day"
      },
      {
        title: "Arrive a few minutes early",
        description:
          "A calm, unrushed arrival lets your child ease into the room before the busy rush of the morning."
      },
      {
        title: "Ease into playing together",
        description:
          "A couple of weekend playdates with classmates helps friendships form once your child already feels safe at school."
      },
      {
        title: "Talk warmly about school at home",
        description:
          "Name the teacher and a friend or two, and ask about the good bits of the day — it builds a positive picture."
      }
    ],
    storageKey: "ss_getready_started"
  }
};

/** Related-links card in isolation — arrow `Link`s to sibling Super Schools guides. */
export const RelatedLinksOnly: Story = {
  args: {
    eyebrow: "",
    title: "More parent guides",
    intro: "",
    lede: null,
    steps: [],
    callouts: [],
    howItWorks: [],
    practiseTitle: "",
    relatedTitle: "Keep reading",
    relatedLinks: [
      {
        label: "How preschool fees work in Bengaluru",
        href: "#fees",
        description: "Term fees, deposits and what's really included."
      },
      {
        label: "Questions to ask on a school visit",
        href: "#visit",
        description: "A printable checklist for your first walkthrough."
      },
      {
        label: "Montessori vs play-based: which suits your child?",
        href: "#compare",
        description: "A plain-English comparison for ages 2–6."
      },
      {
        label: "Settling-in: the first two weeks",
        href: "#settling",
        description: "A day-by-day guide to those early mornings."
      }
    ],
    cta: null
  }
};
