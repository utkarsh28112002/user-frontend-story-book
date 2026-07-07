import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { SimilarSchoolsCarousel, type SimilarSchool } from "@/components/organisms/SimilarSchoolsCarousel";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/SimilarSchoolsCarousel.tsx";

/**
 * `SimilarSchoolsCarousel` is the **"Other preschools nearby"** organism from the
 * SuperSchools preschool detail page — a heading row with an optional *browse all*
 * link and prev/next arrows, above a horizontal **snap carousel** (embla) of
 * {@link PropertyCard}s.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Heading row | `h2` title, optional subheading, browse-all link, prev/next arrows. |
 * | Track | Embla snap-scroller; one `PropertyCard` per slide (`role=group`). |
 * | Arrows | Icon-only buttons that **disable at each end** and scroll one view. |
 *
 * ### When to use
 * Bottom of a school detail page to surface nearby / comparable preschools, or on
 * a listing page as a "you might also like" rail. For a static 4-up layout prefer a
 * plain grid; use this when the set is long enough to scroll.
 *
 * ### Accessibility
 * `section` with `aria-roledescription="carousel"` and an `aria-label`; each slide
 * is a `role=group` / `aria-roledescription="slide"`. Arrows are real `<button>`s
 * with `aria-label`, a visible focus ring, and `disabled` at the track ends. The
 * cards remain individually keyboard-focusable whole-card links.
 */

const SCHOOLS: SimilarSchool[] = [
  {
    id: "little-lighthouse",
    href: "/bengaluru/electronic-city/little-lighthouse-preschool",
    name: "Little Lighthouse Preschool",
    imageSrc: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80",
    location: "Electronic City Phase I, Bengaluru",
    rating: 4.6,
    reviewCount: 168,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    tags: ["Playgroup", "Montessori"],
    feeFrom: 380000,
    feePeriod: "year"
  },
  {
    id: "greenwood",
    href: "/bengaluru/hsr-layout/greenwood-early-years",
    name: "Greenwood Early Years",
    imageSrc: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=600&q=80",
    location: "HSR Layout, Bengaluru",
    rating: 4.4,
    reviewCount: 124,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    verified: true,
    tags: ["Play-led", "Daycare"],
    feeFrom: 420000,
    feePeriod: "year"
  },
  {
    id: "sunshine-montessori",
    href: "/bengaluru/hosa-road/sunshine-montessori-house",
    name: "Sunshine Montessori House",
    imageSrc: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80",
    location: "Hosa Road, Bengaluru",
    rating: 4.7,
    reviewCount: 89,
    admissionStatus: "Waitlist",
    admissionTone: "waitlist",
    verified: true,
    tags: ["Montessori", "Ages 2–6"],
    feeFrom: 540000,
    feePeriod: "year"
  },
  {
    id: "bloom",
    href: "/bengaluru/bommanahalli/bloom-preschool-daycare",
    name: "Bloom Preschool & Daycare",
    imageSrc: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80",
    location: "Bommanahalli, Bengaluru",
    rating: 4.3,
    reviewCount: 142,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    tags: ["Full-day", "Nursery"],
    feeFrom: 320000,
    feePeriod: "year"
  },
  {
    id: "tinytown",
    href: "/pune/kharadi/tiny-town-preschool",
    name: "Tiny Town Preschool",
    imageSrc: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80",
    location: "Kharadi, Pune",
    rating: 4.5,
    reviewCount: 96,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    tags: ["Reggio", "Playgroup"],
    feeFrom: 280000,
    feePeriod: "year"
  },
  {
    id: "curiouskids",
    href: "/pune/baner/curious-kids-early-learning",
    name: "Curious Kids Early Learning",
    imageSrc: "https://images.unsplash.com/photo-1526634332515-d56c5fd16991?w=600&q=80",
    location: "Baner, Pune",
    rating: 4.2,
    reviewCount: 71,
    admissionStatus: "Closed for 2025",
    admissionTone: "closed",
    tags: ["Blended", "Daycare"],
    feeFrom: 310000,
    feePeriod: "year"
  }
];

const meta = {
  title: "Organisms/SimilarSchoolsCarousel",
  component: SimilarSchoolsCarousel,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The 'Other preschools nearby' organism — a heading + browse-all link and prev/next arrows over a horizontal embla snap carousel of PropertyCards."
      }
    }
  },
  argTypes: {
    heading: { description: "Section heading.", control: "text", table: { defaultValue: { summary: "Other preschools nearby" } } },
    subheading: { description: "Optional supporting line under the heading.", control: "text" },
    browseAllHref: { description: "Optional browse-all link destination.", control: "text" },
    browseAllLabel: { description: "Browse-all link label.", control: "text", table: { defaultValue: { summary: "Browse all" } } },
    schools: { description: "Schools rendered as PropertyCards.", control: false, table: { type: { summary: "SimilarSchool[]" } } },
    onSaveToggle: { action: "saveToggle", table: { disable: true } }
  },
  args: {
    heading: "Other preschools nearby",
    browseAllHref: "/bengaluru/electronic-city/preschools",
    browseAllLabel: "Browse all in Electronic City",
    schools: SCHOOLS,
    onSaveToggle: fn()
  }
} satisfies Meta<typeof SimilarSchoolsCarousel>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Default detail-page section — heading, browse-all link, six swipeable cards. */
export const Default: Story = {};

/** With a supporting subheading line beneath the title. */
export const WithSubheading: Story = {
  args: {
    heading: "Similar preschools in Bengaluru",
    subheading: "Verified schools within 5 km, matched on curriculum and fee band."
  }
};

/** No browse-all link — arrows only. */
export const NoBrowseAll: Story = {
  args: { browseAllHref: undefined }
};

/** Few cards — arrows disable when the whole set fits without scrolling. */
export const FewCards: Story = {
  args: { schools: SCHOOLS.slice(0, 2), heading: "Nearby preschools" }
};

/** Narrow viewport — cards fall to ~78% width and the track becomes a snap-scroller. */
export const Mobile: Story = {
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    docs: { description: { story: "At phone widths each card takes ~78% of the viewport with snap scrolling and swipe." } }
  }
};
