import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "@/components/atoms/Avatar";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Avatar.tsx";

/**
 * `Avatar` is the circular identity atom. It shows a **photo** when one loads and
 * falls back to **monogram initials** on a tinted disc — the "PI" / "AR" chips used
 * on leader, host and review cards across the preschool detail pages.
 *
 * ### Anatomy
 * - **Disc** — `rounded-full`, `overflow-hidden`, 3 sizes (sm 36 / md 44 / lg 60px).
 * - **Image** — `object-cover` fill; on load error it silently swaps to initials.
 * - **Initials** — derived from `name` (or overridden via `initials`), on a `primary`,
 *   `ink` or neutral `surface` tone.
 * - **Ring** — optional 2px primary ring with offset, for emphasis/selection.
 *
 * ### When to use
 * | Context | Setup |
 * | --- | --- |
 * | Leader / centre-head card | `size="lg"`, initials fallback |
 * | Host row / review card | `size="sm"`–`md`, initials or photo |
 * | Selected / active identity | add `ring` |
 *
 * ### Accessibility
 * The disc is `role="img"` with an `aria-label` of the person's name, so screen
 * readers announce the identity whether a photo or initials are shown; the initials
 * text itself is `aria-hidden`.
 */
const meta = {
  title: "Atoms/Avatar",
  component: Avatar,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Circular identity atom — photo with automatic monogram-initials fallback, 3 sizes, tones and an optional emphasis ring."
      }
    }
  },
  argTypes: {
    name: { description: "Full name — drives the aria-label and the derived initials.", control: "text" },
    src: { description: "Image URL. Falls back to initials if omitted or it fails to load.", control: "text" },
    initials: { description: "Explicit fallback text; overrides the derived initials.", control: "text" },
    size: {
      description: "Disc diameter (sm 36 / md 44 / lg 60px).",
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      table: { defaultValue: { summary: "md" } }
    },
    tone: {
      description: "Fallback disc colour.",
      control: "inline-radio",
      options: ["primary", "ink", "surface"],
      table: { defaultValue: { summary: "primary" } }
    },
    ring: { description: "2px primary ring with offset, for emphasis/selection.", control: "boolean", table: { defaultValue: { summary: "false" } } }
  },
  args: { name: "Priya Iyer", size: "md", tone: "primary", ring: false }
} satisfies Meta<typeof Avatar>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Monogram initials disc — the default when no photo is available (leader/host/review cards). */
export const Initials: Story = { args: { name: "Priya Iyer" } };

/** Photo loads and fills the disc via `object-cover`. */
export const Photo: Story = {
  args: {
    name: "Anjali Rao",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&h=160&fit=crop&crop=faces"
  }
};

/** A broken URL silently degrades to the initials fallback. */
export const BrokenImage: Story = {
  args: { name: "Vivek Kumar", src: "https://example.com/does-not-exist.jpg" }
};

/** Emphasis ring for a selected / active identity. */
export const WithRing: Story = { args: { name: "Sneha Menon", ring: true } };

/** Centre-head card size, primary tone. */
export const Leader: Story = { args: { name: "Priya Iyer", size: "lg", tone: "primary" } };

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar name="Anjali Rao" size="sm" />
      <Avatar name="Vivek Kumar" size="md" />
      <Avatar name="Priya Iyer" size="lg" />
    </div>
  )
};

export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar name="Priya Iyer" tone="primary" />
      <Avatar name="Anjali Rao" tone="ink" />
      <Avatar name="Sunshine Montessori" tone="surface" />
    </div>
  )
};

/** Review-card row mock — the composition used on the Sunshine Montessori detail page. */
export const ReviewRow: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex max-w-sm items-center gap-3 rounded-lg border border-line bg-card p-4">
      <Avatar name="Anjali Rao" size="sm" tone="ink" />
      <div className="min-w-0">
        <div className="text-sm font-semibold text-foreground">Anjali R.</div>
        <div className="text-xs text-ink-3">February 2026 · Parent of Nursery, Bengaluru</div>
      </div>
      <span className="ml-auto text-sm text-rating">★★★★★</span>
    </div>
  )
};

export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => {
    const sizes = ["sm", "md", "lg"] as const;
    const tones = ["primary", "ink", "surface"] as const;
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-end gap-6">
          {sizes.map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <span className="font-mono text-[11px] text-ink-3">{s}</span>
              <Avatar name="Priya Iyer" size={s} />
            </div>
          ))}
          <div className="flex flex-col items-center gap-2">
            <span className="font-mono text-[11px] text-ink-3">ring</span>
            <Avatar name="Priya Iyer" ring />
          </div>
        </div>
        <div className="flex items-center gap-6">
          {tones.map((t) => (
            <div key={t} className="flex flex-col items-center gap-2">
              <span className="font-mono text-[11px] text-ink-3">{t}</span>
              <Avatar name="Sunshine Montessori" tone={t} />
            </div>
          ))}
        </div>
      </div>
    );
  }
};
