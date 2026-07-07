import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton } from "@/components/atoms/Skeleton";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Skeleton.tsx";

/**
 * `Skeleton` is the loading-placeholder atom. It renders a muted `bg-surface-2`
 * block that gently pulses (`motion-safe:animate-pulse`, so it stays still under
 * *prefers-reduced-motion*) while real content — preschool cards, the detail hero,
 * gallery tiles, stat rows — is fetching.
 *
 * ### Anatomy
 * | Preset | Shape | Use for |
 * | --- | --- | --- |
 * | `text` | 1em line, `rounded` | Headings, paragraphs, labels. |
 * | `circle` | `rounded-full` | Avatars, school logos, icon chips. |
 * | `rect` | `rounded-lg` | Images, cards, map tiles, buttons. |
 *
 * ### When to use
 * Prefer skeletons over spinners when you know the shape of the incoming content —
 * they reduce perceived latency and layout shift. Use a spinner only for
 * indeterminate, shapeless waits.
 *
 * ### Accessibility
 * Each block is `role="status"` and `aria-hidden` so screen readers announce the
 * loading region without reading the decorative placeholders. Animation is gated on
 * `motion-safe`, so it disappears for users who ask for reduced motion.
 */
const meta = {
  title: "Atoms/Skeleton",
  component: Skeleton,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Loading placeholder — `bg-surface-2` + `motion-safe:animate-pulse`, with text / circle / rect presets sized via `width`/`height` or Tailwind classes."
      }
    }
  },
  argTypes: {
    variant: {
      description: "Shape preset.",
      control: "inline-radio",
      options: ["text", "circle", "rect"],
      table: { type: { summary: "text | circle | rect" }, defaultValue: { summary: "rect" } }
    },
    width: {
      description: "Width — number (px) or CSS length.",
      control: "text",
      table: { type: { summary: "number | string" } }
    },
    height: {
      description: "Height — number (px) or CSS length (also sets width for `circle`).",
      control: "text",
      table: { type: { summary: "number | string" } }
    },
    className: { control: false },
    children: { control: false }
  },
  args: { variant: "rect", width: 240, height: 120 }
} satisfies Meta<typeof Skeleton>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Text: Story = { args: { variant: "text", width: 220, height: undefined } };

export const Circle: Story = { args: { variant: "circle", width: 56, height: 56 } };

export const Rect: Story = { args: { variant: "rect", width: 280, height: 160 } };

/** A multi-line paragraph block — last line shortened, as real copy usually is. */
export const TextBlock: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-72 flex-col gap-2">
      <Skeleton variant="text" />
      <Skeleton variant="text" />
      <Skeleton variant="text" className="w-3/5" />
    </div>
  )
};

/** All three presets side by side. */
export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-start gap-2">
        <span className="font-mono text-[11px] text-ink-3">text</span>
        <Skeleton variant="text" width={160} />
      </div>
      <div className="flex flex-col items-start gap-2">
        <span className="font-mono text-[11px] text-ink-3">circle</span>
        <Skeleton variant="circle" width={56} height={56} />
      </div>
      <div className="flex flex-col items-start gap-2">
        <span className="font-mono text-[11px] text-ink-3">rect</span>
        <Skeleton variant="rect" width={200} height={120} />
      </div>
    </div>
  )
};

/**
 * Realistic composition — a **preschool listing card** in its loading state:
 * cover image, school logo, name, locality and a fee line.
 */
export const PreschoolCard: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="w-80 rounded-xl border border-line bg-card p-4 shadow-ds-sm">
      <Skeleton variant="rect" height={160} className="w-full" />
      <div className="mt-4 flex items-center gap-3">
        <Skeleton variant="circle" width={48} height={48} />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton variant="text" width="70%" />
          <Skeleton variant="text" width="45%" />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <Skeleton variant="text" width="90%" />
        <Skeleton variant="text" width="60%" />
      </div>
      <Skeleton variant="rect" height={44} className="mt-4 w-full" />
    </div>
  )
};
