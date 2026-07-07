import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { VisitScheduler, type VisitWeek } from "@/components/organisms/VisitScheduler";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/VisitScheduler.tsx";

/**
 * `VisitScheduler` is the **book-a-visit** organism from the preschool detail
 * page. It guides a parent through three steps — *choose a week → choose a date
 * → choose a time* — then confirms a 30-minute walkthrough with the centre head.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Header + duration pill | Section title and visit length. |
 * | Host card | Who hosts the visit + live availability. |
 * | Week navigator | Prev/next paging across `weeks`. |
 * | Date tiles | Radiogroup of selectable days; closed/sold-out days are disabled. |
 * | Time pills | Radiogroup of slots for the chosen day. |
 * | Live summary | Reflects the current date + time selection. |
 * | Confirm CTA | The {@link Button} atom; disabled until date **and** time are picked. |
 *
 * ### When to use
 * On a claimed/verified school detail page to let parents self-schedule a tour.
 * Selecting a new date resets the time; paging weeks resets the selection.
 *
 * ### Accessibility
 * Date and time groups use `role="radiogroup"` with `aria-checked` radios; the
 * week label and summary are `aria-live="polite"`; nav buttons carry
 * `aria-label`s and a visible focus ring; disabled days set `aria-disabled`.
 */
const meta = {
  title: "Organisms/VisitScheduler",
  component: VisitScheduler,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Three-step book-a-visit scheduler — week navigator, date tiles, time-slot pills, a live summary and a confirm CTA — with fully functional selection state."
      }
    }
  },
  argTypes: {
    title: { description: "Section heading.", control: "text", table: { defaultValue: { summary: "Book a School Visit" } } },
    subtitle: { description: "Supporting line under the heading.", control: "text" },
    durationLabel: { description: "Visit-duration pill text.", control: "text", table: { defaultValue: { summary: "30 min visit" } } },
    hostName: { description: "Name of the visit host.", control: "text", table: { defaultValue: { summary: "Priya Iyer" } } },
    hostRole: { description: "Host role line.", control: "text", table: { defaultValue: { summary: "Hosts every visit personally" } } },
    hostStatus: { description: "Host availability line.", control: "text", table: { defaultValue: { summary: "Available" } } },
    weeks: { description: "Navigable weeks of selectable dates.", control: false, table: { type: { summary: "VisitWeek[]" } } },
    defaultDayId: { description: "Id of the initially selected day.", control: false },
    onConfirm: { description: "Fired with { day, time } on confirm.", action: "confirmed", table: { disable: true } }
  },
  args: {
    title: "Book a School Visit",
    durationLabel: "30 min visit",
    hostName: "Priya Iyer",
    hostRole: "Centre Head · hosts every visit",
    hostStatus: "Available",
    onConfirm: fn()
  }
} satisfies Meta<typeof VisitScheduler>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Two weeks of availability for Sunshine Montessori, Bengaluru. */
const weeks: VisitWeek[] = [
  {
    label: "This week · 25–31 May 2026",
    days: [
      { id: "2026-05-25", weekday: "MON", dayNumber: "25", fullLabel: "Mon 25 May", slots: [{ label: "9:00 am" }, { label: "9:30 am" }, { label: "10:00 am" }, { label: "11:00 am" }, { label: "3:00 pm" }] },
      { id: "2026-05-26", weekday: "TUE", dayNumber: "26", fullLabel: "Tue 26 May", slots: [{ label: "9:00 am" }, { label: "9:30 am" }, { label: "10:00 am" }, { label: "11:00 am" }, { label: "3:00 pm" }, { label: "3:30 pm" }] },
      { id: "2026-05-27", weekday: "WED", dayNumber: "27", fullLabel: "Wed 27 May", slots: [{ label: "9:00 am" }, { label: "9:30 am" }, { label: "10:00 am" }, { label: "10:30 am" }, { label: "11:00 am" }, { label: "3:00 pm" }] },
      { id: "2026-05-28", weekday: "THU", dayNumber: "28", fullLabel: "Thu 28 May", slots: [{ label: "9:00 am" }, { label: "9:30 am" }, { label: "10:00 am" }, { label: "11:00 am" }, { label: "3:00 pm" }] },
      { id: "2026-05-29", weekday: "FRI", dayNumber: "29", fullLabel: "Fri 29 May", slots: [{ label: "9:00 am", soldOut: true }, { label: "3:30 pm" }] },
      { id: "2026-05-30", weekday: "SAT", dayNumber: "30", fullLabel: "Sat 30 May", slots: [{ label: "10:00 am" }, { label: "10:30 am" }] },
      { id: "2026-05-31", weekday: "SUN", dayNumber: "31", fullLabel: "Sun 31 May", slots: [], closed: true }
    ]
  },
  {
    label: "Next week · 1–7 Jun 2026",
    days: [
      { id: "2026-06-01", weekday: "MON", dayNumber: "1", fullLabel: "Mon 1 Jun", slots: [{ label: "9:30 am" }, { label: "10:00 am" }, { label: "11:00 am" }] },
      { id: "2026-06-02", weekday: "TUE", dayNumber: "2", fullLabel: "Tue 2 Jun", slots: [{ label: "9:00 am" }, { label: "9:30 am" }, { label: "3:00 pm" }, { label: "3:30 pm" }] },
      { id: "2026-06-03", weekday: "WED", dayNumber: "3", fullLabel: "Wed 3 Jun", slots: [{ label: "9:00 am" }, { label: "10:00 am" }, { label: "11:00 am" }, { label: "3:00 pm" }] },
      { id: "2026-06-04", weekday: "THU", dayNumber: "4", fullLabel: "Thu 4 Jun", slots: [{ label: "9:00 am" }, { label: "9:30 am" }] },
      { id: "2026-06-05", weekday: "FRI", dayNumber: "5", fullLabel: "Fri 5 Jun", slots: [{ label: "10:00 am" }, { label: "11:00 am" }, { label: "3:00 pm" }] },
      { id: "2026-06-06", weekday: "SAT", dayNumber: "6", fullLabel: "Sat 6 Jun", slots: [{ label: "10:00 am" }] },
      { id: "2026-06-07", weekday: "SUN", dayNumber: "7", fullLabel: "Sun 7 Jun", slots: [], closed: true }
    ]
  }
];

export const Playground: Story = {
  args: {
    subtitle: "A real walkthrough with a real human — focused on fees, safety, teachers and daily routine.",
    weeks
  }
};

/** The default detail-page state: first open date preselected, awaiting a time. */
export const Default: Story = {
  args: {
    subtitle: "Sunshine Montessori, Indiranagar · ages 2–6 · Verified",
    weeks
  }
};

/** A later date within the first week preselected via `defaultDayId`. */
export const PreselectedLaterDate: Story = {
  args: {
    subtitle: "Fewer slots later in the week fill fast.",
    weeks,
    defaultDayId: "2026-05-28"
  }
};

/** A quieter week where most days are fully booked — only two dates remain open. */
export const LimitedAvailability: Story = {
  args: {
    subtitle: "Bright Beginnings, Koramangala · admissions closing soon.",
    weeks: [
      {
        label: "This week · 25–31 May 2026",
        days: [
          { id: "d1", weekday: "MON", dayNumber: "25", fullLabel: "Mon 25 May", slots: [], closed: true },
          { id: "d2", weekday: "TUE", dayNumber: "26", fullLabel: "Tue 26 May", slots: [], closed: true },
          { id: "d3", weekday: "WED", dayNumber: "27", fullLabel: "Wed 27 May", slots: [{ label: "11:00 am" }] },
          { id: "d4", weekday: "THU", dayNumber: "28", fullLabel: "Thu 28 May", slots: [], closed: true },
          { id: "d5", weekday: "FRI", dayNumber: "29", fullLabel: "Fri 29 May", slots: [{ label: "9:00 am", soldOut: true }, { label: "3:00 pm" }, { label: "3:30 pm" }] },
          { id: "d6", weekday: "SAT", dayNumber: "30", fullLabel: "Sat 30 May", slots: [], closed: true },
          { id: "d7", weekday: "SUN", dayNumber: "31", fullLabel: "Sun 31 May", slots: [], closed: true }
        ]
      }
    ]
  }
};

/** Single week only — the next-week nav is disabled at the end of the range. */
export const SingleWeek: Story = {
  args: {
    subtitle: "Little Explorers, Pune · rolling admissions.",
    weeks: [weeks[0]]
  }
};
