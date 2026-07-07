import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Plus } from "lucide-react";
import { CompareTray, COMPARE_MAX, type CompareItem } from "@/components/organisms/CompareTray";
import { Button } from "@/components/atoms/Button";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/CompareTray.tsx";

/**
 * `CompareTray` is the sticky bottom bar that drives the shortlist-and-compare flow
 * on the preschool listing page. It shows how many of the three allowed schools are
 * picked, renders each as a removable chip, and offers **Compare** (enabled at ≥ 2)
 * plus a **Clear** shortcut. With nothing selected it renders `null`.
 *
 * ### Anatomy
 * | Slot | Contents |
 * | --- | --- |
 * | Count | `N of 3 selected` live status. |
 * | Chips | One removable chip per school (✕ `IconButton`). |
 * | Hint | `Max 3 reached` once the cap is hit. |
 * | Actions | `Clear` (ghost) + `Compare` (primary, disabled < 2). |
 *
 * ### Accessibility
 * Wrapped in a labelled `role="region"`; the count is a polite `role="status"`. Each
 * remove control and the disabled Compare CTA carry an explanatory `aria-label`.
 *
 * > Stories preview the tray with `position="absolute"` inside a bounded relative
 * > frame; production uses the default `position="fixed"`.
 */
const SCHOOLS: CompareItem[] = [
  { id: "vibgyor-marathahalli", name: "Vibgyor High, Marathahalli" },
  { id: "greenwood-sarjapur", name: "Greenwood High, Sarjapur" },
  { id: "sunshine-koramangala", name: "Sunshine Montessori, Koramangala" },
  { id: "little-elly-indiranagar", name: "Little Elly, Indiranagar" },
  { id: "euro-hsr", name: "EuroKids, HSR Layout" }
];

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-[920px] overflow-hidden rounded-xl border border-line bg-surface-2">
      <div className="grid grid-cols-2 gap-3 p-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-24 rounded-lg border border-line bg-card" />
        ))}
      </div>
      {children}
    </div>
  );
}

const meta = {
  title: "Organisms/CompareTray",
  component: CompareTray,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Sticky bottom compare tray: `N of 3 selected`, removable school chips, Compare (disabled < 2) and Clear."
      }
    }
  },
  argTypes: {
    items: { control: false },
    onRemove: { action: "remove", table: { disable: true } },
    onClear: { action: "clear", table: { disable: true } },
    onCompare: { action: "compare", table: { disable: true } },
    minToCompare: { control: { type: "number", min: 1, max: COMPARE_MAX } },
    position: {
      control: "inline-radio",
      options: ["fixed", "absolute"],
      table: { defaultValue: { summary: "fixed" } }
    }
  },
  args: {
    position: "absolute",
    onRemove: fn(),
    onClear: fn(),
    onCompare: fn()
  }
} satisfies Meta<typeof CompareTray>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Preview each static tray inside a bounded relative frame. */
const framed: Story["decorators"] = [
  (Story) => (
    <Frame>
      <Story />
    </Frame>
  )
];

/** Nothing selected — the tray collapses to `null`, leaving the listing unobstructed. */
export const Empty: Story = {
  args: { items: [] },
  decorators: framed
};

/** One school picked — Compare stays disabled until a second is added. */
export const OneSelected: Story = {
  args: { items: SCHOOLS.slice(0, 1) },
  decorators: framed
};

/** Two schools — the minimum for a comparison, so **Compare** enables. */
export const TwoSelected: Story = {
  args: { items: SCHOOLS.slice(0, 2) },
  decorators: framed
};

/** The cap of three — the `Max 3 reached` hint appears; the listing would disable further adds. */
export const MaxSelected: Story = {
  args: { items: SCHOOLS.slice(0, COMPARE_MAX) },
  decorators: framed
};

/** Live add / remove — the real listing behaviour driven by `useState`. */
export const Interactive: Story = {
  args: { items: [] },
  render: (args) => {
    const [selected, setSelected] = useState<CompareItem[]>([]);
    const selectedIds = new Set(selected.map((s) => s.id));
    const isFull = selected.length >= COMPARE_MAX;

    return (
      <Frame>
        <div className="grid grid-cols-2 gap-3 p-4">
          {SCHOOLS.map((school) => {
            const picked = selectedIds.has(school.id);
            const disabled = !picked && isFull;
            return (
              <div
                key={school.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-line bg-card px-3 py-2"
              >
                <span className="min-w-0 truncate text-sm font-medium text-foreground">
                  {school.name}
                </span>
                <Button
                  variant={picked ? "secondary" : "outline"}
                  size="sm"
                  disabled={disabled}
                  leftIcon={picked ? undefined : <Plus className="h-4 w-4" aria-hidden />}
                  onClick={() =>
                    setSelected((prev) =>
                      picked ? prev.filter((s) => s.id !== school.id) : [...prev, school]
                    )
                  }
                >
                  {picked ? "Added" : "Compare"}
                </Button>
              </div>
            );
          })}
        </div>

        <CompareTray
          {...args}
          items={selected}
          onRemove={(id) => setSelected((prev) => prev.filter((s) => s.id !== id))}
          onClear={() => setSelected([])}
          onCompare={(ids) => args.onCompare(ids)}
        />
      </Frame>
    );
  }
};
