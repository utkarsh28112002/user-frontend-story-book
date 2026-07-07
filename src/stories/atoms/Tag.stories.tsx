import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { MapPin, Sparkles } from "lucide-react";
import { Tag } from "@/components/atoms/Tag";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/atoms/Tag.tsx";

/**
 * `Tag` is the interactive filter / category **chip** used across listing pages —
 * the program filter rail (Playgroup, Nursery, Montessori, Day Care) and the
 * "applied filters" row. It is a real `<button>`, so it toggles and is keyboard
 * operable, unlike the decorative `Badge`.
 *
 * ### Anatomy
 * `[ optional icon ] label [ optional ✕ ]` on a `rounded-full` pill (12–13px).
 *
 * ### States
 * | State | Look | Use |
 * | --- | --- | --- |
 * | `default` | white pill, grey border | An available, unselected filter. |
 * | `selected` | brand `#284CA5` fill | The active / applied filter. |
 * | `removable` | trailing ✕ | An applied filter the user can clear. |
 *
 * ### Accessibility
 * Native `<button>` with `aria-pressed` reflecting `selected` and a visible
 * `focus-visible` ring. The ✕ is a labelled inner control (`Remove {label}`) that
 * stops propagation so removing never also toggles the chip.
 */
const meta = {
  title: "Atoms/Tag",
  component: Tag,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Interactive filter/category chip — default / selected (brand) / removable (✕), on a native accessible `<button>` with `aria-pressed`."
      }
    }
  },
  argTypes: {
    selected: { description: "Selected (brand-filled) state; sets `aria-pressed`.", control: "boolean", table: { defaultValue: { summary: "false" } } },
    size: { description: "Height/padding scale (sm 28 / md 32px).", control: "inline-radio", options: ["sm", "md"], table: { defaultValue: { summary: "md" } } },
    removable: { description: "Show trailing ✕ that fires `onRemove`.", control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
    icon: { control: false },
    onClick: { action: "toggled", table: { disable: true } },
    onRemove: { action: "removed", table: { disable: true } }
  },
  args: { children: "Montessori", selected: false, size: "md", onClick: fn(), onRemove: fn() }
} satisfies Meta<typeof Tag>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Default: Story = { args: { selected: false, children: "Playgroup" } };
export const Selected: Story = { args: { selected: true, children: "Montessori" } };
export const Removable: Story = { args: { selected: true, removable: true, children: "Nursery" } };
export const WithIcon: Story = { args: { children: "Bengaluru", icon: <MapPin className="h-3.5 w-3.5" /> } };
export const Disabled: Story = { args: { disabled: true, children: "Boarding" } };

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-3">
      <Tag size="sm">Small</Tag>
      <Tag size="md">Medium</Tag>
    </div>
  )
};

/** The listing filter rail — single-select category chips wired to real state. */
export const FilterRail: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const options = ["All", "Playgroup", "Nursery", "Montessori", "Day Care", "Ages 2-6"];
    const [active, setActive] = useState("Montessori");
    return (
      <div className="flex max-w-md flex-wrap items-center gap-2">
        {options.map((o) => (
          <Tag
            key={o}
            selected={active === o}
            icon={o === "All" ? <Sparkles className="h-3.5 w-3.5" /> : undefined}
            onClick={() => setActive(o)}
          >
            {o}
          </Tag>
        ))}
      </div>
    );
  }
};

/** Applied-filters row — removable chips that clear individually. */
export const AppliedFilters: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [filters, setFilters] = useState([
      "Montessori",
      "Bengaluru",
      "Verified",
      "Under Rs 8,000/mo"
    ]);
    return (
      <div className="flex max-w-md flex-wrap items-center gap-2">
        {filters.length === 0 && <span className="text-sm text-ink-3">No filters applied</span>}
        {filters.map((f) => (
          <Tag
            key={f}
            selected
            removable
            onRemove={() => setFilters((prev) => prev.filter((x) => x !== f))}
          >
            {f}
          </Tag>
        ))}
      </div>
    );
  }
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-2">
        <span className="w-20 font-mono text-[11px] text-muted-foreground">default</span>
        <Tag>Playgroup</Tag>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-20 font-mono text-[11px] text-muted-foreground">selected</span>
        <Tag selected>Montessori</Tag>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-20 font-mono text-[11px] text-muted-foreground">removable</span>
        <Tag selected removable>Nursery</Tag>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-20 font-mono text-[11px] text-muted-foreground">icon</span>
        <Tag icon={<MapPin className="h-3.5 w-3.5" />}>Pune</Tag>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-20 font-mono text-[11px] text-muted-foreground">disabled</span>
        <Tag disabled>Boarding</Tag>
      </div>
    </div>
  )
};
