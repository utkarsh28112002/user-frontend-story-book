import type { Meta, StoryObj } from "@storybook/react";
import { MapPin, Star, BadgeCheck } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
} from "@/components/molecules/Card";
import { Button } from "@/components/atoms/Button";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/Card.tsx";

/**
 * `Card` is the base **surface molecule** — a rounded-xl, bordered, softly-elevated
 * white panel that groups related content across listing and detail pages.
 *
 * ### Anatomy
 * | Slot | Role |
 * | --- | --- |
 * | `Card` | The surface: `rounded-xl border shadow-ds-sm` (variant-controlled). |
 * | `CardHeader` | Top padding block for title + description + header actions. |
 * | `CardTitle` | Bold, tight-tracked heading (renders `h3` by default, override via `as`). |
 * | `CardDescription` | Muted supporting line under the title. |
 * | `CardContent` | Main body; inherits header padding, drops its top padding. |
 * | `CardFooter` | Actions / CTAs at the bottom. |
 *
 * ### When to use
 * Reach for a Card whenever a chunk of content needs to read as a single, tappable
 * or scannable unit — a school result, an info panel, a review block. Use the
 * `interactive` prop for whole-card links (adds hover-lift + focus elevation).
 *
 * ### Accessibility
 * `Card` is a plain semantic `<div>`; `CardTitle` renders a real heading element so
 * screen-reader users get document structure. For clickable cards, wrap the primary
 * label in a real `<a>`/`<button>` rather than binding `onClick` to the surface alone.
 */
const meta = {
  title: "Molecules/Card",
  component: Card,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Composable surface molecule — Card / CardHeader / CardTitle / CardDescription / CardContent / CardFooter slots on a rounded-xl border shadow-ds-sm panel."
      }
    }
  },
  argTypes: {
    variant: {
      description: "Surface elevation treatment.",
      control: "inline-radio",
      options: ["elevated", "outline", "raised", "ghost"],
      table: { type: { summary: "elevated | outline | raised | ghost" }, defaultValue: { summary: "elevated" } }
    },
    interactive: {
      description: "Adds pointer cursor, hover-lift and focus-within elevation for whole-card links.",
      control: "boolean",
      table: { type: { summary: "boolean" }, defaultValue: { summary: "false" } }
    },
    className: { control: false },
    children: { control: false }
  },
  args: { variant: "elevated", interactive: false }
} satisfies Meta<typeof Card>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Playground — tweak `variant` / `interactive` from the controls panel. */
export const Playground: Story = {
  render: (args) => (
    <Card {...args} className="max-w-sm">
      <CardHeader>
        <CardTitle>Sunshine Montessori</CardTitle>
        <CardDescription>Play-based early years, ages 2–6</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-[15px] text-ink-2">
          A warm, child-led Montessori environment in the heart of Indiranagar,
          Bengaluru — with trained guides, outdoor play and full-day care.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="primary" size="sm">
          Enquire now
        </Button>
        <Button variant="ghost" size="sm">
          Save school
        </Button>
      </CardFooter>
    </Card>
  )
};

/** Default resting surface — hairline border + `shadow-ds-sm`. */
export const Basic: Story = {
  render: (args) => (
    <Card {...args} className="max-w-sm">
      <CardHeader>
        <CardTitle>Admissions open for 2026–27</CardTitle>
        <CardDescription>Nursery, LKG & UKG · Limited seats</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-[15px] text-ink-2">
          Applications for the June 2026 intake are now being accepted. Book a campus
          visit to meet our lead educators.
        </p>
      </CardContent>
    </Card>
  )
};

/** A realistic listing card — image, verified badge, rating, fees and a CTA. */
export const SchoolListing: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Card interactive className="max-w-sm overflow-hidden">
      <div className="flex h-40 items-center justify-center bg-surface-2 text-ink-4">
        <span className="text-sm">Campus photo</span>
      </div>
      <CardHeader>
        <div className="flex items-center gap-1.5 text-success">
          <BadgeCheck className="h-4 w-4" aria-hidden />
          <span className="text-xs font-semibold uppercase tracking-wide">Verified</span>
        </div>
        <CardTitle>Little Explorers Preschool</CardTitle>
        <CardDescription className="flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" aria-hidden /> Koregaon Park, Pune
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-1.5 text-sm">
          <Star className="h-4 w-4 fill-rating text-rating" aria-hidden />
          <span className="font-semibold text-foreground">4.8</span>
          <span className="text-ink-3">(126 reviews)</span>
        </div>
        <p className="tabular text-[15px] text-ink-2">
          Fees from <span className="font-semibold text-foreground">Rs 48,000</span> / year
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="primary" size="sm" fullWidth>
          Enquire now
        </Button>
      </CardFooter>
    </Card>
  )
};

/** Whole-card link treatment — hover-lift + focus-within elevation. */
export const Interactive: Story = {
  args: { interactive: true },
  render: (args) => (
    <Card {...args} className="max-w-sm">
      <CardHeader>
        <CardTitle as="h4">Book a campus visit</CardTitle>
        <CardDescription>Tap anywhere to open the schedule</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-[15px] text-ink-2">
          Slots available Mon–Sat, 9:30 AM – 4:00 PM at Sunshine Montessori, Bengaluru.
        </p>
      </CardContent>
    </Card>
  )
};

/** All four surface variants side by side. */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const variants = ["elevated", "outline", "raised", "ghost"] as const;
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {variants.map((v) => (
          <Card key={v} variant={v}>
            <CardHeader>
              <span className="font-mono text-[11px] text-ink-3">{v}</span>
              <CardTitle as="h4">Sunshine Montessori</CardTitle>
              <CardDescription>Indiranagar, Bengaluru</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-ink-2">Ages 2–6 · Play-based curriculum</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }
};
