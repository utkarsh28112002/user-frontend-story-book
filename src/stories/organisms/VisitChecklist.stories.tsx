import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { fn } from "@storybook/test";
import {
  VisitChecklist,
  DEFAULT_CHECKLIST,
  DEFAULT_FOCUS_PACKS
} from "@/components/organisms/VisitChecklist";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/VisitChecklist.tsx";

/**
 * `VisitChecklist` lets a parent **build their own preschool visit checklist**.
 * Questions are grouped into emoji-tagged categories (Safety, Fees, Teachers,
 * Food, Routine …); each is a selectable rationale card that also explains *why
 * the question matters*. A live summary rail counts what's picked, a progress bar
 * tracks coverage, and the finished list can be copied to the clipboard or printed
 * to take on every school visit. Selections persist to `localStorage`.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Quick-start strip | One-tap **focus packs** (Essentials, Safety-first, Working-parent…) that swap the whole selection. |
 * | Category cards | Collapsible accordion sections; each shows a `count / total` badge and a **Select-all** toggle. |
 * | Question rows | A `Checkbox` + question + rationale; the card turns teal when picked. |
 * | Add-your-own | Free-text field to append custom questions (persisted, removable). |
 * | Summary rail | Live total, `Progress` coverage bar, per-topic `Badge` chips, and **Copy / Print** exports. |
 *
 * ### When to use
 * On parent-guide / getting-ready pages where families prepare before touring a
 * preschool and want a consistent checklist to compare schools honestly.
 *
 * ### Accessibility
 * Categories are a keyboard-operable Radix accordion; each question is a real
 * `Checkbox` with an associated `<label>`. The summary rail is an `aria-live`
 * region, export feedback is announced via `role="status"`, and every decorative
 * emoji / icon is `aria-hidden`.
 */
const meta = {
  title: "Organisms/VisitChecklist",
  component: VisitChecklist,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Build-your-own preschool visit checklist: selectable rationale cards grouped by category, per-category count badges + Select-all, a live summary rail with a coverage Progress bar, custom questions, and copy / print export — persisted to localStorage."
      }
    }
  },
  argTypes: {
    categories: {
      description: "Question bank to render, grouped by category.",
      control: false,
      table: { type: { summary: "ChecklistCategory[]" }, defaultValue: { summary: "DEFAULT_CHECKLIST" } }
    },
    focusPacks: {
      description: "One-tap presets shown in the Quick-start strip.",
      control: false,
      table: { type: { summary: "FocusPack[]" }, defaultValue: { summary: "DEFAULT_FOCUS_PACKS" } }
    },
    schoolName: {
      description: "School the checklist is being built for (shown in header + export).",
      control: "text",
      table: { type: { summary: "string" } }
    },
    storageKey: {
      description: "localStorage key used for persistence.",
      control: "text",
      table: { type: { summary: "string" }, defaultValue: { summary: "ss_visit_checklist_v1" } }
    },
    persist: {
      description: "Persist selections to localStorage (SSR-guarded).",
      control: "boolean",
      table: { type: { summary: "boolean" }, defaultValue: { summary: "true" } }
    },
    showFocusPacks: {
      description: "Show the Quick-start focus-pack strip.",
      control: "boolean",
      table: { type: { summary: "boolean" }, defaultValue: { summary: "true" } }
    },
    allowCustom: {
      description: "Allow parents to add their own custom questions.",
      control: "boolean",
      table: { type: { summary: "boolean" }, defaultValue: { summary: "true" } }
    },
    defaultSelectedIds: {
      description: "Selection to use on first load when nothing is stored (defaults to all recommended).",
      control: false,
      table: { type: { summary: "string[]" } }
    },
    onChange: {
      description: "Fires with the ordered list of selected ids on every change.",
      table: { disable: true }
    },
    className: { control: false, table: { disable: true } }
  },
  args: {
    schoolName: "Sunshine Montessori, Bengaluru",
    storageKey: "sb_visit_checklist_playground",
    persist: true,
    showFocusPacks: true,
    allowCustom: true,
    onChange: fn()
  }
} satisfies Meta<typeof VisitChecklist>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** The full builder — recommended questions start selected; try the focus packs. */
export const Playground: Story = {};

/**
 * A cleaner reading experience with the Quick-start strip hidden — the checklist
 * embedded lower on a parent-guide page where the presets aren't needed.
 */
export const WithoutFocusPacks: Story = {
  args: {
    showFocusPacks: false,
    storageKey: "sb_visit_checklist_nopacks",
    schoolName: "Little Scholars Preschool, Pune"
  }
};

/** Locked-down variant: no custom questions and persistence off (pure in-memory demo). */
export const CoreOnly: Story = {
  args: {
    allowCustom: false,
    persist: false,
    storageKey: "sb_visit_checklist_core",
    schoolName: "Green Valley Kindergarten, Pune"
  }
};

/**
 * Empty starting state — nothing pre-selected, so the summary rail shows its empty
 * state and the export buttons are disabled until questions are picked.
 */
export const EmptyStart: Story = {
  args: {
    defaultSelectedIds: [],
    persist: false,
    storageKey: "sb_visit_checklist_empty"
  }
};

/**
 * Safety-focused starting selection — only the Safety & security questions are
 * pre-picked, demonstrating a `defaultSelectedIds` seed.
 */
export const SafetyFocus: Story = {
  args: {
    persist: false,
    storageKey: "sb_visit_checklist_safety",
    defaultSelectedIds: DEFAULT_CHECKLIST.find((c) => c.id === "saf")?.items.map((i) => i.id) ?? []
  }
};

/**
 * A compact custom bank — a school that only surfaces three focus areas, showing
 * that both the `categories` and `focusPacks` are fully configurable.
 */
export const CustomBank: Story = {
  args: {
    persist: false,
    storageKey: "sb_visit_checklist_custom",
    schoolName: "Tiny Tots Play School, Mumbai",
    categories: DEFAULT_CHECKLIST.filter((c) => ["saf", "fee", "foo"].includes(c.id)),
    focusPacks: DEFAULT_FOCUS_PACKS.filter((p) => ["essentials", "all", "clear"].includes(p.id))
  }
};

/**
 * Fully wired harness — the ordered selection lives in parent state via `onChange`,
 * mirroring how a real page would read the result to, say, gate a "Book a visit"
 * CTA on the number of questions chosen.
 */
export const LiveHarness: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    function Harness() {
      const [ids, setIds] = useState<string[]>([]);
      return (
        <div className="space-y-4">
          <VisitChecklist
            schoolName="Sunshine Montessori, Bengaluru"
            storageKey="sb_visit_checklist_harness"
            persist={false}
            onChange={setIds}
          />
          <div className="rounded-lg border border-line bg-surface-2 px-4 py-3 text-[13px] text-ink-2">
            {ids.length ? (
              <>
                Parent state → <span className="tabular font-bold text-primary">{ids.length}</span> question
                {ids.length === 1 ? "" : "s"} selected.{" "}
                <span className="text-ink-3">First id:</span>{" "}
                <span className="tabular font-mono">{ids[0]}</span>
              </>
            ) : (
              <>Select some questions above — the parsed selection appears here.</>
            )}
          </div>
        </div>
      );
    }
    return <Harness />;
  }
};
