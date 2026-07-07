import type { Meta, StoryObj } from "@storybook/react";
import { FileText, MapPin } from "lucide-react";
import { Link } from "@/components/atoms/Link";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Link.tsx";

/**
 * `Link` is the inline text-navigation atom — a native `<a>` in brand blue with a
 * hover underline and a visible focus ring.
 *
 * ### Anatomy
 * `[optional leftIcon] · label · [arrow ▸ for arrow variant] · [external ↗ icon]`
 *
 * ### When to use which variant
 * | Variant | Use for |
 * | --- | --- |
 * | `default` | Standard inline brand-blue link (policy, "view all reviews"). |
 * | `muted` | Low-emphasis links — breadcrumbs, footer, meta rows. |
 * | `arrow` | Directional "read more / see all" links with a nudging arrow. |
 *
 * ### Accessibility
 * Renders a semantic `<a>` with a `focus-visible` ring. `external` links open in a
 * new tab with `rel="noopener noreferrer"` and show an external-link glyph
 * (`aria-hidden`); pass descriptive link text for screen-reader users.
 */
const meta = {
  title: "Atoms/Link",
  component: Link,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Inline text-navigation anchor — 3 variants (default/muted/arrow), brand blue, hover underline, external-tab icon and a visible focus ring."
      }
    }
  },
  argTypes: {
    variant: {
      description: "Visual style / emphasis.",
      control: "inline-radio",
      options: ["default", "muted", "arrow"],
      table: { defaultValue: { summary: "default" } }
    },
    external: {
      description: "Open in a new tab (adds rel + external-link icon).",
      control: "boolean",
      table: { defaultValue: { summary: "false" } }
    },
    href: { description: "Destination URL.", control: "text" },
    children: { description: "Link label.", control: "text" },
    leftIcon: { control: false }
  },
  args: {
    variant: "default",
    href: "#",
    children: "Read the admission policy"
  }
} satisfies Meta<typeof Link>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Default: Story = {
  args: { variant: "default", children: "View all 128 reviews" }
};

export const Muted: Story = {
  args: { variant: "muted", children: "Electronic City, Bengaluru" }
};

export const Arrow: Story = {
  args: { variant: "arrow", children: "See similar preschools nearby" }
};

/** External link — opens in a new tab and shows the ↗ glyph. */
export const External: Story = {
  args: {
    variant: "default",
    external: true,
    href: "https://superschools.com",
    children: "Sunshine Montessori website"
  }
};

export const WithLeftIcon: Story = {
  args: {
    variant: "muted",
    leftIcon: <MapPin className="h-4 w-4" aria-hidden />,
    children: "Get directions"
  }
};

export const InlineParagraph: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <p className="max-w-md text-[15px] text-foreground">
      Sunshine Montessori (Ages 2–6) is a Verified preschool in Pune. Fees start
      at ₹48,000/year — read the full{" "}
      <Link href="#" variant="default">
        fee breakdown
      </Link>{" "}
      or{" "}
      <Link href="https://superschools.com" variant="default" external>
        visit their site
      </Link>
      .
    </p>
  )
};

export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-col items-start gap-1">
        <span className="font-mono text-[11px] text-muted-foreground">default</span>
        <Link href="#" variant="default">
          View all 128 reviews
        </Link>
      </div>
      <div className="flex flex-col items-start gap-1">
        <span className="font-mono text-[11px] text-muted-foreground">muted</span>
        <Link href="#" variant="muted">
          Electronic City, Bengaluru
        </Link>
      </div>
      <div className="flex flex-col items-start gap-1">
        <span className="font-mono text-[11px] text-muted-foreground">arrow</span>
        <Link href="#" variant="arrow">
          See similar preschools nearby
        </Link>
      </div>
      <div className="flex flex-col items-start gap-1">
        <span className="font-mono text-[11px] text-muted-foreground">external</span>
        <Link href="https://superschools.com" variant="default" external>
          Sunshine Montessori website
        </Link>
      </div>
      <div className="flex flex-col items-start gap-1">
        <span className="font-mono text-[11px] text-muted-foreground">with leftIcon</span>
        <Link href="#" variant="default" leftIcon={<FileText className="h-4 w-4" aria-hidden />}>
          Download prospectus
        </Link>
      </div>
    </div>
  )
};
