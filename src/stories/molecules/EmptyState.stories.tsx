import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ClipboardList, MapPin, Inbox, SearchX, CalendarClock } from "lucide-react";
import { EmptyState } from "@/components/molecules/EmptyState";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/EmptyState.tsx";

/**
 * `EmptyState` is the zero-data placeholder molecule. Use it whenever a collection
 * has nothing to show, so the slot reads as intentional rather than broken.
 *
 * ### Product usage
 * - **Listing, no matches** — filtered search returns zero schools (`.cards-empty`).
 *   Pair with a *Clear filters* action so the user can recover in one tap.
 * - **Visit checklist, nothing picked** — shown while the question count is `0`
 *   (`.pl-empty`): an icon plus a nudge toward the next step, no action needed.
 *
 * ### Anatomy
 * Centred `icon` → `title` → `description` → optional single primary `action`.
 * The `sm` size fits inside panels/cards; `md` is for full-width results areas.
 */
const meta = {
  title: "Molecules/EmptyState",
  component: EmptyState,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: "Centred icon + title + copy + optional CTA for zero-data states, in a dashed surface card."
      }
    }
  },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["sm", "md"],
      table: { defaultValue: { summary: "md" } }
    },
    title: { control: "text" },
    description: { control: "text" },
    icon: { control: false },
    action: { control: false }
  },
  args: {
    size: "md",
    icon: <SearchX />,
    title: "No schools match your filters",
    description: "Try removing a filter or widening the distance."
  }
} satisfies Meta<typeof EmptyState>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Listing results with zero matches — the primary product case (`.cards-empty`). */
export const NoSchoolsMatch: Story = {
  args: {
    icon: <SearchX />,
    title: "No schools match your filters",
    description: "Try removing a filter or widening the distance.",
    action: { label: "Clear filters", onClick: fn() }
  }
};

/** Visit checklist before any questions are picked (`.pl-empty`) — no action, just a nudge. */
export const NoQuestionsYet: Story = {
  args: {
    size: "sm",
    icon: <ClipboardList />,
    title: "No questions yet",
    description: "Tap a focus pack above, or pick the questions that matter to you."
  }
};

/** Compact variant sized to sit inside a side panel or card. */
export const InPanel: Story = {
  args: {
    size: "sm",
    icon: <Inbox />,
    title: "No saved schools",
    description: "Schools you shortlist will show up here for quick comparison."
  }
};

/** Location-led empty state when nothing is nearby. */
export const NothingNearby: Story = {
  args: {
    icon: <MapPin />,
    title: "No preschools within 2 km",
    description: "We couldn't find any preschools this close. Widen the search radius to see more.",
    action: { label: "Search a wider area", onClick: fn() }
  }
};

/** No upcoming visits scheduled. */
export const NoVisitsScheduled: Story = {
  args: {
    icon: <CalendarClock />,
    title: "No visits scheduled",
    description: "Book a visit from any school page and it will appear here.",
    action: { label: "Browse schools", onClick: fn() }
  }
};
