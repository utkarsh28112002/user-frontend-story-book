import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { SearchFilterBar } from "@/components/organisms/SearchFilterBar";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/SearchFilterBar.tsx";

/**
 * `SearchFilterBar` is the **listing-page search + filter toolbar**. A location
 * pill with a live suggestions dropdown sits above a scrollable row of filter
 * cells — City, Age & program, Fees and Curriculum — each of which drafts locally
 * and commits on **Apply**. Every committed choice is echoed below as a removable
 * applied-filter pill, so the active query is always visible.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Location pill | Free-text area / pincode search with a suggestions `Popover` listbox. |
 * | Sort `Select` | Reorders results (relevance / rating / fees / distance). |
 * | Filter cells | City (single), Age (multi), Fees (range), Curriculum (multi). |
 * | Overlay | `Popover` on desktop; the same panel becomes a `BottomSheet` below `md`. |
 * | Amenity chips | Inline `Tag` toggles (Daycare / Transport / Meals). |
 * | Applied row | Removable `Tag` pills + a `Clear all` reset, with a result count. |
 *
 * ### When to use
 * At the top of a preschool listing / search-results page to let parents narrow
 * by location, age, budget and curriculum without leaving the results.
 *
 * ### Accessibility
 * The bar is a labelled `region`. Cells are `dialog`-flavoured triggers with
 * `aria-expanded`; the City panel is a `radiogroup`, Curriculum uses real
 * `Checkbox`es, and the location dropdown is a `listbox` of `option`s. Every
 * control has a visible focus ring, and applied pills expose a labelled remove ✕.
 */
const meta = {
  title: "Organisms/SearchFilterBar",
  component: SearchFilterBar,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Listing-page search + filter toolbar: a location-search pill plus per-cell Popover panels (City/Age/Fees/Curriculum) that become a BottomSheet on mobile, with functional draft-and-apply filter state and a removable applied-filters row."
      }
    }
  },
  argTypes: {
    cities: { description: "City options for the City cell.", control: false, table: { type: { summary: "FilterOption[]" } } },
    ageGroups: { description: "Age-group / program options.", control: false, table: { type: { summary: "FilterOption[]" } } },
    boards: { description: "Curriculum / board options.", control: false, table: { type: { summary: "FilterOption[]" } } },
    amenities: { description: "Inline quick-toggle amenity chips.", control: false, table: { type: { summary: "FilterOption[]" } } },
    feePresets: { description: "Preset fee windows in the Fees panel.", control: false, table: { type: { summary: "{ label; min; max }[]" } } },
    feeCap: { description: "Upper fee bound; a max at this value reads as “+”.", control: "number", table: { defaultValue: { summary: "50000" } } },
    locationSuggestions: { description: "Strings offered in the search-pill dropdown.", control: false, table: { type: { summary: "string[]" } } },
    sortOptions: { description: "Options for the trailing Sort select.", control: false, table: { type: { summary: "FilterOption[]" } } },
    defaultValue: { description: "Initial committed filter state (uncontrolled).", control: false, table: { type: { summary: "Partial<SearchFilterValue>" } } },
    resultsCount: { description: "Result count shown beside the applied filters.", control: "number" },
    variant: {
      description: "Force the overlay presentation, else derived from viewport width.",
      control: "inline-radio",
      options: ["auto", "desktop", "mobile"],
      table: { defaultValue: { summary: "auto" } }
    },
    onChange: { description: "Fires with the full value on any change.", action: "changed", table: { disable: true } },
    onApply: { description: "Fires with the full value on any apply.", action: "applied", table: { disable: true } }
  },
  args: {
    variant: "desktop",
    resultsCount: 128,
    onChange: fn(),
    onApply: fn()
  }
} satisfies Meta<typeof SearchFilterBar>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** The default toolbar — open any cell to draft filters, then Apply. */
export const Playground: Story = {};

/** Fresh state with no filters applied — just the location pill and empty cells. */
export const Empty: Story = {
  args: { resultsCount: 342 }
};

/**
 * Pre-seeded query for **Sunshine Montessori, Bengaluru** — a location, city, two
 * programs, a fee window, a curriculum and a daycare toggle already committed.
 */
export const WithActiveFilters: Story = {
  args: {
    resultsCount: 24,
    defaultValue: {
      location: "Whitefield, Bengaluru",
      city: "bengaluru",
      ages: ["playgroup", "nursery"],
      fees: { min: 8000, max: 15000 },
      boards: ["montessori"],
      amenities: ["daycare"],
      sort: "rating"
    }
  }
};

/**
 * Mobile presentation — filter cells open as a **BottomSheet** instead of a
 * Popover. Rendered at phone width; tap a cell to raise the sheet.
 */
export const Mobile: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" }, layout: "fullscreen" },
  args: {
    variant: "mobile",
    resultsCount: 86,
    defaultValue: {
      location: "Baner, Pune",
      city: "pune",
      ages: ["nursery"],
      boards: ["play-based", "montessori"]
    }
  },
  decorators: [
    (Story) => (
      <div className="min-h-[520px] bg-surface-2 p-3">
        <Story />
      </div>
    )
  ]
};

/**
 * A tighter option set — Pune-only cities, three programs and a lower fee cap of
 * ₹20k — showing the bar adapts to whatever options a city catalogue supplies.
 */
export const CustomOptions: Story = {
  args: {
    resultsCount: 41,
    feeCap: 20000,
    feePresets: [
      { label: "Under ₹6k", min: 0, max: 6000 },
      { label: "₹6k – ₹12k", min: 6000, max: 12000 },
      { label: "₹12k & above", min: 12000, max: 20000 }
    ],
    cities: [
      { label: "Baner", value: "baner" },
      { label: "Kothrud", value: "kothrud" },
      { label: "Hinjewadi", value: "hinjewadi" },
      { label: "Viman Nagar", value: "viman-nagar" }
    ],
    ageGroups: [
      { label: "Playgroup", value: "playgroup", hint: "1.5–2 yrs" },
      { label: "Nursery", value: "nursery", hint: "3–4 yrs" },
      { label: "Kindergarten", value: "kg", hint: "4–6 yrs" }
    ],
    defaultValue: {
      location: "Kothrud, Pune",
      city: "kothrud",
      fees: { min: 6000, max: 12000 }
    }
  }
};
