import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { LeaderCard } from "@/components/molecules/LeaderCard";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/LeaderCard.tsx";

/**
 * `LeaderCard` is the **School Team → Leadership** molecule. It reuses the
 * `Avatar` atom (monogram fallback, e.g. "PI") and renders the leader's name,
 * an uppercase role line and a credentials list. Pass `quote` to add the
 * italic `.leader-quote` callout used on the preschool detail page.
 *
 * ### Product usage
 * - **Centre Head / Founder** with credentials + quote — the default leadership block.
 * - Credentials accept a `string[]` (joined with middots) or any node.
 * - Supply `photo` for a real headshot; it falls back to the monogram on error.
 */
const meta = {
  title: "Molecules/LeaderCard",
  component: LeaderCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Leadership card pairing an Avatar monogram with name, role and credentials, plus an optional italic quote."
      }
    }
  },
  argTypes: {
    name: { control: "text" },
    role: { control: "text" },
    quote: { control: "text" },
    photo: { control: "text" }
  },
  args: {
    name: "Priya Iyer",
    role: "Founder & Principal",
    credentials: ["M.Ed", "MA in Education", "Montessori certified", "14 years in early-childhood education"],
    onClick: fn()
  }
} satisfies Meta<typeof LeaderCard>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** The full leadership block — credentials plus a pull-quote. */
export const WithQuote: Story = {
  args: {
    name: "Priya Iyer",
    role: "Centre Head & Founder",
    credentials: ["M.Ed", "MA in Education", "Montessori certified", "18 years of experience"],
    quote:
      "We believe children learn fastest when they feel safe, seen and given room to make their own choices. Every classroom routine here is designed to protect that."
  }
};

/** Just the card — no quote, tighter leadership summary. */
export const WithoutQuote: Story = {
  args: {
    name: "Arun Rao",
    role: "Academic Director",
    credentials: ["B.Ed", "Diploma in Child Psychology", "11 years of experience"]
  }
};

/** Many credentials — verifies the middot-joined line wraps gracefully. */
export const MultipleCredentials: Story = {
  args: {
    name: "Sunita Menon",
    role: "Head of Curriculum",
    credentials: [
      "PhD in Education",
      "M.Ed",
      "IB PYP certified",
      "Reggio Emilia trained",
      "Montessori certified",
      "22 years of experience"
    ]
  }
};

/** A real headshot instead of the monogram fallback. */
export const WithPhoto: Story = {
  args: {
    name: "Meera Krishnan",
    role: "Founder & Principal",
    credentials: ["M.Ed", "Early Years specialist", "16 years of experience"],
    photo: "https://i.pravatar.cc/120?img=45",
    quote:
      "A preschool should feel like a second home before it feels like a classroom — warmth first, always."
  }
};

/** Credentials passed as a custom node rather than a string array. */
export const RichCredentials: Story = {
  args: {
    name: "Rahul Nair",
    role: "Co-Founder & Operations Head",
    credentials: (
      <span>
        MBA · Ex-<strong>Teach&nbsp;For&nbsp;India</strong> fellow · 9 years of experience
      </span>
    )
  }
};
