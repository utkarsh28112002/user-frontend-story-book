import type { Meta, StoryObj } from "@storybook/react";
import { Breadcrumb } from "@/components/molecules/Breadcrumb";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/Breadcrumb.tsx";

/**
 * `Breadcrumb` is the location-trail molecule from the preschool detail pages
 * (`City › Locality › Preschools › School`). It orients the visitor within the
 * Super Schools directory hierarchy and offers one-tap upward navigation.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `nav[aria-label]` | Landmark wrapping the trail. |
 * | `ol` / `li` | Ordered list of crumbs, root → current. |
 * | Crumb link | Ancestor pages (`City`, `Locality`, `Preschools`). |
 * | Current crumb | Last item — plain text, `aria-current="page"`. |
 * | Separator | Chevron (or `›`) between crumbs, `aria-hidden`. |
 *
 * ### When to use
 * On detail and deep listing pages where the user has drilled several levels into
 * the city → locality → category → school hierarchy. Skip it on top-level pages.
 *
 * ### Accessibility
 * Rendered as `<nav aria-label="Breadcrumb"><ol>…</ol></nav>`. Only ancestor crumbs
 * are links; the final crumb is non-interactive text with `aria-current="page"`.
 * Separators are decorative (`aria-hidden`), and links show a visible focus ring.
 */
const meta = {
  title: "Molecules/Breadcrumb",
  component: Breadcrumb,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Accessible location trail (nav + ordered list) with chevron separators and an `aria-current` current page — the `.crumb` pattern from the preschool detail pages."
      }
    }
  },
  argTypes: {
    items: {
      description: "Ordered trail from root → current page; the last item is the current page.",
      control: "object",
      table: { type: { summary: "BreadcrumbItem[]" } }
    },
    separator: {
      description: "Node rendered between crumbs (defaults to a chevron).",
      control: false,
      table: { type: { summary: "ReactNode" }, defaultValue: { summary: "<ChevronRight/>" } }
    },
    "aria-label": {
      description: "Accessible name for the landmark nav.",
      control: "text",
      table: { defaultValue: { summary: "Breadcrumb" } }
    }
  },
  args: {
    items: [
      { label: "Bengaluru", href: "/bengaluru" },
      { label: "Electronic City", href: "/bengaluru/electronic-city" },
      { label: "Preschools", href: "/bengaluru/electronic-city/preschools" },
      { label: "Starcare Preschool" }
    ]
  }
} satisfies Meta<typeof Breadcrumb>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** The canonical detail-page trail: City › Locality › Category › School. */
export const DetailPage: Story = {};

/** Short two-level trail for a city landing page. */
export const TwoLevel: Story = {
  args: {
    items: [
      { label: "Pune", href: "/pune" },
      { label: "Preschools" }
    ]
  }
};

/** Uses the product's literal `›` glyph instead of the default chevron icon. */
export const ChevronGlyphSeparator: Story = {
  args: {
    separator: <span className="text-[11px] text-ink-4">›</span>,
    items: [
      { label: "Bengaluru", href: "/bengaluru" },
      { label: "Koramangala", href: "/bengaluru/koramangala" },
      { label: "Montessori", href: "/bengaluru/koramangala/montessori" },
      { label: "Sunshine Montessori" }
    ]
  }
};

/** A slash separator variant for a denser trail. */
export const SlashSeparator: Story = {
  args: {
    separator: <span className="text-ink-4">/</span>,
    items: [
      { label: "Pune", href: "/pune" },
      { label: "Baner", href: "/pune/baner" },
      { label: "Preschools", href: "/pune/baner/preschools" },
      { label: "Little Explorers Preschool" }
    ]
  }
};

/** Long deep trail — wraps gracefully on narrow viewports. */
export const DeepTrail: Story = {
  args: {
    items: [
      { label: "Bengaluru", href: "/bengaluru" },
      { label: "Electronic City", href: "/bengaluru/electronic-city" },
      { label: "Phase II", href: "/bengaluru/electronic-city/phase-2" },
      { label: "Preschools", href: "/bengaluru/electronic-city/phase-2/preschools" },
      { label: "Montessori", href: "/bengaluru/electronic-city/phase-2/preschools/montessori" },
      { label: "Starcare Preschool, Electronic City Phase II" }
    ]
  }
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <span className="font-mono text-[11px] text-muted-foreground">Default (chevron)</span>
        <Breadcrumb
          items={[
            { label: "Bengaluru", href: "/bengaluru" },
            { label: "Electronic City", href: "/bengaluru/electronic-city" },
            { label: "Preschools", href: "/bengaluru/electronic-city/preschools" },
            { label: "Starcare Preschool" }
          ]}
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-mono text-[11px] text-muted-foreground">Glyph ›</span>
        <Breadcrumb
          separator={<span className="text-[11px] text-ink-4">›</span>}
          items={[
            { label: "Pune", href: "/pune" },
            { label: "Baner", href: "/pune/baner" },
            { label: "Little Explorers Preschool" }
          ]}
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-mono text-[11px] text-muted-foreground">Two level</span>
        <Breadcrumb
          items={[
            { label: "Bengaluru", href: "/bengaluru" },
            { label: "Preschools" }
          ]}
        />
      </div>
    </div>
  )
};
