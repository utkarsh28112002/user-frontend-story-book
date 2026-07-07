import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { HomePage } from "@/components/templates/HomePage";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/templates/HomePage.tsx";

/**
 * `HomePage` is the Super Schools parent-facing **landing template**. It stitches
 * the real design-system organisms into the full marketing homepage.
 *
 * ### Anatomy
 * | Band | Composed from |
 * | --- | --- |
 * | Global header | `SiteHeader` — brand, section nav, saved count, CTA, mobile drawer. |
 * | Hero | Value-prop headline + an embedded, fully-functional `SearchFilterBar`, plus a stat card. |
 * | Ranking tiers | Four transparent **Tier S/A/B/C** explainer cards (tokens `tier-{s,a,b,c}`). |
 * | Category tiles | Deep-links into pre-filtered listings (Montessori, Playgroup, Daycare…). |
 * | Featured rail | `SimilarSchoolsCarousel` — "Popular preschools near you". |
 * | Claim banner + footer | Brand-blue CTA strip and the global `Footer`. |
 *
 * ### When to use
 * As the site index / discovery entry point. Everything is mockable through props
 * (`city`, `rankingTiers`, `categories`, `featuredSchools`, handlers) so the
 * template doubles as a live preview of the production page.
 *
 * ### Accessibility
 * Landmark structure (`header` / `main` / `footer`), each band is a labelled
 * `section`, the hero uses a single `h1`, and every composed organism keeps its
 * own keyboard support (drawer focus-trap, popover/bottom-sheet filters, carousel
 * arrows that disable at the ends).
 */
const meta = {
  title: "Templates/HomePage",
  component: HomePage,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The Super Schools homepage template — SiteHeader, a hero with an embedded SearchFilterBar, transparent ranking-tier cards, category tiles, a featured SimilarSchoolsCarousel, a claim banner and the global Footer. All content is mockable via props."
      }
    }
  },
  argTypes: {
    city: {
      description: "City the homepage is localised to (used across headings).",
      control: "text",
      table: { defaultValue: { summary: "Bengaluru" } }
    },
    heroEyebrow: { description: "Hero eyebrow pill text.", control: "text" },
    heroTitle: { description: "Hero headline (city is appended automatically).", control: "text" },
    heroSubtitle: { description: "Hero supporting paragraph.", control: "text" },
    heroImageSrc: { description: "Cover image beside the hero copy on wide screens.", control: "text" },
    resultsCount: {
      description: "Result count surfaced under the hero search bar + stat card.",
      control: { type: "number" }
    },
    featuredHeading: { description: "Heading for the featured carousel.", control: "text" },
    rankingTiers: { description: "Ranking-tier explainer cards.", control: false, table: { type: { summary: "RankingTier[]" } } },
    categories: { description: "Category tiles for the Explore grid.", control: false, table: { type: { summary: "CategoryTile[]" } } },
    featuredSchools: { description: "Featured schools for the carousel.", control: false, table: { type: { summary: "SimilarSchool[]" } } },
    header: { description: "Props forwarded to the global SiteHeader.", control: false, table: { type: { summary: "SiteHeaderProps" } } },
    onSearch: { action: "search", table: { disable: true } },
    onSaveToggle: { action: "saveToggle", table: { disable: true } }
  },
  args: {
    city: "Bengaluru",
    resultsCount: 486,
    featuredHeading: "Popular preschools near you",
    header: { savedCount: 3 },
    onSearch: fn(),
    onSaveToggle: fn()
  }
} satisfies Meta<typeof HomePage>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** The full homepage with default Bengaluru mock content. */
export const Playground: Story = {};

/** Default landing page as a first-time visitor sees it (no saved schools yet). */
export const Default: Story = {
  args: { header: { savedCount: 0 } }
};

/** Localised to Pune — headings, category links and copy follow the `city` prop. */
export const PuneCity: Story = {
  args: {
    city: "Pune",
    resultsCount: 312,
    heroSubtitle:
      "A gentle first school for your little one in Pune — compare on safety, daily routine and teacher warmth, with honest parent reviews.",
    header: { savedCount: 2 }
  }
};

/** Returning parent — a populated saved count lights up the header heart badge. */
export const WithSavedSchools: Story = {
  args: { header: { savedCount: 7 } }
};

/** Phone width — the hero media hides, the search bar filters become bottom-sheets and the rail snap-scrolls. */
export const Mobile: Story = {
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    docs: {
      description: {
        story:
          "At phone widths the hero art collapses, `SearchFilterBar` presents its filter panels as bottom-sheets, and the featured carousel becomes a swipeable snap-scroller."
      }
    }
  }
};
