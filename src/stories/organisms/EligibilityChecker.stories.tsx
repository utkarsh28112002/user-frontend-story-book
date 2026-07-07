import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { fn } from "@storybook/test";
import {
  EligibilityChecker,
  DEFAULT_GRADE_BANDS,
  type EligibilityResult
} from "@/components/organisms/EligibilityChecker";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/EligibilityChecker.tsx";

/**
 * `EligibilityChecker` turns a child's **date of birth** into a recommended
 * preschool grade band — **Playgroup → Nursery → LKG → UKG** — for a given
 * academic session. It computes the child's age as on the session cut-off, shows
 * a live age read-out, and highlights the matching band on a four-step ladder.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Header | Icon badge + title + one-line prompt (optionally names the school). |
 * | Cut-off strip | Reminds the parent that age is measured as on a fixed date. |
 * | DOB field | Native `<input type="date">` (via the `Input` atom) capped at the cut-off. |
 * | Age callout | Amber "read" panel echoing the computed age and the verdict. |
 * | Band ladder | The four bands; the matched one gets a check, accent fill and a `Recommended` badge. |
 *
 * ### When to use
 * On admissions / getting-ready pages where a parent needs to know which class
 * their child qualifies for before enquiring or booking a visit.
 *
 * ### Accessibility
 * The DOB field carries a real `<label>`; an out-of-range date raises a
 * `role="alert"` error. Results render in an `aria-live="polite"` region, and the
 * matched band is marked `aria-current`. All decorative icons are `aria-hidden`.
 */
const meta = {
  title: "Organisms/EligibilityChecker",
  component: EligibilityChecker,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Date-of-birth → recommended preschool grade band (Playgroup/Nursery/LKG/UKG), with a live age read-out and a highlighted match on a four-step ladder."
      }
    }
  },
  argTypes: {
    sessionStartDate: {
      description: "Age cut-off (ISO YYYY-MM-DD). Defaults to 1 June of the upcoming session.",
      control: "text",
      table: { type: { summary: "string" }, defaultValue: { summary: "1 June (upcoming)" } }
    },
    sessionLabel: {
      description: "Session label shown beside the cut-off (e.g. \"2026–27\").",
      control: "text",
      table: { type: { summary: "string" } }
    },
    schoolName: {
      description: "School name shown in the prompt.",
      control: "text",
      table: { type: { summary: "string" } }
    },
    bands: {
      description: "Grade bands to test against (age windows in months).",
      control: false,
      table: { type: { summary: "GradeBand[]" }, defaultValue: { summary: "DEFAULT_GRADE_BANDS" } }
    },
    onResult: {
      description: "Fires with the computed result (or null when cleared/invalid).",
      table: { disable: true }
    },
    className: { control: false, table: { disable: true } }
  },
  args: {
    sessionStartDate: "2026-06-01",
    sessionLabel: "2026–27",
    schoolName: "Sunshine Montessori, Bengaluru",
    onResult: fn()
  }
} satisfies Meta<typeof EligibilityChecker>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Empty starting state — enter a DOB to see the recommendation. */
export const Playground: Story = {};

/** No school named — the generic admissions-tool framing. */
export const Standalone: Story = {
  args: { schoolName: undefined, sessionLabel: undefined }
};

/** Uses the default cut-off (1 June of the upcoming session) instead of a fixed date. */
export const DefaultCutoff: Story = {
  args: { sessionStartDate: undefined, schoolName: "Little Scholars Preschool, Pune" }
};

/**
 * A custom band ladder — a school that only runs Nursery through UKG (no
 * Playgroup), demonstrating that the bands are fully configurable.
 */
export const CustomBands: Story = {
  args: {
    schoolName: "Green Valley Kindergarten, Pune",
    bands: DEFAULT_GRADE_BANDS.filter((b) => b.id !== "playgroup")
  }
};

/**
 * Pre-filled demo — a child born 12 Mar 2022 is **4 yrs 2 mo** on 1 Jun 2026, so
 * **LKG** lights up. (Interactive; change the date to recompute.)
 */
export const MatchedLKG: Story = {
  render: (args) => {
    function Harness() {
      const [dob, setDob] = useState("2022-03-12");
      return (
        <div className="max-w-xl space-y-3">
          <label className="flex items-center gap-2 text-[13px] font-semibold text-ink-2">
            Demo DOB
            <input
              type="date"
              value={dob}
              max={String(args.sessionStartDate)}
              onChange={(e) => setDob(e.target.value)}
              className="h-9 rounded-md border border-input px-2 text-sm"
            />
          </label>
          {/* key forces the checker to re-seed its internal DOB for the demo */}
          <EligibilityChecker key={dob} {...args} />
          <p className="text-[12px] text-ink-4">
            Tip: the card above starts empty — type <span className="tabular">{dob}</span> into its date
            field to see the match, or use the Live Harness story for a fully wired read-out.
          </p>
        </div>
      );
    }
    return <Harness />;
  }
};

/**
 * Fully wired harness — the DOB lives in parent state and the `onResult`
 * callback drives a live summary line, mirroring how a real admissions page
 * would consume the result.
 */
export const LiveHarness: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    function Harness() {
      const [result, setResult] = useState<EligibilityResult | null>(null);
      return (
        <div className="max-w-xl space-y-4">
          <EligibilityChecker
            sessionStartDate="2026-06-01"
            sessionLabel="2026–27"
            schoolName="Sunshine Montessori, Bengaluru"
            onResult={setResult}
          />
          <div className="rounded-lg border border-line bg-surface-2 px-4 py-3 text-[13px] text-ink-2">
            {result ? (
              result.band ? (
                <>
                  Parsed result → <span className="font-bold text-primary">{result.band.name}</span> ·{" "}
                  <span className="tabular">{result.years} yr {result.months} mo</span> at the cut-off.
                </>
              ) : (
                <>
                  Parsed result → no band matched ({result.fit === "young" ? "too young" : "beyond preschool"}) ·{" "}
                  <span className="tabular">{result.years} yr {result.months} mo</span>.
                </>
              )
            ) : (
              <>Enter a date of birth above — the parsed result will appear here.</>
            )}
          </div>
        </div>
      );
    }
    return <Harness />;
  }
};

/** All four bands with the age windows the checker maps against. */
export const BandReference: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="max-w-md space-y-2">
      {DEFAULT_GRADE_BANDS.map((b) => (
        <div
          key={b.id}
          className="flex items-center justify-between rounded-lg border border-line bg-card px-4 py-3"
        >
          <div>
            <span className="text-[15px] font-bold text-foreground">{b.name}</span>
            <p className="mt-0.5 text-[12.5px] text-ink-3">{b.blurb}</p>
          </div>
          <span className="tabular whitespace-nowrap text-[13px] font-semibold text-ink-2">
            {b.minMonths / 12}–{b.maxMonths / 12} yrs
          </span>
        </div>
      ))}
    </div>
  )
};
