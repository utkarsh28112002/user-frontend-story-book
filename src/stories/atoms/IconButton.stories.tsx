import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Bookmark, ChevronLeft, Heart, MoreVertical, Phone, Search, Share2, Trash2, X } from "lucide-react";
import { IconButton } from "@/components/atoms/IconButton";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/IconButton.tsx";

/**
 * `IconButton` is the **icon-only** action atom — the circular save/share/back
 * controls that float over gallery media, chromeless toolbar actions, and the
 * close (`X`) buttons on sheets and dialogs.
 *
 * ### Anatomy
 * A native `<button>` wrapping a single auto-sized icon. No visible text, so an
 * `aria-label` is **required by the type system**.
 *
 * ### When to use which variant
 * | Variant | Use for |
 * | --- | --- |
 * | `solid` | A primary icon action that needs weight (filled brand circle). |
 * | `ghost` | Chromeless toolbar / utility actions (default). |
 * | `outline` | Icon action on a card that needs a visible edge. |
 * | `glass` | Floating control **over photos/hero media** (frosted white circle). |
 * | `destructive` | Remove / delete affordances. |
 *
 * ### Accessibility
 * `aria-label` is mandatory and announces the control. Visible `focus-visible`
 * ring; the icon is `aria-hidden`; `isLoading` sets `aria-busy` and disables it.
 * Use `aria-pressed` for toggle states (e.g. save).
 */
const meta = {
  title: "Atoms/IconButton",
  component: IconButton,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Icon-only action atom — 5 variants (solid/ghost/outline/glass/destructive), 3 sizes, circle/rounded shapes. `aria-label` is required."
      }
    }
  },
  argTypes: {
    variant: {
      description: "Visual style / emphasis.",
      control: "select",
      options: ["solid", "ghost", "outline", "glass", "destructive"],
      table: { defaultValue: { summary: "ghost" } }
    },
    size: {
      description: "Square footprint (sm 32 / md 40 / lg 48px).",
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      table: { defaultValue: { summary: "md" } }
    },
    shape: {
      description: "Corner shape.",
      control: "inline-radio",
      options: ["circle", "rounded"],
      table: { defaultValue: { summary: "circle" } }
    },
    isLoading: { description: "Spinner + disabled + aria-busy.", control: "boolean" },
    disabled: { control: "boolean" },
    "aria-label": { description: "Required accessible name.", control: "text" },
    icon: { control: false },
    onClick: { action: "clicked", table: { disable: true } }
  },
  args: {
    variant: "ghost",
    size: "md",
    shape: "circle",
    "aria-label": "Share Sunshine Montessori",
    icon: <Share2 />,
    onClick: fn()
  }
} satisfies Meta<typeof IconButton>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Solid: Story = { args: { variant: "solid", "aria-label": "Call preschool", icon: <Phone /> } };
export const Ghost: Story = { args: { variant: "ghost", "aria-label": "Search schools", icon: <Search /> } };
export const Outline: Story = { args: { variant: "outline", "aria-label": "More options", icon: <MoreVertical /> } };
export const Destructive: Story = { args: { variant: "destructive", "aria-label": "Remove from saved", icon: <Trash2 /> } };

/** The frosted white control that floats on top of gallery / hero photos. */
export const GlassOverMedia: Story = {
  parameters: { layout: "centered", controls: { disable: true } },
  render: () => (
    <div
      className="relative flex h-56 w-80 items-start justify-between rounded-xl p-3"
      style={{
        backgroundImage:
          "linear-gradient(135deg, #284CA5 0%, #0F7D6E 100%)"
      }}
    >
      <IconButton variant="glass" aria-label="Back to results" icon={<ChevronLeft />} />
      <div className="flex gap-2">
        <IconButton variant="glass" aria-label="Save Sunshine Montessori" icon={<Bookmark />} />
        <IconButton variant="glass" aria-label="Share Sunshine Montessori" icon={<Share2 />} />
      </div>
    </div>
  )
};

export const Loading: Story = { args: { variant: "solid", isLoading: true, "aria-label": "Saving…", icon: <Bookmark /> } };
export const Disabled: Story = { args: { variant: "solid", disabled: true, "aria-label": "Unavailable", icon: <Phone /> } };

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-4">
      <IconButton size="sm" variant="outline" aria-label="Search (small)" icon={<Search />} />
      <IconButton size="md" variant="outline" aria-label="Search (medium)" icon={<Search />} />
      <IconButton size="lg" variant="outline" aria-label="Search (large)" icon={<Search />} />
    </div>
  )
};

/** Save as a toggle — `aria-pressed` reflects the on/off state. */
export const Toggle: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const items = [
      { pressed: false, label: "Save Sunshine Montessori" },
      { pressed: true, label: "Unsave Little Scholars Preschool" }
    ];
    return (
      <div className="flex items-center gap-4">
        {items.map((it) => (
          <IconButton
            key={it.label}
            variant="outline"
            aria-label={it.label}
            aria-pressed={it.pressed}
            className={it.pressed ? "text-destructive [&_svg]:fill-current" : undefined}
            icon={<Heart />}
          />
        ))}
      </div>
    );
  }
};

export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => {
    const variants = ["solid", "ghost", "outline", "glass", "destructive"] as const;
    return (
      <div className="flex flex-wrap gap-8">
        {variants.map((v) => (
          <div key={v} className="flex flex-col items-center gap-2">
            <span className="font-mono text-[11px] text-muted-foreground">{v}</span>
            <div
              className={v === "glass" ? "rounded-lg p-3" : undefined}
              style={v === "glass" ? { background: "linear-gradient(135deg,#284CA5,#0F7D6E)" } : undefined}
            >
              <IconButton variant={v} aria-label={`${v} close`} icon={<X />} />
            </div>
          </div>
        ))}
      </div>
    );
  }
};
