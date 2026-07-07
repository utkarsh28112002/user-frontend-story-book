import type { Meta, StoryObj } from "@storybook/react";
import { RatingStars } from "@/components/atoms/RatingStars";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/RatingStars.tsx";

/**
 * `RatingStars` renders a **read-only** star rating with true fractional fill.
 *
 * ### Anatomy
 * A grey base row (`#E2E5EA`) sits under a gold overlay row (`#F5A623`) that is
 * width-clipped to `value / max`, so `4.5` shows a precise half-star — no
 * whole-star rounding. Optional numeric value and review count sit to the right.
 *
 * ### When to use
 * | Context | Example |
 * | --- | --- |
 * | School title / meta row | `4.5` next to "Starcare Preschool" |
 * | Listing & similar-school cards | compact `sm` stars with `(202)` |
 * | Review summary blocks | large `lg` stars with the score |
 *
 * ### Accessibility
 * Rendered as `role="img"` with an `aria-label` like *"Rated 4.5 out of 5 from
 * 202 reviews"*; the decorative star glyphs are `aria-hidden`. It is
 * presentational only — not focusable and not interactive.
 */
const meta = {
  title: "Atoms/RatingStars",
  component: RatingStars,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Read-only fractional star rating — grey base with a width-clipped gold overlay, optional numeric value and review count."
      }
    }
  },
  argTypes: {
    value: {
      description: "Rating from 0–5; fractional values fill proportionally.",
      control: { type: "range", min: 0, max: 5, step: 0.1 },
      table: { type: { summary: "number" } }
    },
    size: {
      description: "Star size scale (sm 14 / md 16 / lg 20px).",
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      table: { defaultValue: { summary: "md" } }
    },
    max: {
      description: "Number of stars in the scale.",
      control: { type: "number", min: 1, max: 10 },
      table: { defaultValue: { summary: "5" } }
    },
    showValue: {
      description: "Show the numeric value beside the stars.",
      control: "boolean",
      table: { defaultValue: { summary: "false" } }
    },
    reviewCount: {
      description: "Show a parenthesised review count after the value.",
      control: "number",
      table: { type: { summary: "number" } }
    }
  },
  args: { value: 4.5, size: "md", showValue: true, reviewCount: 202 }
} satisfies Meta<typeof RatingStars>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Stars only — no numeric value or count (compact meta usage). */
export const StarsOnly: Story = {
  args: { value: 4.5, showValue: false, reviewCount: undefined }
};

/** Score beside the stars, as in the school title meta row. */
export const WithValue: Story = {
  args: { value: 4.5, showValue: true, reviewCount: undefined }
};

/** Score with a review count, e.g. verified parent reviews. */
export const WithReviewCount: Story = {
  args: { value: 4.5, showValue: true, reviewCount: 202 }
};

/** Half-star precision — the core reason for the clipped-overlay approach. */
export const HalfStar: Story = {
  args: { value: 3.5, showValue: true, reviewCount: 48 }
};

/** A quarter-ish fill demonstrating sub-half fractions render exactly. */
export const QuarterFraction: Story = {
  args: { value: 4.2, showValue: true, reviewCount: 130 }
};

export const FullScore: Story = {
  args: { value: 5, showValue: true, reviewCount: 316 }
};

export const NoRatingYet: Story = {
  args: { value: 0, showValue: true, reviewCount: 0 }
};

/** Large stars for review-summary headers. */
export const Large: Story = {
  args: { value: 4.5, size: "lg", showValue: true, reviewCount: 202 }
};

/** Small stars for dense listing / similar-school cards. */
export const Small: Story = {
  args: { value: 4.3, size: "sm", showValue: true, reviewCount: 88 }
};

/** Every size at a fractional value. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col items-start gap-4">
      {(["sm", "md", "lg"] as const).map((s) => (
        <div key={s} className="flex items-center gap-3">
          <span className="w-8 font-mono text-[11px] text-ink-3">{s}</span>
          <RatingStars value={4.5} size={s} showValue reviewCount={202} />
        </div>
      ))}
    </div>
  )
};

/** Fractional-fill accuracy across the whole 0–5 range. */
export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => {
    const rows: { school: string; city: string; value: number; reviews: number }[] = [
      { school: "Starcare Preschool", city: "Bengaluru", value: 4.5, reviews: 202 },
      { school: "Sunshine Montessori", city: "Pune", value: 4.8, reviews: 316 },
      { school: "Little Steps Playschool", city: "Bengaluru", value: 3.5, reviews: 48 },
      { school: "Bright Buds Preschool", city: "Pune", value: 4.2, reviews: 130 },
      { school: "Tiny Tots Academy", city: "Bengaluru", value: 2.7, reviews: 21 },
      { school: "New Horizons Kids", city: "Pune", value: 0, reviews: 0 }
    ];
    return (
      <div className="flex flex-col gap-3">
        {rows.map((r) => (
          <div
            key={r.school}
            className="flex items-center justify-between gap-6 rounded-lg border border-line bg-card px-4 py-3"
          >
            <div className="flex flex-col">
              <span className="text-[15px] font-semibold text-foreground">{r.school}</span>
              <span className="text-[13px] text-ink-3">{r.city} · Ages 2–6</span>
            </div>
            <RatingStars
              value={r.value}
              showValue
              reviewCount={r.reviews}
            />
          </div>
        ))}
      </div>
    );
  }
};
