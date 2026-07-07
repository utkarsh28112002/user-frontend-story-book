import type { Meta, StoryObj } from "@storybook/react";
import { FeeTable, type FeeColumn, type FeeRow } from "@/components/molecules/FeeTable";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/FeeTable.tsx";

/**
 * `FeeTable` is the class-wise fee grid from the preschool detail page (the `.tbl`
 * fees table). It renders a semantic `<table>` with a **sticky header**, **tabular
 * numerals** for ₹ amounts, and a **horizontal-scroll wrapper** so wide breakdowns
 * stay usable on mobile. An optional **highlighted total row** sums the columns.
 *
 * ### Data shape
 * - `columns` — typed `FeeColumn[]` (`key`, `header`, optional `align`, `numeric`).
 * - `rows` — typed `FeeRow[]`; set `highlighted` on a row to render it as the total.
 *
 * ### Conventions
 * - Amounts use the Indian grouping system (₹5,00,000), so keep them pre-formatted strings.
 * - Mark money columns `numeric` for right-aligned tabular figures.
 */

/** Indian-grouping ₹ formatter (e.g. 500000 → ₹5,00,000). */
const inr = (n: number): string => `₹${n.toLocaleString("en-IN")}`;

const classColumns: FeeColumn[] = [
  { key: "cls", header: "Class" },
  { key: "tuition", header: "Annual Tuition", align: "right", numeric: true }
];

const chargesColumns: FeeColumn[] = [
  { key: "cls", header: "Class" },
  { key: "tuition", header: "Annual Tuition", align: "right", numeric: true },
  { key: "other", header: "Other charges", align: "right", numeric: true }
];

const classRows: FeeRow[] = [
  { id: "playgroup", cells: { cls: "Playgroup (2–3 yrs)", tuition: inr(450000) } },
  { id: "nursery", cells: { cls: "Nursery (3–4 yrs)", tuition: inr(500000) } },
  { id: "lkg", cells: { cls: "LKG (4–5 yrs)", tuition: inr(550000) } },
  { id: "ukg", cells: { cls: "UKG (5–6 yrs)", tuition: inr(600000) } }
];

const chargesRows: FeeRow[] = [
  { id: "playgroup", cells: { cls: "Playgroup (2–3 yrs)", tuition: inr(450000), other: inr(35000) } },
  { id: "nursery", cells: { cls: "Nursery (3–4 yrs)", tuition: inr(500000), other: inr(40000) } },
  { id: "lkg", cells: { cls: "LKG (4–5 yrs)", tuition: inr(550000), other: inr(45000) } },
  { id: "ukg", cells: { cls: "UKG (5–6 yrs)", tuition: inr(600000), other: inr(50000) } }
];

const meta = {
  title: "Molecules/FeeTable",
  component: FeeTable,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Class-wise preschool fee table: sticky header, tabular ₹ amounts, horizontal scroll on mobile, optional highlighted total row."
      }
    }
  },
  argTypes: {
    columns: { control: false },
    rows: { control: false },
    caption: { control: "text" }
  },
  args: { columns: chargesColumns, rows: chargesRows },
  decorators: [(S) => <div className="max-w-2xl"><S /></div>]
} satisfies Meta<typeof FeeTable>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** The base class × annual tuition breakdown (Playgroup → UKG). */
export const ClassWiseTuition: Story = {
  args: { columns: classColumns, rows: classRows }
};

/** Tuition plus the per-class "Other charges" column — the detail-page default. */
export const WithOtherCharges: Story = {
  args: { columns: chargesColumns, rows: chargesRows }
};

/** No extra charges — just the tuition ladder, with a caption. */
export const WithoutOtherCharges: Story = {
  args: {
    columns: classColumns,
    rows: classRows,
    caption: "Annual tuition fees for 2026–27 · verified by SuperSchools"
  }
};

/** A highlighted total row summing tuition + other charges across all classes. */
export const WithTotalRow: Story = {
  args: {
    columns: chargesColumns,
    rows: [
      ...chargesRows,
      {
        id: "total",
        highlighted: true,
        cells: { cls: "Total (all classes)", tuition: inr(2100000), other: inr(170000) }
      }
    ]
  }
};

/** Wide variant — many recurring/one-time columns force horizontal scroll on mobile. */
export const ScrollableWide: Story = {
  args: {
    columns: [
      { key: "cls", header: "Class" },
      { key: "tuition", header: "Annual Tuition", align: "right", numeric: true },
      { key: "admission", header: "Admission (one-time)", align: "right", numeric: true },
      { key: "deposit", header: "Security Deposit", align: "right", numeric: true },
      { key: "transport", header: "Transport / yr", align: "right", numeric: true },
      { key: "daycare", header: "Daycare / yr", align: "right", numeric: true },
      { key: "total", header: "First-year Total", align: "right", numeric: true }
    ],
    rows: [
      {
        id: "playgroup",
        cells: {
          cls: "Playgroup (2–3 yrs)",
          tuition: inr(450000),
          admission: inr(50000),
          deposit: inr(25000),
          transport: inr(42000),
          daycare: inr(96000),
          total: inr(663000)
        }
      },
      {
        id: "nursery",
        cells: {
          cls: "Nursery (3–4 yrs)",
          tuition: inr(500000),
          admission: inr(50000),
          deposit: inr(25000),
          transport: inr(42000),
          daycare: inr(96000),
          total: inr(713000)
        }
      },
      {
        id: "lkg",
        cells: {
          cls: "LKG (4–5 yrs)",
          tuition: inr(550000),
          admission: inr(50000),
          deposit: inr(25000),
          transport: inr(42000),
          daycare: inr(96000),
          total: inr(763000)
        }
      },
      {
        id: "ukg",
        cells: {
          cls: "UKG (5–6 yrs)",
          tuition: inr(600000),
          admission: inr(50000),
          deposit: inr(25000),
          transport: inr(42000),
          daycare: inr(96000),
          total: inr(813000)
        }
      }
    ]
  }
};
