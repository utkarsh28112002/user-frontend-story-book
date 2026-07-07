import type { ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ReviewCard } from "@/components/molecules/ReviewCard";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/ReviewCard.tsx";

/**
 * `ReviewCard` is a single parent review from the preschool detail page's reviews
 * section. It composes the `Avatar` (initials monogram), `RatingStars` and `Tag`
 * atoms — supply the parent's name + initials, a date/role line, a `rating`, the
 * `quote`, and the `themeTags` parents mention most ("Teachers", "Safety",
 * "Cleanliness"). Set `verified` for the trust marker.
 *
 * ### Accessibility
 * Renders a semantic `<article>`. Theme tags are real buttons (via `Tag`) — wire
 * `onThemeSelect` to filter reviews by theme.
 */
const meta = {
  title: "Molecules/ReviewCard",
  component: ReviewCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A single parent review — avatar monogram, name, date/role, star row, quote and theme tags."
      }
    }
  },
  argTypes: {
    rating: { control: { type: "range", min: 0, max: 5, step: 0.5 } },
    quote: { control: "text" },
    verified: { control: "boolean" },
    themeTags: { control: "object" },
    onThemeSelect: { control: false }
  },
  args: {
    authorName: "Anjali R.",
    initials: "AR",
    dateOrRole: "February 2026 · Parent of Nursery",
    rating: 5,
    quote:
      "My daughter has thrived here. The teachers genuinely know each child — not just academically but emotionally. The transition from home was easier than I'd hoped.",
    themeTags: ["Teachers", "Transition", "Emotional care"],
    verified: false,
    onThemeSelect: fn()
  }
} satisfies Meta<typeof ReviewCard>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** The default detail-page card: five stars, name, date/role and theme tags. */
export const Default: Story = {};

/** A verified parent — the trust marker sits beside the name. */
export const Verified: Story = {
  args: {
    authorName: "Vivek K.",
    initials: "VK",
    dateOrRole: "January 2026 · Parent of LKG",
    rating: 5,
    quote:
      "The no-screen policy is enforced — not just on paper. The classrooms are quiet, the materials are everywhere. My son comes home tired in the best way.",
    themeTags: ["No screens", "Montessori materials", "Safety"],
    verified: true
  }
};

/** A fractional rating with fewer tags — a considered, mixed review. */
export const FourStarReview: Story = {
  args: {
    authorName: "Sneha M.",
    initials: "SM",
    dateOrRole: "December 2025 · Parent of UKG",
    rating: 4,
    quote:
      "Three years in and still happy. WhatsApp updates are consistent, photos are real. Fees rose this year but the school explained the why, line by line.",
    themeTags: ["Communication", "Transparency"]
  }
};

/** No theme tags supplied — the tag row is omitted entirely. */
export const WithoutThemeTags: Story = {
  args: {
    authorName: "Rohan K.",
    initials: "RK",
    dateOrRole: "November 2025 · Parent of Playgroup",
    rating: 4.5,
    quote:
      "What sold us was the visit. The centre head sat with my wife and me for 45 minutes — no sales pitch, just listening.",
    themeTags: []
  }
};

const REVIEWS: ReadonlyArray<ComponentProps<typeof ReviewCard>> = [
  {
    authorName: "Anjali R.",
    initials: "AR",
    dateOrRole: "February 2026 · Parent of Nursery",
    rating: 5,
    quote:
      "My daughter has thrived here. The teachers genuinely know each child — not just academically but emotionally. The transition from home was easier than I'd hoped.",
    themeTags: ["Teachers", "Transition", "Emotional care"],
    verified: true
  },
  {
    authorName: "Vivek K.",
    initials: "VK",
    dateOrRole: "January 2026 · Parent of LKG",
    rating: 5,
    quote:
      "The no-screen policy is enforced — not just on paper. The classrooms are quiet, the materials are everywhere. My son comes home tired in the best way.",
    themeTags: ["No screens", "Montessori materials"],
    verified: true
  },
  {
    authorName: "Sneha M.",
    initials: "SM",
    dateOrRole: "December 2025 · Parent of UKG",
    rating: 4,
    quote:
      "Three years in and still happy. WhatsApp updates are consistent, photos are real. Fees rose this year but the school explained the why, line by line.",
    themeTags: ["Communication", "Transparency"]
  },
  {
    authorName: "Rohan K.",
    initials: "RK",
    dateOrRole: "November 2025 · Parent of Playgroup",
    rating: 5,
    quote:
      "What sold us was the visit. The centre head sat with my wife and me for 45 minutes — no sales pitch, just listening. We knew the same care would extend to our son.",
    themeTags: ["Visit experience", "Leadership", "Cleanliness"]
  }
];

/** A responsive grid of several real-world parent reviews — the section as shipped. */
export const ReviewList: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
      {REVIEWS.map((review) => (
        <ReviewCard key={review.initials} {...review} onThemeSelect={fn()} />
      ))}
    </div>
  )
};
