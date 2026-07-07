import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Baby, Bus, SlidersHorizontal, UtensilsCrossed, Wallet } from "lucide-react";
import { FilterChip, FilterChipBar } from "@/components/molecules/FilterChip";
import { Button } from "@/components/atoms/Button";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/FilterChip.tsx";

/**
 * `FilterChip` is the interactive facet control on the preschool listing header.
 * It flexes into three shapes from one button: an instant **toggle chip**
 * (`active` / `aria-pressed`), a **dropdown chip** (`hasDropdown` chevron) that
 * opens a facet panel, and the brand **primary** "All filters" chip carrying an
 * aggregate `count`. Wrap a row in `FilterChipBar` for the horizontal scroll strip.
 *
 * ### Product usage
 * - **All filters** → `variant="primary"` + `count` of applied facets
 * - **Program/Age · Budget · Food Arrangement** → `hasDropdown`
 * - **Daycare · Transport** → instant toggles (`onToggle` + `active`)
 * - A **Clear all** action appears only while filters are active.
 *
 * ### Accessibility
 * Real `<button>`s. Toggle chips expose `aria-pressed`; dropdown chips advertise
 * `aria-haspopup`. Never rely on colour alone — labels and counts always show.
 */
const meta = {
  title: "Molecules/FilterChip",
  component: FilterChip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Listing-page filter chip: toggle, dropdown and primary variants with an optional count badge, plus the FilterChipBar scroll strip."
      }
    }
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["default", "primary"],
      table: { defaultValue: { summary: "default" } }
    },
    size: { control: "inline-radio", options: ["sm", "md"] },
    label: { control: "text" },
    count: { control: "number" },
    active: { control: "boolean" },
    hasDropdown: { control: "boolean" },
    disabled: { control: "boolean" },
    icon: { control: false },
    onToggle: { action: "toggle" }
  },
  args: {
    label: "Daycare",
    active: false,
    hasDropdown: false,
    variant: "default",
    size: "md",
    onToggle: fn()
  }
} satisfies Meta<typeof FilterChip>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Instant on/off facet. Click to flip `active` / `aria-pressed`. */
export const ToggleChip: Story = {
  args: { label: "Daycare", icon: <Baby className="h-4 w-4" /> },
  render: (args) => {
    const [active, setActive] = useState(false);
    return (
      <FilterChip
        {...args}
        active={active}
        onToggle={(next) => {
          setActive(next);
          args.onToggle?.(next);
        }}
      />
    );
  }
};

/** Facet-panel opener — the chevron marks it as a dropdown (`aria-haspopup`). */
export const DropdownChip: Story = {
  args: {
    label: "Program/Age",
    hasDropdown: true,
    icon: <Baby className="h-4 w-4" />
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <FilterChip
        {...args}
        active={open}
        onToggle={(next) => {
          setOpen(next);
          args.onToggle?.(next);
        }}
      />
    );
  }
};

/** Active chip carrying a result / applied-facet count badge. */
export const ActiveWithCount: Story = {
  args: {
    label: "Budget",
    hasDropdown: true,
    active: true,
    count: 3,
    icon: <Wallet className="h-4 w-4" />
  },
  parameters: { controls: { disable: true } }
};

/** The brand "All filters" entry point with an aggregate count. */
export const PrimaryAllFilters: Story = {
  args: {
    label: "All filters",
    variant: "primary",
    count: 5,
    icon: <SlidersHorizontal className="h-4 w-4" />
  },
  parameters: { controls: { disable: true } }
};

/** Disabled facet — unavailable for the current locality. */
export const Disabled: Story = {
  args: { label: "Transport", disabled: true, icon: <Bus className="h-4 w-4" /> },
  parameters: { controls: { disable: true } }
};

type ToggleKey = "daycare" | "transport";

/**
 * Full listing-header filter strip: a primary "All filters" chip with the live
 * aggregate count, dropdown facets (Program/Age, Budget, Food Arrangement) and
 * instant toggles (Daycare, Transport). "Clear all" surfaces only once filters
 * are applied.
 */
export const FilterStrip: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => {
    const [toggles, setToggles] = useState<Record<ToggleKey, boolean>>({
      daycare: false,
      transport: false
    });
    const [openFacet, setOpenFacet] = useState<string | null>(null);
    const [budgetCount, setBudgetCount] = useState(0);

    const appliedCount = useMemo(
      () =>
        Number(toggles.daycare) + Number(toggles.transport) + budgetCount,
      [toggles, budgetCount]
    );

    const toggle = (key: ToggleKey) =>
      setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

    const openOnly = (id: string) =>
      setOpenFacet((prev) => (prev === id ? null : id));

    const clearAll = () => {
      setToggles({ daycare: false, transport: false });
      setBudgetCount(0);
      setOpenFacet(null);
    };

    return (
      <div className="w-full max-w-3xl">
        <FilterChipBar aria-label="Preschool filters">
          <FilterChip
            variant="primary"
            label="All filters"
            icon={<SlidersHorizontal className="h-4 w-4" />}
            count={appliedCount || undefined}
            onToggle={() => openOnly("all")}
          />
          <FilterChip
            label="Program/Age"
            hasDropdown
            icon={<Baby className="h-4 w-4" />}
            active={openFacet === "program"}
            onToggle={() => openOnly("program")}
          />
          <FilterChip
            label="Budget"
            hasDropdown
            icon={<Wallet className="h-4 w-4" />}
            count={budgetCount || undefined}
            active={openFacet === "budget" || budgetCount > 0}
            onToggle={() => {
              openOnly("budget");
              setBudgetCount((n) => (n >= 3 ? 0 : n + 1));
            }}
          />
          <FilterChip
            label="Food Arrangement"
            hasDropdown
            icon={<UtensilsCrossed className="h-4 w-4" />}
            active={openFacet === "food"}
            onToggle={() => openOnly("food")}
          />
          <FilterChip
            label="Daycare"
            icon={<Baby className="h-4 w-4" />}
            active={toggles.daycare}
            onToggle={() => toggle("daycare")}
          />
          <FilterChip
            label="Transport"
            icon={<Bus className="h-4 w-4" />}
            active={toggles.transport}
            onToggle={() => toggle("transport")}
          />
          {appliedCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="ml-1 shrink-0"
              onClick={clearAll}
            >
              Clear all
            </Button>
          )}
        </FilterChipBar>
        <p className="text-ink-3 mt-3 text-xs">
          {appliedCount > 0
            ? `${appliedCount} filter${appliedCount > 1 ? "s" : ""} applied`
            : "No filters applied"}
        </p>
      </div>
    );
  }
};
