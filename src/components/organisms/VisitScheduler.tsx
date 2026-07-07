"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { cn } from "@/lib/utils";

/**
 * VisitScheduler — the "Book a School Visit" organism used on the preschool
 * detail page. It composes a week navigator (prev/next), a row of date tiles,
 * a wrap of time-slot pills, a live booking summary and a confirm CTA
 * (the {@link Button} atom).
 *
 * Selection state is fully functional: choosing a date resets the time, the
 * summary updates live, and confirm is disabled until both a date and a time
 * are picked. Sold-out / closed dates are non-selectable.
 */

/** A single bookable time slot for a given day. */
export interface VisitTimeSlot {
  /** Human label rendered on the pill, e.g. `"9:00 am"`. */
  label: string;
  /** When true the pill renders disabled (already booked). */
  soldOut?: boolean;
}

/** A single selectable date tile within a week. */
export interface VisitDay {
  /** Stable id used for selection (e.g. an ISO date). */
  id: string;
  /** Weekday label, e.g. `"MON"`. */
  weekday: string;
  /** Day-of-month number, e.g. `"25"`. */
  dayNumber: string;
  /** Full label shown in the summary, e.g. `"Thu 28 May"`. */
  fullLabel: string;
  /** Time slots offered on this day. Empty ⇒ treated as closed. */
  slots: VisitTimeSlot[];
  /** Force the tile closed/disabled (e.g. a weekend). */
  closed?: boolean;
}

/** One navigable week of dates. */
export interface VisitWeek {
  /** Label for the week navigator, e.g. `"This week · 25–31 May 2026"`. */
  label: string;
  /** Date tiles for this week. */
  days: VisitDay[];
}

export interface VisitSchedulerProps {
  /** Section heading. */
  title?: string;
  /** Supporting line under the heading. */
  subtitle?: string;
  /** Visit-duration label rendered in the header pill. */
  durationLabel?: string;
  /** Name of the person hosting the visit. */
  hostName?: string;
  /** Host role, e.g. `"Centre Head"`. */
  hostRole?: string;
  /** Availability line for the host. */
  hostStatus?: string;
  /** The weeks a parent can page through. Must contain at least one week. */
  weeks: VisitWeek[];
  /** Optional id of the initially selected day. */
  defaultDayId?: string;
  /** Called with the chosen day + time when confirm is pressed. */
  onConfirm?: (selection: { day: VisitDay; time: string }) => void;
  className?: string;
}

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

const StepLabel = ({ step, children }: { step: number; children: React.ReactNode }) => (
  <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">
    Step {step} <span className="mx-0.5 font-normal text-ink-4">·</span> {children}
  </p>
);

export function VisitScheduler({
  title = "Book a School Visit",
  subtitle = "A real walkthrough with a real human — focused on fees, safety, teachers and daily routine.",
  durationLabel = "30 min visit",
  hostName = "Priya Iyer",
  hostRole = "Hosts every visit personally",
  hostStatus = "Available",
  weeks,
  defaultDayId,
  onConfirm,
  className
}: VisitSchedulerProps) {
  const [weekIndex, setWeekIndex] = useState(0);
  const week = weeks[weekIndex];

  const firstOpen = useMemo(
    () => week?.days.find((d) => !d.closed && d.slots.length > 0),
    [week]
  );

  const [selectedDayId, setSelectedDayId] = useState<string | null>(
    defaultDayId ?? firstOpen?.id ?? null
  );
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const selectedDay =
    week?.days.find((d) => d.id === selectedDayId && !d.closed && d.slots.length > 0) ?? null;

  const goToWeek = (next: number) => {
    const target = weeks[next];
    if (!target) return;
    setWeekIndex(next);
    const open = target.days.find((d) => !d.closed && d.slots.length > 0) ?? null;
    setSelectedDayId(open?.id ?? null);
    setSelectedTime(null);
  };

  const selectDay = (day: VisitDay) => {
    if (day.closed || day.slots.length === 0) return;
    setSelectedDayId(day.id);
    setSelectedTime(null);
  };

  const canConfirm = Boolean(selectedDay && selectedTime);

  const summary = selectedDay
    ? `${selectedDay.fullLabel}${selectedTime ? ` · ${selectedTime}` : ""}`
    : "Pick a date and time";

  return (
    <section className={cn("mx-auto max-w-xl", className)} aria-labelledby="visit-scheduler-title">
      <header className="mb-3">
        <h2
          id="visit-scheduler-title"
          className="text-xl font-bold tracking-[-0.02em] text-foreground"
        >
          {title}
        </h2>
        <p className="mt-1 text-[13.5px] text-ink-3">{subtitle}</p>
      </header>

      <div className="rounded-xl border border-border bg-card p-6 shadow-ds-sm sm:p-7">
        {/* Header row: sub-title + duration pill */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-bold tracking-[-0.01em] text-foreground">
            Pick a time that works
          </h3>
          <span className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-1.5 text-[12.5px] font-semibold text-ink-2">
            <Clock className="h-3.5 w-3.5 text-ink-3" aria-hidden />
            {durationLabel}
          </span>
        </div>

        {/* Host card */}
        <div className="mb-6 flex items-center gap-3.5 rounded-lg bg-accent p-4">
          <div
            className="grid h-[42px] w-[42px] flex-shrink-0 place-items-center rounded-full bg-primary text-base font-bold text-primary-foreground"
            aria-hidden
          >
            {initials(hostName)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[14.5px] leading-tight text-foreground">
              <strong className="font-bold">{hostName}</strong>
              <span className="text-ink-3"> · {hostRole}</span>
            </p>
          </div>
          <span className="inline-flex flex-shrink-0 items-center gap-1.5 text-[13px] font-semibold text-success">
            <span
              className="h-2 w-2 flex-shrink-0 rounded-full bg-success ring-[3px] ring-success/15"
              aria-hidden
            />
            {hostStatus}
          </span>
        </div>

        {/* Step 1 — week navigator */}
        <StepLabel step={1}>Choose a week</StepLabel>
        <div className="mb-[22px] flex items-center justify-between gap-3 rounded-lg border border-line bg-card px-4 py-3.5">
          <button
            type="button"
            onClick={() => goToWeek(weekIndex - 1)}
            disabled={weekIndex === 0}
            aria-label="Previous week"
            className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border-[1.5px] border-line text-ink-2 outline-none transition-colors hover:border-primary hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <div className="flex-1 text-center text-sm font-semibold text-foreground" aria-live="polite">
            {week?.label}
          </div>
          <button
            type="button"
            onClick={() => goToWeek(weekIndex + 1)}
            disabled={weekIndex >= weeks.length - 1}
            aria-label="Next week"
            className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border-[1.5px] border-line text-ink-2 outline-none transition-colors hover:border-primary hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>

        {/* Step 2 — date tiles */}
        <StepLabel step={2}>Choose a date</StepLabel>
        <div
          role="radiogroup"
          aria-label="Choose a date"
          className="mb-[22px] grid grid-cols-3 gap-2.5 sm:grid-cols-4"
        >
          {week?.days.map((day) => {
            const disabled = day.closed || day.slots.length === 0;
            const active = day.id === selectedDayId && !disabled;
            const slotLabel = disabled
              ? "Closed"
              : `${day.slots.length} slot${day.slots.length === 1 ? "" : "s"}`;
            return (
              <button
                key={day.id}
                type="button"
                role="radio"
                aria-checked={active}
                aria-disabled={disabled || undefined}
                disabled={disabled}
                onClick={() => selectDay(day)}
                className={cn(
                  "flex min-h-[92px] flex-col items-center justify-center gap-0.5 rounded-lg border-[1.5px] p-3 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  disabled && "cursor-not-allowed border-line bg-surface-2",
                  !disabled &&
                    !active &&
                    "border-line bg-card hover:border-ink-3 cursor-pointer",
                  active && "cursor-pointer border-primary bg-card shadow-[inset_0_0_0_1px_var(--color-primary)]"
                )}
              >
                <span
                  className={cn(
                    "text-[11px] font-bold uppercase tracking-[0.08em]",
                    active ? "text-primary" : "text-ink-3",
                    disabled && "text-ink-4"
                  )}
                >
                  {day.weekday}
                </span>
                <span
                  className={cn(
                    "tabular text-[22px] font-bold leading-none tracking-[-0.01em]",
                    active ? "text-primary" : "text-foreground",
                    disabled && "text-ink-4"
                  )}
                >
                  {day.dayNumber}
                </span>
                <span
                  className={cn(
                    "mt-0.5 text-[11px] font-semibold",
                    active ? "text-primary" : "text-success",
                    disabled && "text-ink-4"
                  )}
                >
                  {slotLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Step 3 — time pills */}
        <StepLabel step={3}>Choose a time</StepLabel>
        {selectedDay ? (
          <div
            role="radiogroup"
            aria-label="Choose a time"
            className="mb-[22px] flex flex-wrap gap-2"
          >
            {selectedDay.slots.map((slot) => {
              const active = slot.label === selectedTime;
              return (
                <button
                  key={slot.label}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={slot.soldOut}
                  onClick={() => setSelectedTime(slot.label)}
                  className={cn(
                    "min-h-10 rounded-full border-[1.5px] px-[18px] py-2.5 text-[13.5px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    slot.soldOut &&
                      "cursor-not-allowed border-line bg-surface-2 text-ink-4 line-through",
                    !slot.soldOut &&
                      !active &&
                      "cursor-pointer border-line bg-card font-medium text-foreground hover:border-ink-3",
                    !slot.soldOut &&
                      active &&
                      "cursor-pointer border-primary bg-card font-bold text-primary shadow-[inset_0_0_0_1px_var(--color-primary)]"
                  )}
                >
                  {slot.label}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="mb-[22px] text-sm text-ink-3">
            Select an available date to see visit times.
          </p>
        )}

        {/* Live summary */}
        <div className="mb-[18px] flex flex-wrap items-baseline gap-1.5 rounded-lg bg-accent px-[18px] py-3.5 text-sm">
          <span className="font-medium text-ink-2">Booking:</span>
          <span className="font-bold text-primary" aria-live="polite">
            {summary}
          </span>
        </div>

        {/* Confirm CTA */}
        <Button
          fullWidth
          size="lg"
          disabled={!canConfirm}
          elevated={canConfirm}
          rightIcon={<ArrowRight className="h-[18px] w-[18px]" aria-hidden />}
          onClick={() =>
            selectedDay && selectedTime && onConfirm?.({ day: selectedDay, time: selectedTime })
          }
          className="mb-4"
        >
          Confirm visit
        </Button>

        {/* Trust line */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-[13px] font-medium text-ink-3">
          <span>Free · No payment</span>
          <span className="h-1 w-1 rounded-full bg-ink-4" aria-hidden />
          <span>Instant confirmation</span>
          <span className="h-1 w-1 rounded-full bg-ink-4" aria-hidden />
          <span className="font-bold text-primary">1,200+ parents visited</span>
        </div>
      </div>
    </section>
  );
}

export default VisitScheduler;
