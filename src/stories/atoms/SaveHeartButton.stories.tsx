import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { SaveHeartButton } from "@/components/atoms/SaveHeartButton";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/SaveHeartButton.tsx";

/**
 * `SaveHeartButton` is the **favourite / save-school** toggle atom. An outline heart
 * that fills brand-blue when saved, with a subtle spring **pop** on toggle and an
 * optional saved-count badge.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Heart icon | Outline when unsaved, filled `text-primary` when saved. |
 * | Pop animation | Spring scale on every toggle (framer-motion). |
 * | Count badge | Optional total-saves pill; hidden at `0`. |
 * | Label (pill) | `Save` / `Saved` text for inline utility rows. |
 *
 * ### When to use
 * | Variant | Use for |
 * | --- | --- |
 * | `icon` | Circular heart on the gallery overlay / topbar / cards. |
 * | `pill` | Labelled "Save / Saved" action in a quick-card utility row. |
 *
 * ### Accessibility
 * Native `<button>` with `aria-pressed` reflecting saved state and an `aria-label`
 * on the icon-only variant. Visible `focus-visible` ring; the icon and badge are
 * `aria-hidden`. Fully keyboard operable.
 */
const meta = {
  title: "Atoms/SaveHeartButton",
  component: SaveHeartButton,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Favourite toggle — filled/outline heart, controlled or uncontrolled saved state, aria-pressed, optional count badge, and a subtle pop animation."
      }
    }
  },
  argTypes: {
    variant: {
      description: "Circular icon-only heart, or a labelled ghost pill.",
      control: "inline-radio",
      options: ["icon", "pill"],
      table: { type: { summary: "icon | pill" }, defaultValue: { summary: "icon" } }
    },
    size: {
      description: "Control size (sm 36 / md 40–44 / lg 48px).",
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      table: { type: { summary: "sm | md | lg" }, defaultValue: { summary: "md" } }
    },
    saved: {
      description: "Controlled saved state. Omit for uncontrolled (defaultSaved).",
      control: "boolean",
      table: { type: { summary: "boolean" } }
    },
    defaultSaved: {
      description: "Initial saved state when uncontrolled.",
      control: "boolean",
      table: { type: { summary: "boolean" }, defaultValue: { summary: "false" } }
    },
    count: {
      description: "Optional saved-count badge; hidden when 0/undefined.",
      control: { type: "number", min: 0 },
      table: { type: { summary: "number" } }
    },
    label: { description: "Pill text when unsaved.", control: "text", table: { defaultValue: { summary: "Save" } } },
    savedLabel: { description: "Pill text when saved.", control: "text", table: { defaultValue: { summary: "Saved" } } },
    disabled: { control: "boolean", table: { type: { summary: "boolean" } } },
    onToggle: { action: "toggled", table: { disable: true } }
  },
  args: {
    variant: "icon",
    size: "md",
    defaultSaved: false,
    label: "Save",
    savedLabel: "Saved",
    "aria-label": "Save Sunshine Montessori",
    onToggle: fn()
  }
} satisfies Meta<typeof SaveHeartButton>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Default circular heart, unsaved. */
export const Unsaved: Story = { args: { defaultSaved: false } };

/** Filled brand-blue heart, saved. */
export const Saved: Story = { args: { defaultSaved: true } };

/** Icon heart with a total-saves count badge. */
export const WithCount: Story = { args: { defaultSaved: true, count: 128 } };

/** Labelled "Save / Saved" pill for the mobile quick-card utility row. */
export const PillVariant: Story = {
  args: { variant: "pill", defaultSaved: false, "aria-label": undefined }
};

export const PillSaved: Story = {
  args: { variant: "pill", defaultSaved: true, "aria-label": undefined }
};

export const Disabled: Story = { args: { disabled: true, defaultSaved: false } };

/** Fully controlled — parent owns the saved state and the count reacts to it. */
export const Controlled: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => {
    const [saved, setSaved] = useState(false);
    return (
      <div className="flex flex-col items-center gap-3">
        <SaveHeartButton
          {...args}
          saved={saved}
          count={saved ? 43 : 42}
          onToggle={(next) => setSaved(next)}
          aria-label="Save Little Scholars Preschool"
        />
        <p className="text-sm text-ink-3">
          {saved ? "Saved to your shortlist" : "Tap the heart to save"}
        </p>
      </div>
    );
  }
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-5">
      <SaveHeartButton size="sm" defaultSaved aria-label="Save (small)" onToggle={fn()} />
      <SaveHeartButton size="md" defaultSaved aria-label="Save (medium)" onToggle={fn()} />
      <SaveHeartButton size="lg" defaultSaved aria-label="Save (large)" onToggle={fn()} />
    </div>
  )
};

/** Every variant and state on realistic Super Schools preschool actions. */
export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">icon · unsaved</span>
          <SaveHeartButton aria-label="Save Sunshine Montessori" onToggle={fn()} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">icon · saved</span>
          <SaveHeartButton defaultSaved aria-label="Save Sunshine Montessori" onToggle={fn()} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">icon · count</span>
          <SaveHeartButton defaultSaved count={128} aria-label="Save Sunshine Montessori" onToggle={fn()} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">icon · disabled</span>
          <SaveHeartButton disabled aria-label="Save unavailable" onToggle={fn()} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">pill · save</span>
          <SaveHeartButton variant="pill" onToggle={fn()} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">pill · saved</span>
          <SaveHeartButton variant="pill" defaultSaved onToggle={fn()} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">pill · count</span>
          <SaveHeartButton variant="pill" defaultSaved count={128} onToggle={fn()} />
        </div>
      </div>
    </div>
  )
};
