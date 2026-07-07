import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ProfileIntegrityPanel } from "@/components/organisms/ProfileIntegrityPanel";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/ProfileIntegrityPanel.tsx";

/**
 * `ProfileIntegrityPanel` is the 4-cell data-transparency grid from the school
 * detail page. It tells a parent where the profile's data came from, how fresh it
 * is, what the page covers, and what to double-check before deciding.
 *
 * ### States (provenance)
 * - **Unclaimed** — compiled from public sources, nothing editor-checked (amber cue)
 * - **Claimed** — school-provided, not yet editor-checked (brand-blue cue)
 * - **Verified** — school-confirmed + editor-checked (teal / success cue)
 *
 * ### Accessibility
 * Renders a labelled `<section>`. Colour is never the only signal — every cell keeps
 * an uppercase label plus a text value, so meaning survives for colour-blind and
 * screen-reader users.
 */
const meta = {
  title: "Organisms/ProfileIntegrityPanel",
  component: ProfileIntegrityPanel,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "4-cell data-provenance grid for a school profile, with unclaimed / claimed / verified states that change copy and accent."
      }
    }
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["unclaimed", "claimed", "verified"],
      table: { defaultValue: { summary: "unclaimed" } }
    },
    columns: {
      control: "inline-radio",
      options: [4, 2],
      table: { defaultValue: { summary: "4" } }
    },
    cells: { control: false }
  },
  args: { state: "unclaimed", columns: 4, onClick: fn() }
} satisfies Meta<typeof ProfileIntegrityPanel>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Compiled from public sources — nothing editor-checked yet. */
export const Unclaimed: Story = { args: { state: "unclaimed" } };

/** School-provided details, awaiting an editor check. */
export const Claimed: Story = { args: { state: "claimed" } };

/** School-confirmed and editor-checked — the highest trust level. */
export const Verified: Story = { args: { state: "verified" } };

/** All three provenance states stacked, as they progress through the trust ladder. */
export const AllStates: Story = {
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 p-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold text-ink-2">Unclaimed</p>
        <ProfileIntegrityPanel state="unclaimed" onClick={fn()} />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold text-ink-2">Claimed</p>
        <ProfileIntegrityPanel state="claimed" onClick={fn()} />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold text-ink-2">Verified</p>
        <ProfileIntegrityPanel state="verified" onClick={fn()} />
      </div>
    </div>
  )
};
