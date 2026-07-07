import type { Meta, StoryObj } from "@storybook/react";
import { ListingResultsPage, type ListingResult } from "@/components/templates/ListingResultsPage";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/templates/ListingResultsPage.tsx";

/**
 * `ListingResultsPage` is the **preschool search-results template** — the whole
 * listing screen assembled from real design-system parts. A
 * `SearchFilterBar` sits at the top, a result header carries the live count, a
 * Sort `Select` and a List/Map `SegmentControl`, then a responsive
 * `PropertyCard` grid and a `Pagination` footer close it out.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `SearchFilterBar` | Location + City / Age / Fees / Curriculum filters; applying narrows the set. |
 * | Result header | Live `showing X–Y of N`, a Sort `Select`, and a List/Map `SegmentControl`. |
 * | `PropertyCard` grid | 1 / 2 / 3-up responsive grid of school cards. |
 * | Map view | A pin-dotted map stand-in with a compact result list. |
 * | `Pagination` | Windowed page numbers; resets to page 1 whenever the query changes. |
 *
 * ### When to use
 * As the top-level route for any "browse / search preschools" page — the
 * canonical results experience parents land on after a location or category search.
 *
 * ### Accessibility
 * The result count is an `aria-live` `status`, the sort control is a labelled
 * `Select`, the view switch is a keyboard-operable `radiogroup`, and pagination
 * marks the active page with `aria-current`. Every card is a single large link
 * target with an independently-focusable save control.
 */
const meta = {
  title: "Templates/ListingResultsPage",
  component: ListingResultsPage,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The full preschool search-results template: a SearchFilterBar, a result header (live count + Sort Select + List/Map SegmentControl), a responsive PropertyCard grid and Pagination — with functional filtering, sorting, view switching and paging."
      }
    }
  },
  argTypes: {
    heading: { description: "Page heading.", control: "text", table: { type: { summary: "string" } } },
    subheading: { description: "Supporting line under the heading.", control: "text", table: { type: { summary: "string" } } },
    results: { description: "Full result set (pre-filter).", control: false, table: { type: { summary: "ListingResult[]" } } },
    pageSize: { description: "Cards shown per page.", control: "number", table: { defaultValue: { summary: "6" } } },
    defaultView: {
      description: "Initial List / Map view.",
      control: "inline-radio",
      options: ["list", "map"],
      table: { defaultValue: { summary: "list" } }
    },
    sortOptions: { description: "Sort options for the header Select.", control: false, table: { type: { summary: "ListingSortOption[]" } } },
    className: { control: false, table: { disable: true } }
  },
  args: {
    heading: "Preschools in Bengaluru",
    subheading: "Verified montessori, play-based and Reggio preschools for ages 1.5–6.",
    pageSize: 6,
    defaultView: "list"
  }
} satisfies Meta<typeof ListingResultsPage>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** The default listing — filter, sort, switch to Map, or page through the eight sample schools. */
export const Playground: Story = {};

/** Opens straight into the **Map** view — pins over a canvas beside a compact result list. */
export const MapView: Story = {
  args: { defaultView: "map" }
};

/** Two cards per page so the **Pagination** control shows a full run of pages. */
export const Paginated: Story = {
  args: { pageSize: 2 }
};

/** A Pune-focused catalogue with a tighter set of results and a distance-first heading. */
export const PuneResults: Story = {
  args: {
    heading: "Preschools in Pune",
    subheading: "Play-based and Montessori preschools near Baner, Kothrud and Viman Nagar.",
    results: [
      {
        id: "tiny-tots-house",
        name: "Tiny Tots House",
        href: "#tiny-tots-house",
        imageSrc:
          "https://images.unsplash.com/photo-1567746455504-cb3213f8f5b8?auto=format&fit=crop&w=640&q=60",
        rating: 4.7,
        reviewCount: 143,
        admissionStatus: "Admissions open",
        admissionTone: "open",
        verified: true,
        tier: "a",
        city: "pune",
        location: "Baner, Pune",
        distance: "1.8 km",
        tags: ["Playgroup", "Play-based", "Daycare"],
        description:
          "Warm home-style setting with low child-to-adult ratios, full daycare and freshly-cooked meals.",
        feeFrom: 7600,
        feePeriod: "month"
      },
      {
        id: "wonder-years",
        name: "Wonder Years Preschool",
        href: "#wonder-years",
        imageSrc:
          "https://images.unsplash.com/photo-1602052577122-f73b9710adba?auto=format&fit=crop&w=640&q=60",
        rating: 4.4,
        reviewCount: 108,
        admissionStatus: "Waitlist only",
        admissionTone: "waitlist",
        verified: true,
        tier: "b",
        city: "pune",
        location: "Kothrud, Pune",
        distance: "3.6 km",
        tags: ["Nursery", "Montessori", "Transport"],
        description:
          "Montessori-aligned classrooms with practical-life work, sensorial materials and daily outdoor time.",
        feeFrom: 11200,
        feePeriod: "month"
      },
      {
        id: "happy-feet",
        name: "Happy Feet Learning Centre",
        href: "#happy-feet",
        imageSrc:
          "https://images.unsplash.com/photo-1560582861-45078880e48e?auto=format&fit=crop&w=640&q=60",
        rating: 4.2,
        reviewCount: 74,
        admissionStatus: "Admissions closed",
        admissionTone: "closed",
        verified: false,
        tier: "c",
        city: "pune",
        location: "Viman Nagar, Pune",
        distance: "6.4 km",
        tags: ["Pre-Nursery", "Play-based"],
        description:
          "Bright, colourful rooms focused on social-emotional growth, storytelling and confident expression.",
        feeFrom: 6900,
        feePeriod: "month"
      }
    ] satisfies ListingResult[]
  }
};
