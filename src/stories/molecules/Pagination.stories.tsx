import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { useState } from "react";
import { Pagination } from "@/components/molecules/Pagination";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/Pagination.tsx";

/**
 * `Pagination` navigates paged result sets — the "10 preschools per page" control
 * on Super Schools listing pages. Previous/Next wrap a windowed run of page
 * numbers with ellipsis gaps for long ranges.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Prev / Next | Boundary controls; disabled at the first / last page. |
 * | Page pills | Rounded-full numbers; the active page is filled `primary`. |
 * | Gap (…) | Non-interactive ellipsis where pages are collapsed. |
 *
 * ### When to use
 * Result listings of known length (search results, saved schools). For endless
 * feeds prefer infinite scroll / "Load more" instead.
 *
 * ### Accessibility
 * Wrapped in a labelled `<nav>`; the active pill carries `aria-current="page"`,
 * every control has an `aria-label`, gaps are `aria-hidden`, and focus shows a
 * visible ring. Fully keyboard operable as native buttons.
 */
const meta = {
  title: "Molecules/Pagination",
  component: Pagination,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Controlled results pagination — Prev/Next, windowed page numbers, ellipsis gaps, active state and disabled boundaries, on an accessible `<nav>`."
      }
    }
  },
  argTypes: {
    page: { description: "Current 1-based active page (controlled).", control: { type: "number", min: 1 } },
    totalPages: { description: "Total number of pages.", control: { type: "number", min: 1 } },
    siblingCount: {
      description: "Pages kept either side of the active page before collapsing to a gap.",
      control: { type: "number", min: 0 },
      table: { defaultValue: { summary: "1" } }
    },
    onPageChange: { description: "Fires with the next page number.", action: "pageChange", table: { disable: true } }
  },
  args: { page: 1, totalPages: 8, siblingCount: 1, onPageChange: fn() }
} satisfies Meta<typeof Pagination>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Controlled harness — wires `page` state so the control is interactive. */
function Harness(args: React.ComponentProps<typeof Pagination>) {
  const [page, setPage] = useState(args.page);
  return (
    <Pagination
      {...args}
      page={page}
      onPageChange={(p) => {
        setPage(p);
        args.onPageChange?.(p);
      }}
    />
  );
}

export const Playground: Story = {
  render: (args) => <Harness {...args} />
};

/** Long range from the start — a right-side gap collapses the middle pages. */
export const ManyPages: Story = {
  args: { page: 1, totalPages: 24 },
  render: (args) => <Harness {...args} />
};

/** Active page mid-range — gaps appear on both sides. */
export const MiddlePage: Story = {
  args: { page: 12, totalPages: 24 },
  render: (args) => <Harness {...args} />
};

/** First page — Previous is disabled. */
export const FirstPage: Story = {
  args: { page: 1, totalPages: 8 },
  render: (args) => <Harness {...args} />
};

/** Last page — Next is disabled and a left-side gap is shown. */
export const LastPage: Story = {
  args: { page: 24, totalPages: 24 },
  render: (args) => <Harness {...args} />
};

/** Few pages — every number is shown with no gaps. */
export const FewPages: Story = {
  args: { page: 2, totalPages: 4 },
  render: (args) => <Harness {...args} />
};

/** In context: a listing footer for Sunshine Montessori search results in Bengaluru. */
export const InListingFooter: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    function Demo() {
      const total = 18;
      const perPage = 10;
      const [page, setPage] = useState(3);
      const start = (page - 1) * perPage + 1;
      const end = Math.min(page * perPage, 176);
      return (
        <div className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-5 shadow-ds-sm">
          <div className="mb-4 flex items-baseline justify-between">
            <h3 className="text-base font-bold tracking-[-0.02em] text-foreground">
              Preschools in Bengaluru
            </h3>
            <span className="tabular text-sm text-ink-3">
              Showing {start}&#8211;{end} of 176
            </span>
          </div>
          <p className="mb-5 text-sm text-ink-2">
            Verified &middot; Sunshine Montessori, Little Scholars, Bright Beginnings and
            more &middot; ages 2&#8211;6 &middot; from &#8377;4,500/mo.
          </p>
          <Pagination page={page} totalPages={total} onPageChange={setPage} />
        </div>
      );
    }
    return <Demo />;
  }
};

/** Showcase of the key states stacked together. */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const rows: { label: string; page: number; total: number }[] = [
      { label: "First page (Prev disabled)", page: 1, total: 8 },
      { label: "Few pages, no gaps", page: 2, total: 4 },
      { label: "Start of a long range", page: 1, total: 24 },
      { label: "Mid-range, gaps both sides", page: 12, total: 24 },
      { label: "Last page (Next disabled)", page: 24, total: 24 }
    ];
    return (
      <div className="flex flex-col gap-6">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-col gap-2">
            <span className="font-mono text-[11px] text-muted-foreground">{r.label}</span>
            <Pagination page={r.page} totalPages={r.total} onPageChange={fn()} />
          </div>
        ))}
      </div>
    );
  }
};
