import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ArrowRight, Calendar, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Button.tsx";

/**
 * `Button` is the core action atom. **9 variants × 3 sizes**, with loading, icons,
 * full-width and an `elevated` (CTA-glow + hover-lift) option.
 *
 * ### When to use which variant
 * | Variant | Use for |
 * | --- | --- |
 * | `primary` | The single most important action (Enquire, Continue). |
 * | `secondary` | Prominent secondary action, outlined card style. |
 * | `outline` / `ghost` / `tertiary` | Lower-emphasis / inline actions. |
 * | `whatsapp` | WhatsApp enquiry CTA (brand green #25D366). |
 * | `danger` / `success` | Destructive / positive confirmations. |
 * | `link` | Reads as inline text. |
 *
 * ### Accessibility
 * Native `<button>` with a visible `focus-visible` ring. `isLoading` sets `aria-busy`
 * and disables interaction; the spinner is `aria-hidden`.
 */
const meta = {
  title: "Atoms/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: { description: { component: "The core action button — 9 variants, 3 sizes, loading/icon/full-width/elevated, on a native accessible `<button>`." } }
  },
  argTypes: {
    variant: {
      description: "Visual style / semantic intent.",
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "tertiary", "danger", "success", "whatsapp", "link"],
      table: { defaultValue: { summary: "primary" } }
    },
    size: { description: "Height/padding scale (sm 36 / md 44 / lg 48px).", control: "inline-radio", options: ["sm", "md", "lg"], table: { defaultValue: { summary: "md" } } },
    isLoading: { description: "Spinner + disabled + aria-busy.", control: "boolean" },
    fullWidth: { description: "Stretch to 100% width.", control: "boolean" },
    elevated: { description: "CTA glow shadow + hover lift.", control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
    leftIcon: { control: false },
    rightIcon: { control: false },
    onClick: { action: "clicked", table: { disable: true } }
  },
  args: { variant: "primary", size: "md", children: "Enquire now", onClick: fn() }
} satisfies Meta<typeof Button>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Primary: Story = { args: { variant: "primary", children: "Enquire now" } };
export const Secondary: Story = { args: { variant: "secondary", children: "Save school" } };
export const Outline: Story = { args: { variant: "outline", children: "Compare" } };
export const Ghost: Story = { args: { variant: "ghost", children: "Share" } };
export const Tertiary: Story = { args: { variant: "tertiary", children: "View all reviews" } };
export const Danger: Story = { args: { variant: "danger", children: "Remove" } };
export const Success: Story = { args: { variant: "success", children: "Verified" } };
export const Link: Story = { args: { variant: "link", children: "Read admission policy" } };

/** WhatsApp enquiry CTA — the brand-green channel button used across detail/listing pages. */
export const WhatsApp: Story = {
  args: { variant: "whatsapp", children: "Enquire on WhatsApp", leftIcon: <MessageCircle className="h-4 w-4" /> }
};

/** Elevated primary CTA — glow + hover-lift, for the hero/sticky enquiry action. */
export const Elevated: Story = {
  args: { variant: "primary", elevated: true, children: "Book a visit", leftIcon: <Calendar className="h-4 w-4" /> }
};

export const Loading: Story = { args: { isLoading: true, loadingText: "Sending…" } };
export const Disabled: Story = { args: { disabled: true, children: "Unavailable" } };

export const WithIcons: Story = {
  args: { children: "Call preschool", leftIcon: <Phone className="h-4 w-4" />, rightIcon: <ArrowRight className="h-4 w-4" /> }
};

export const FullWidth: Story = {
  args: { fullWidth: true, children: "Enquire now" },
  parameters: { layout: "padded" },
  decorators: [(S) => <div className="w-80"><S /></div>]
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  )
};

export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => {
    const variants = ["primary", "secondary", "outline", "ghost", "tertiary", "danger", "success", "whatsapp", "link"] as const;
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {variants.map((v) => (
          <div key={v} className="flex flex-col items-start gap-2">
            <span className="font-mono text-[11px] text-muted-foreground">{v}</span>
            <Button variant={v}>{v}</Button>
          </div>
        ))}
      </div>
    );
  }
};
