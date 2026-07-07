import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import {
  RatingSummary,
  type RatingDistributionBucket,
  type RatingReview,
  type RatingTheme
} from "@/components/organisms/RatingSummary";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/RatingSummary.tsx";

/**
 * `RatingSummary` is the reviews-overview organism for the Super Schools preschool
 * detail page. It anchors the "Parent reviews" section with a big overall score,
 * a per-star distribution and a fully working reviews dialog.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Score card | 48px score + `/5`, fractional `RatingStars`, review count. |
 * | Distribution | Per-star (5→1) bars sized by share of reviews. |
 * | Theme rail | "What parents mention most" `Tag` chips; tap opens the dialog pre-filtered. |
 * | See-all CTA | Outline `Button` opening the reviews `Dialog`. |
 * | Reviews dialog | Theme-chip filter + `Input` search + `Select` sort over a scrollable list. |
 *
 * ### When to use
 * On the preschool detail page below the fee/enquiry block, to summarise verified
 * parent sentiment and let a parent drill into the full review corpus by theme.
 *
 * ### Accessibility
 * Landmarked `section` labelled by the heading; each bar exposes an `aria-label`
 * (`"128 reviews rated 5 out of 5"`); the search box, sort select and theme chips
 * are all labelled and keyboard operable; the dialog traps focus and dismisses on
 * Escape / overlay click. Star rows are `role="img"` with descriptive labels.
 */
const meta = {
  title: "Organisms/RatingSummary",
  component: RatingSummary,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Reviews-overview organism: overall score + fractional stars, per-star distribution bars, review count, theme chips, and a 'see all reviews' dialog with theme filter + search + sort."
      }
    }
  },
  argTypes: {
    title: { description: "Section heading.", control: "text", table: { defaultValue: { summary: "Parent reviews" } } },
    subtitle: { description: "Optional supporting line under the heading.", control: "text" },
    score: { description: "Overall score, 0–5 (fractional).", control: { type: "number", min: 0, max: 5, step: 0.1 }, table: { type: { summary: "number" } } },
    reviewCount: { description: "Total number of reviews.", control: "number", table: { type: { summary: "number" } } },
    distribution: { description: "Per-star counts (5→1).", control: false, table: { type: { summary: "RatingDistributionBucket[]" } } },
    reviews: { description: "Full review list shown in the dialog.", control: false, table: { type: { summary: "RatingReview[]" } } },
    themes: { description: "'What parents mention most' chips.", control: false, table: { type: { summary: "RatingTheme[]" } } },
    verifyHref: { description: "Link for 'How we verify reviews'.", control: "text", table: { type: { summary: "string" } } },
    onSeeAllReviews: { action: "seeAllReviews", table: { disable: true } }
  }
} satisfies Meta<typeof RatingSummary>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/* ---- Realistic Starcare Preschool (Electronic City, Bengaluru) data ---- */

const distribution: RatingDistributionBucket[] = [
  { stars: 5, count: 128 },
  { stars: 4, count: 46 },
  { stars: 3, count: 18 },
  { stars: 2, count: 7 },
  { stars: 1, count: 3 }
];

const themes: RatingTheme[] = [
  { key: "teachers", label: "Teachers", count: 168 },
  { key: "safety", label: "Safety", count: 142 },
  { key: "communication", label: "Communication", count: 96 },
  { key: "screens", label: "No screens", count: 88 },
  { key: "cleanliness", label: "Cleanliness", count: 74 },
  { key: "outdoor", label: "Outdoor & play", count: 51 },
  { key: "fees", label: "Fees & value", count: 33 }
];

const reviews: RatingReview[] = [
  {
    id: "1",
    author: "Anjali R.",
    date: "February 2026 · Parent of Nursery",
    rating: 5,
    sortDate: 202602,
    themes: ["teachers"],
    text: "My daughter has thrived here. The teachers genuinely know each child — not just academically but emotionally. The move from home was easier than I had hoped."
  },
  {
    id: "2",
    author: "Vivek K.",
    date: "January 2026 · Parent of LKG",
    rating: 5,
    sortDate: 202601,
    themes: ["screens"],
    text: "The no-screen policy is enforced, not just printed on a brochure. Classrooms are calm, the materials are everywhere, and my son comes home tired in the best way."
  },
  {
    id: "3",
    author: "Sneha M.",
    date: "December 2025 · Parent of UKG",
    rating: 4,
    sortDate: 202512,
    themes: ["communication", "fees"],
    text: "Three years in and still happy. WhatsApp updates are consistent and the photos are real. Fees rose this year but the school explained the why, line by line."
  },
  {
    id: "4",
    author: "Rohan K.",
    date: "November 2025 · Parent of Playgroup",
    rating: 5,
    sortDate: 202511,
    themes: ["teachers"],
    text: "What sold us was the visit. The centre head sat with my wife and me for 45 minutes — no sales pitch, just listening. We knew the same care would extend to our son."
  },
  {
    id: "5",
    author: "Priya N.",
    date: "November 2025 · Parent of Nursery",
    rating: 5,
    sortDate: 202511,
    themes: ["safety"],
    text: "Security is taken seriously. Every pickup is checked against the authorised list and the CCTV actually works. As a working mother that gives me real peace of mind."
  },
  {
    id: "6",
    author: "Arjun D.",
    date: "October 2025 · Parent of LKG",
    rating: 4,
    sortDate: 202510,
    themes: ["cleanliness", "outdoor"],
    text: "Lovely teachers and a calm environment, and the building is spotless. My only wish is a slightly larger outdoor area, though they use the space they have very well."
  },
  {
    id: "7",
    author: "Manish T.",
    date: "September 2025 · Parent of Playgroup",
    rating: 4,
    sortDate: 202509,
    themes: ["fees"],
    text: "Good value compared with other Electronic City options once you add everything up. They were upfront about the full fee schedule the moment I asked."
  },
  {
    id: "8",
    author: "Lakshmi V.",
    date: "July 2025 · Parent of UKG",
    rating: 3,
    sortDate: 202507,
    themes: ["fees", "safety"],
    text: "We are broadly happy. Teaching and safety are strong. The annual fee increase is the one thing I would push back on, even when it is explained."
  },
  {
    id: "9",
    author: "Sanjay P.",
    date: "July 2025 · Parent of Nursery",
    rating: 5,
    sortDate: 202507,
    themes: ["screens"],
    text: "No screens at all, which was our deal-breaker elsewhere. Real Montessori materials and teachers properly trained to use them."
  },
  {
    id: "10",
    author: "Imran S.",
    date: "May 2025 · Parent of LKG",
    rating: 5,
    sortDate: 202505,
    themes: ["safety"],
    text: "Emergency drills, a current fire NOC, verified staff — I asked to see the paperwork and they showed me everything without hesitation."
  }
];

const baseArgs = {
  title: "Parent reviews",
  subtitle: "All reviews are from verified parents of children enrolled at this school.",
  score: 4.5,
  reviewCount: 202,
  distribution,
  themes,
  reviews,
  verifyHref: "/how-we-verify-reviews",
  onSeeAllReviews: fn()
};

export const Playground: Story = { args: baseArgs };

/** The verified Starcare Preschool profile — score, distribution, themes and the full dialog. */
export const Verified: Story = { args: baseArgs };

/** Newly claimed school with no theme rail yet — just score, bars and the reviews dialog. */
export const NoThemes: Story = {
  args: { ...baseArgs, themes: [], subtitle: undefined }
};

/** A strong-but-mixed profile with a lower score and a heavier low-star tail. */
export const MixedSentiment: Story = {
  args: {
    ...baseArgs,
    score: 3.8,
    reviewCount: 64,
    distribution: [
      { stars: 5, count: 20 },
      { stars: 4, count: 18 },
      { stars: 3, count: 14 },
      { stars: 2, count: 8 },
      { stars: 1, count: 4 }
    ]
  }
};

/** Early-days listing with only a handful of reviews. */
export const FewReviews: Story = {
  args: {
    ...baseArgs,
    score: 4.7,
    reviewCount: 6,
    subtitle: undefined,
    themes: themes.slice(0, 3),
    distribution: [
      { stars: 5, count: 5 },
      { stars: 4, count: 1 },
      { stars: 3, count: 0 },
      { stars: 2, count: 0 },
      { stars: 1, count: 0 }
    ],
    reviews: reviews.slice(0, 6)
  }
};
