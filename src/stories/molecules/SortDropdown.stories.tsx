import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { fn } from "@storybook/test";
import {
  SortDropdown,
  SORT_OPTIONS
} from "@/components/molecules/SortDropdown";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/SortDropdown.tsx";

/**
 * `SortDropdown` is the listing-page result header (`.rhead`): a live result
 * **count** on the left ("42 schools") and a bordered **sort pill** on the right
 * (`.rhead__sort`) that opens a single-select menu of sort orders (`.sortmenu`).
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | count | `role="status"` live region — `{count} {countNoun}`, brand-blue number. |
 * | trigger | Sort pill with `aria-haspopup="menu"` / `aria-expanded`. |
 * | menu | `role="menu"` of `role="menuitemradio"` items, checkmark on active. |
 *
 * ### Usage
 * Fully **controlled** — own the value and pass `value` + `onChange`. The menu
 * dismisses on select, `Escape` and outside-click, returning focus to the pill.
 */
const meta = {
  title: "Molecules/SortDropdown",
  component: SortDropdown,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Listing result-count header + accessible single-select sort menu (.rhead / .rhead__sort). Controlled via value / onChange."
      }
    }
  },
  argTypes: {
    count: { control: { type: "number", min: 0, step: 1 } },
    countNoun: { control: "text" },
    value: { control: false },
    onChange: { control: false },
    options: { control: false }
  },
  args: {
    count: 42,
    countNoun: "schools",
    value: SORT_OPTIONS[0].value,
    onChange: fn()
  }
} satisfies Meta<typeof SortDropdown>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Playground — a controlled harness so the pill actually opens and selects. */
export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <div className="mx-auto max-w-3xl">
        <SortDropdown
          {...args}
          value={value}
          onChange={(next) => {
            args.onChange?.(next);
            setValue(next);
          }}
        />
      </div>
    );
  }
};

/** Interactive — click the pill to open the menu and pick a sort order. */
export const Interactive: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    function Harness() {
      const [value, setValue] = useState(SORT_OPTIONS[0].value);
      return (
        <div className="mx-auto max-w-3xl">
          <SortDropdown count={42} value={value} onChange={setValue} />
        </div>
      );
    }
    return <Harness />;
  }
};

/** Fees sort pre-selected — checkmark and pill label reflect the active order. */
export const FeesLowToHigh: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    function Harness() {
      const [value, setValue] = useState("fees-asc");
      return (
        <div className="mx-auto max-w-3xl">
          <SortDropdown count={128} value={value} onChange={setValue} />
        </div>
      );
    }
    return <Harness />;
  }
};

/** A single result — count reads "1 school" via a custom noun. */
export const SingleResult: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    function Harness() {
      const [value, setValue] = useState(SORT_OPTIONS[1].value);
      return (
        <div className="mx-auto max-w-3xl">
          <SortDropdown count={1} countNoun="school" value={value} onChange={setValue} />
        </div>
      );
    }
    return <Harness />;
  }
};

/** No results — the sort pill still works while the list is empty. */
export const NoResults: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    function Harness() {
      const [value, setValue] = useState(SORT_OPTIONS[0].value);
      return (
        <div className="mx-auto max-w-3xl">
          <SortDropdown count={0} value={value} onChange={setValue} />
        </div>
      );
    }
    return <Harness />;
  }
};

/** In context — mounted above a faux result list, as it appears on the page. */
export const InListingHeader: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    function Harness() {
      const [value, setValue] = useState(SORT_OPTIONS[0].value);
      return (
        <div className="mx-auto max-w-3xl">
          <SortDropdown count={15} value={value} onChange={setValue} />
          <div className="mt-4 flex flex-col gap-3">
            {[
              "Little Scholars Preschool",
              "Sunshine Montessori",
              "Bright Beginnings Play School"
            ].map((name) => (
              <div
                key={name}
                className="rounded-lg border border-line bg-card p-4 text-sm font-semibold text-ink"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      );
    }
    return <Harness />;
  }
};
