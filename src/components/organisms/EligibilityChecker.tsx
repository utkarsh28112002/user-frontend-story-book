import { useId, useMemo, useState, type ReactNode } from "react";
import { CalendarDays, Check, GraduationCap, Info, RotateCcw, Sparkles } from "lucide-react";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { cn } from "@/lib/utils";

/**
 * EligibilityChecker — a parent-facing organism that turns a child's date of
 * birth into a recommended preschool grade band (Playgroup → Nursery → LKG →
 * UKG) for a given academic session. It reproduces the "getting-ready" prep-tool
 * pattern from the Super Schools reference pages as clean React + Tailwind:
 * a bordered card, an age read-out callout, and a highlighted match among the
 * four bands.
 */

/** A single grade band and its accepted age window at the session start. */
export interface GradeBand {
  /** Stable id (e.g. `"lkg"`). */
  id: string;
  /** Display name (e.g. `"LKG"`). */
  name: string;
  /** One-line description of the band. */
  blurb: string;
  /** Minimum age in whole months at the session start (inclusive). */
  minMonths: number;
  /** Maximum age in whole months at the session start (exclusive). */
  maxMonths: number;
}

/** The default Indian-preschool ladder, keyed to age at session start. */
export const DEFAULT_GRADE_BANDS: GradeBand[] = [
  { id: "playgroup", name: "Playgroup", blurb: "First steps away from home — play-led settling in.", minMonths: 24, maxMonths: 36 },
  { id: "nursery", name: "Nursery", blurb: "Pre-primary foundations, routines and early social skills.", minMonths: 36, maxMonths: 48 },
  { id: "lkg", name: "LKG", blurb: "Lower kindergarten — pre-reading, numbers and phonics.", minMonths: 48, maxMonths: 60 },
  { id: "ukg", name: "UKG", blurb: "Upper kindergarten — school-readiness before Grade 1.", minMonths: 60, maxMonths: 72 }
];

/** Outcome of a completed eligibility check. */
export interface EligibilityResult {
  /** Whole months of age at the session start. */
  ageMonths: number;
  /** Whole years component of the age. */
  years: number;
  /** Remaining months after whole years. */
  months: number;
  /** The matched band, or `null` when the child falls outside every band. */
  band: GradeBand | null;
  /** `young` = below the youngest band, `old` = above the oldest, `ok` = matched. */
  fit: "young" | "ok" | "old";
}

export interface EligibilityCheckerProps {
  /**
   * Academic-session start date (the age cut-off) as an ISO `YYYY-MM-DD` string.
   * Defaults to 1 June of the upcoming session.
   */
  sessionStartDate?: string;
  /** Grade bands to test against. Defaults to {@link DEFAULT_GRADE_BANDS}. */
  bands?: GradeBand[];
  /** School name shown in the heading (e.g. "Sunshine Montessori"). */
  schoolName?: string;
  /** Session label shown beside the cut-off (e.g. "2026–27"). */
  sessionLabel?: string;
  /** Fired whenever the computed result changes (`null` when input is cleared/invalid). */
  onResult?: (result: EligibilityResult | null) => void;
  className?: string;
}

/** Whole months between two dates, decremented when the day-of-month hasn't been reached. */
function monthsBetween(from: Date, to: Date): number {
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) months -= 1;
  return months;
}

/** Default cut-off: 1 June of the session that hasn't started yet. */
function defaultSessionStart(today = new Date()): string {
  const year = today.getMonth() > 5 ? today.getFullYear() + 1 : today.getFullYear();
  return `${year}-06-01`;
}

function computeResult(dob: string, sessionStart: string, bands: GradeBand[]): EligibilityResult | null {
  if (!dob) return null;
  const born = new Date(dob);
  const start = new Date(sessionStart);
  if (Number.isNaN(born.getTime()) || Number.isNaN(start.getTime())) return null;
  if (born >= start) return null; // born on/after the session start — not a valid check

  const ageMonths = monthsBetween(born, start);
  const years = Math.floor(ageMonths / 12);
  const months = ageMonths % 12;

  const sorted = [...bands].sort((a, b) => a.minMonths - b.minMonths);
  const band = sorted.find((b) => ageMonths >= b.minMonths && ageMonths < b.maxMonths) ?? null;

  let fit: EligibilityResult["fit"] = "ok";
  if (!band) {
    const youngest = sorted[0];
    fit = youngest && ageMonths < youngest.minMonths ? "young" : "old";
  }

  return { ageMonths, years, months, band, fit };
}

function formatAge(years: number, months: number): string {
  const y = years > 0 ? `${years} yr${years === 1 ? "" : "s"}` : "";
  const m = months > 0 ? `${months} mo` : "";
  return [y, m].filter(Boolean).join(" ") || "0 mo";
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function EligibilityChecker({
  sessionStartDate,
  bands = DEFAULT_GRADE_BANDS,
  schoolName,
  sessionLabel,
  onResult,
  className
}: EligibilityCheckerProps) {
  const sessionStart = useMemo(() => sessionStartDate ?? defaultSessionStart(), [sessionStartDate]);
  const [dob, setDob] = useState("");
  const headingId = useId();

  const result = useMemo(() => computeResult(dob, sessionStart, bands), [dob, sessionStart, bands]);

  // Distinguish "no input yet" from "invalid future DOB".
  const isFutureError = dob !== "" && result === null;

  function handleChange(value: string) {
    setDob(value);
    onResult?.(computeResult(value, sessionStart, bands));
  }

  function handleReset() {
    setDob("");
    onResult?.(null);
  }

  const sortedBands = useMemo(() => [...bands].sort((a, b) => a.minMonths - b.minMonths), [bands]);

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "w-full max-w-xl rounded-xl border border-line bg-card p-6 shadow-ds-sm sm:p-7",
        className
      )}
    >
      <header className="mb-5 flex items-start gap-3">
        <span
          aria-hidden
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-accent text-primary"
        >
          <GraduationCap className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h3 id={headingId} className="text-lg font-bold tracking-[-0.02em] text-foreground">
            Which class is my child ready for?
          </h3>
          <p className="mt-0.5 text-sm text-ink-3">
            Enter your child&apos;s date of birth and we&apos;ll suggest the right starting grade
            {schoolName ? <> at <span className="font-semibold text-ink-2">{schoolName}</span></> : null}.
          </p>
        </div>
      </header>

      {/* Cut-off strip */}
      <div className="mb-4 flex items-center gap-2 rounded-md bg-surface-2 px-3 py-2 text-[13px] text-ink-3">
        <CalendarDays className="h-4 w-4 flex-shrink-0 text-ink-4" aria-hidden />
        <span>
          Age is measured as on{" "}
          <span className="font-semibold text-ink-2">{formatDate(sessionStart)}</span>
          {sessionLabel ? <> for the <span className="font-semibold text-ink-2">{sessionLabel}</span> session</> : null}.
        </span>
      </div>

      {/* DOB input */}
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[220px] flex-1">
          <Input
            type="date"
            label="Child's date of birth"
            value={dob}
            max={sessionStart}
            onChange={(e) => handleChange(e.target.value)}
            error={isFutureError ? "Enter a date of birth before the session start date." : undefined}
            leftIcon={<CalendarDays className="h-4 w-4" />}
            aria-describedby={result ? `${headingId}-age` : undefined}
          />
        </div>
        {dob && (
          <Button variant="ghost" size="md" onClick={handleReset} leftIcon={<RotateCcw className="h-4 w-4" />}>
            Reset
          </Button>
        )}
      </div>

      {/* Live result region */}
      <div aria-live="polite" className="mt-5">
        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-1 duration-300">
            {/* Age read-out callout */}
            <div
              id={`${headingId}-age`}
              className="mb-4 flex items-start gap-3 rounded-xl border border-amber/25 bg-amber-50 px-4 py-3"
            >
              <span
                aria-hidden
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-card text-amber shadow-ds-xs"
              >
                <Sparkles className="h-5 w-5" />
              </span>
              <p className="text-[14px] leading-relaxed text-ink-2">
                On <span className="font-semibold text-ink">{formatDate(sessionStart)}</span> your child
                will be{" "}
                <span className="tabular font-bold text-amber">{formatAge(result.years, result.months)}</span>.{" "}
                {result.fit === "ok" && result.band ? (
                  <>The best fit is <span className="font-bold text-ink">{result.band.name}</span>.</>
                ) : result.fit === "young" ? (
                  <>That&apos;s a little young for a formal grade — a Playgroup or daycare setting may suit better.</>
                ) : (
                  <>That&apos;s beyond preschool — your child is likely ready for Grade 1 / primary school.</>
                )}
              </p>
            </div>

            {/* Grade band ladder with match highlight */}
            <ul className="grid gap-2.5 sm:grid-cols-2" role="list">
              {sortedBands.map((band) => {
                const matched = result.band?.id === band.id;
                return (
                  <li key={band.id}>
                    <div
                      aria-current={matched ? "true" : undefined}
                      className={cn(
                        "flex h-full items-start gap-3 rounded-lg border-[1.5px] p-3.5 transition-colors",
                        matched
                          ? "border-primary bg-accent shadow-ds-xs"
                          : "border-line bg-card"
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                          matched ? "border-primary bg-primary text-primary-foreground" : "border-line text-transparent"
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={cn("text-[15px] font-bold", matched ? "text-primary" : "text-foreground")}>
                            {band.name}
                          </span>
                          {matched && <Badge variant="default">Recommended</Badge>}
                          <span className="tabular text-[11px] font-semibold text-ink-4">
                            {band.minMonths / 12}–{band.maxMonths / 12} yrs
                          </span>
                        </div>
                        <p className="mt-1 text-[12.5px] leading-snug text-ink-3">{band.blurb}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mt-3 flex items-start gap-1.5 text-[12px] leading-relaxed text-ink-4">
              <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
              A guideline only — cut-off dates and class names vary by school. Confirm the exact age policy
              with the admissions team.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default EligibilityChecker;
