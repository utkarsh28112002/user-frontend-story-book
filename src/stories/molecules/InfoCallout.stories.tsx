import type { Meta, StoryObj } from "@storybook/react";
import { Sun } from "lucide-react";
import { InfoCallout } from "@/components/molecules/InfoCallout";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/InfoCallout.tsx";

/**
 * `InfoCallout` is a tinted, icon-led guidance molecule used across the Super
 * Schools user-side — getting-ready guides, admission notes and detail pages —
 * to surface a short, semantically-coloured message.
 *
 * ### Anatomy
 * Tinted surface + border · tone-coloured icon badge (36px) · bold title · body copy.
 *
 * ### Tones
 * | Tone | Palette | Use for |
 * | --- | --- | --- |
 * | `ok` | success / teal | Reassurance, what's normal, positive confirmation. |
 * | `warm` | warning / amber | Gentle heads-up, things to prepare for. |
 * | `alert` | danger / red | When to seek help, deadlines, blockers. |
 * | `info` | brand blue | Neutral context / tips. |
 *
 * ### Accessibility
 * `alert` tone renders `role="alert"` (assertive); other tones use `role="status"`
 * (polite). The icon badge is `aria-hidden` — meaning lives in the title/body text.
 */
const meta = {
  title: "Molecules/InfoCallout",
  component: InfoCallout,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Tinted callout with a tone-coloured icon badge, bold title and body — three semantic tones (ok/warm/alert) plus neutral info."
      }
    }
  },
  argTypes: {
    tone: {
      description: "Semantic tint applied to surface, border and icon badge.",
      control: "inline-radio",
      options: ["ok", "warm", "alert", "info"],
      table: { defaultValue: { summary: "ok" } }
    },
    title: { control: "text", description: "Bold lead line." },
    children: { control: "text", description: "Supporting body copy." },
    hideIcon: {
      control: "boolean",
      description: "Hide the leading icon badge.",
      table: { defaultValue: { summary: "false" } }
    },
    icon: { control: false, description: "Override the default tone icon (lucide component)." }
  },
  args: {
    tone: "ok",
    title: "What's normal in the first days",
    children:
      "Crying, clinginess and a short settling-in period are all expected. Most children settle within two to three weeks."
  }
} satisfies Meta<typeof InfoCallout>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Ok: Story = {
  args: {
    tone: "ok",
    title: "What's normal in the first days",
    children:
      "Crying, clinginess and a short settling-in period are all expected at Sunshine Montessori. Good preschools treat wobbles calmly and kindly."
  }
};

export const Warm: Story = {
  args: {
    tone: "warm",
    icon: Sun,
    title: "On the first morning",
    children:
      "Keep goodbyes short and cheerful, pack two or three changes of clothes, and label everything with your child's name."
  }
};

export const Alert: Story = {
  args: {
    tone: "alert",
    title: "When to check in with the teacher or doctor",
    children:
      "Most wobbles pass. If distress lasts beyond three weeks or your child stops eating and sleeping, have a calm word with the class teacher first."
  }
};

export const Info: Story = {
  args: {
    tone: "info",
    title: "Admissions for 2026–27 are open",
    children:
      "Sunshine Montessori, Koramangala (Bengaluru) is a Verified preschool for ages 2–6. Fees from Rs 48,000/year. Book a visit before slots fill."
  }
};

/** Title-only — no body copy, for compact inline notes. */
export const TitleOnly: Story = {
  args: {
    tone: "info",
    title: "This school was Claimed by the owner on 12 June 2026.",
    children: undefined
  }
};

/** Without the leading icon badge. */
export const NoIcon: Story = {
  args: {
    tone: "warm",
    hideIcon: true,
    title: "Documents still pending",
    children: "Upload the birth certificate and address proof to complete your enquiry."
  }
};

export const AllTones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-2xl gap-3">
      <InfoCallout tone="ok" title="What's normal in the first days">
        Crying and clinginess are expected — most children settle within two to three weeks.
      </InfoCallout>
      <InfoCallout tone="warm" icon={Sun} title="On the first morning">
        Keep goodbyes short and cheerful, and pack a spare change of clothes.
      </InfoCallout>
      <InfoCallout tone="alert" title="When to check in with the teacher">
        If distress lasts beyond three weeks, have a calm word with the class teacher.
      </InfoCallout>
      <InfoCallout tone="info" title="Verified preschool · ages 2–6">
        Sunshine Montessori, Pune — fees from Rs 42,000/year. Book a visit today.
      </InfoCallout>
    </div>
  )
};
