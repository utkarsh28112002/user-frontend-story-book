import { forwardRef, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * FeeTable — the class-wise fee grid used on the preschool detail page (the `.tbl`
 * fees table: class × annual tuition × other charges). Renders a semantic <table>
 * with a sticky header, tabular numerals for ₹ amounts, and a horizontal-scroll
 * wrapper so wide fee breakdowns stay readable on mobile. Supports an optional
 * highlighted total row.
 */

export type FeeColumnAlign = "left" | "right";

export interface FeeColumn {
  /** Stable key that maps to a value in each row's `cells`. */
  key: string;
  /** Column heading text. */
  header: string;
  /** Text alignment for the header and body cells (default: "left"). */
  align?: FeeColumnAlign;
  /**
   * When true, cells in this column render with tabular numerals so ₹ amounts
   * align vertically (e.g. ₹5,00,000). Use for money / numeric columns.
   */
  numeric?: boolean;
}

export interface FeeRow {
  /** Unique row id. */
  id: string;
  /** Cell content keyed by column `key`. Missing keys render as an em dash. */
  cells: Record<string, ReactNode>;
  /** Renders the row with the highlighted total-row styling. */
  highlighted?: boolean;
}

export interface FeeTableProps extends HTMLAttributes<HTMLDivElement> {
  /** Typed column definitions, left to right. */
  columns: FeeColumn[];
  /** Typed row data. Set `highlighted` on a row to mark it as the total. */
  rows: FeeRow[];
  /** Optional accessible caption describing the table. */
  caption?: ReactNode;
}

const alignClass: Record<FeeColumnAlign, string> = {
  left: "text-left",
  right: "text-right"
};

export const FeeTable = forwardRef<HTMLDivElement, FeeTableProps>(function FeeTable(
  { className, columns, rows, caption, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "w-full overflow-x-auto rounded-lg border border-line",
        "[-webkit-overflow-scrolling:touch]",
        className
      )}
      {...props}
    >
      <table className="w-full border-separate border-spacing-0 whitespace-nowrap">
        {caption ? (
          <caption className="px-4 pt-3 pb-1 text-left text-xs text-ink-3">{caption}</caption>
        ) : null}
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  "sticky top-0 z-10 bg-surface-2 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.05em] text-ink-3",
                  "border-b border-line",
                  alignClass[col.align ?? "left"]
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className={cn(row.highlighted && "bg-surface-2 font-bold text-ink")}
            >
              {columns.map((col, colIndex) => {
                const value = row.cells[col.key];
                const isFirstCol = colIndex === 0;
                return (
                  <td
                    key={col.key}
                    className={cn(
                      "border-t border-line px-4 py-3 text-[13.5px] text-ink-2",
                      alignClass[col.align ?? "left"],
                      col.numeric && "tabular",
                      col.numeric && !row.highlighted && "font-bold text-ink",
                      isFirstCol && !row.highlighted && "text-ink",
                      row.highlighted && "text-ink"
                    )}
                  >
                    {value ?? "—"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
