import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { MessageCircle } from "lucide-react";
import { PropertyCard } from "@/components/molecules/PropertyCard";
import { Button } from "@/components/atoms/Button";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/PropertyCard.tsx";

/**
 * `PropertyCard` is **the** canonical Super Schools school card. It composes the
 * `RatingStars`, `Badge` and `SaveHeartButton` atoms into a media-topped,
 * whole-card link with a hover-lift shadow.
 *
 * ### Anatomy
 * | Slot | Element |
 * | --- | --- |
 * | Media | cover `<img>` with a top/bottom scrim |
 * | Rating pill | overlaid `RatingStars` (fractional) + review count, top-left |
 * | Save heart | `SaveHeartButton`, top-right, floats above the card link |
 * | Admission pill | on-media `Badge` (open / waitlist / closed) |
 * | Body | tier `Badge` · name (+ verified check) · location/commute · tags · description · "from" fee |
 *
 * ### When to use
 * The default result unit on listing and homepage rails. Every card is a single
 * link (stretched anchor) so the whole surface is one tap target, while the save
 * heart and any footer CTA remain independently clickable above it.
 *
 * ### Accessibility
 * Semantic `<article>` + `<h3>` heading. The stretched `<a>` carries the school
 * name; the heart is an `aria-pressed` toggle with an `aria-label`; the verified
 * check is labelled; the rating pill exposes "Rated x out of 5".
 */
const meta = {
  title: "Molecules/PropertyCard",
  component: PropertyCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The canonical school card: media + fractional rating pill + save heart + admission badge + tier badge + from-fee, as one hover-lift whole-card link."
      }
    }
  },
  argTypes: {
    href: { description: "Destination the whole card links to.", control: "text" },
    name: { description: "School name (stretched link + heading).", control: "text" },
    imageSrc: { description: "Cover image source.", control: "text" },
    imageAlt: { description: "Alt text (defaults to name).", control: "text" },
    rating: { description: "Parent rating 0–5 (fractional).", control: { type: "number", min: 0, max: 5, step: 0.1 } },
    reviewCount: { description: "Review count beside the rating.", control: "number" },
    admissionStatus: { description: "On-media admission pill text.", control: "text" },
    admissionTone: {
      description: "Admission pill colour intent.",
      control: "inline-radio",
      options: ["open", "waitlist", "closed"],
      table: { defaultValue: { summary: "open" } }
    },
    tier: {
      description: "Ranking tier badge.",
      control: "inline-radio",
      options: [undefined, "s", "a", "b", "c"],
      table: { defaultValue: { summary: "undefined" } }
    },
    tierLabel: { description: "Override tier label (default `Tier {S|A|B|C}`).", control: "text" },
    verified: { description: "Show verified check by the name.", control: "boolean" },
    location: { description: "Locality / area line.", control: "text" },
    distance: { description: "Commute distance (e.g. 2.4 km).", control: "text" },
    tags: { description: "Program / category tags.", control: "object" },
    description: { description: "Short blurb (clamped to 2 lines).", control: "text" },
    feeFrom: { description: "Lowest fee amount in INR.", control: "number" },
    feePeriod: {
      description: "Fee period suffix.",
      control: "inline-radio",
      options: ["year", "month", "term"],
      table: { defaultValue: { summary: "year" } }
    },
    currency: { description: "Currency symbol.", control: "text", table: { defaultValue: { summary: "₹" } } },
    saved: { description: "Controlled saved state.", control: "boolean" },
    defaultSaved: { description: "Initial saved state (uncontrolled).", control: "boolean" },
    onSaveToggle: { action: "saveToggled", table: { disable: true } },
    cta: { control: false }
  },
  args: {
    href: "#/preschool/sunshine-montessori",
    name: "Sunshine Montessori",
    imageSrc:
      "https://images.unsplash.com/photo-1567057419565-4349c49d8a04?auto=format&fit=crop&w=640&q=70",
    rating: 4.8,
    reviewCount: 202,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    tier: "a",
    verified: true,
    location: "Koramangala, Bengaluru",
    distance: "2.4 km",
    tags: ["Playgroup", "Nursery", "Montessori", "Ages 2–6"],
    description:
      "Warm, child-led Montessori environment with mixed-age classrooms, a large outdoor play area and daycare till 6 PM.",
    feeFrom: 40000,
    feePeriod: "year",
    onSaveToggle: fn()
  }
} satisfies Meta<typeof PropertyCard>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Fully-loaded card — every slot populated (the listing default). */
export const Default: Story = {};

/** Minimal card — name, image and fee only; no rating, tier, tags or admission pill. */
export const Minimal: Story = {
  args: {
    name: "Little Explorers Playschool",
    imageSrc:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=640&q=70",
    rating: undefined,
    reviewCount: undefined,
    admissionStatus: undefined,
    tier: undefined,
    verified: false,
    distance: undefined,
    tags: undefined,
    description: undefined,
    location: "Baner, Pune",
    feeFrom: 28000
  }
};

/** Waitlist admission tone (amber pill). */
export const Waitlist: Story = {
  args: {
    name: "Green Meadows Preschool",
    admissionStatus: "Waitlist only",
    admissionTone: "waitlist",
    tier: "b",
    feeFrom: 55000
  }
};

/** Admissions closed (muted pill), unverified / unclaimed listing. */
export const AdmissionsClosed: Story = {
  args: {
    name: "Tiny Tots Daycare",
    admissionStatus: "Admissions closed",
    admissionTone: "closed",
    tier: undefined,
    verified: false,
    rating: 4.1,
    reviewCount: 46,
    feeFrom: 32000,
    feePeriod: "month"
  }
};

/** Starts in the saved state — the heart is filled. */
export const Saved: Story = {
  args: { defaultSaved: true }
};

/** With a WhatsApp enquiry CTA in the footer (floats above the card link). */
export const WithCta: Story = {
  args: {
    cta: (
      <Button size="sm" variant="whatsapp" leftIcon={<MessageCircle className="h-4 w-4" />}>
        Enquire
      </Button>
    )
  }
};

/** Top-ranked (Tier S) verified school. */
export const TopTier: Story = {
  args: {
    name: "Aster Montessori House",
    tier: "s",
    rating: 4.9,
    reviewCount: 318,
    verified: true,
    location: "Indiranagar, Bengaluru",
    distance: "1.1 km",
    feeFrom: 72000
  }
};

/** A responsive grid of cards — how the component reads in a listing rail. */
export const ListingGrid: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <PropertyCard
        href="#/1"
        name="Sunshine Montessori"
        imageSrc="https://images.unsplash.com/photo-1567057419565-4349c49d8a04?auto=format&fit=crop&w=640&q=70"
        rating={4.8}
        reviewCount={202}
        admissionStatus="Admissions open"
        tier="a"
        verified
        location="Koramangala, Bengaluru"
        distance="2.4 km"
        tags={["Montessori", "Ages 2–6"]}
        feeFrom={40000}
        onSaveToggle={fn()}
      />
      <PropertyCard
        href="#/2"
        name="Aster Montessori House"
        imageSrc="https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=640&q=70"
        rating={4.9}
        reviewCount={318}
        admissionStatus="Admissions open"
        tier="s"
        verified
        defaultSaved
        location="Indiranagar, Bengaluru"
        distance="1.1 km"
        tags={["Playgroup", "Nursery"]}
        feeFrom={72000}
        onSaveToggle={fn()}
      />
      <PropertyCard
        href="#/3"
        name="Green Meadows Preschool"
        imageSrc="https://images.unsplash.com/photo-1526634332515-d56c5fd16991?auto=format&fit=crop&w=640&q=70"
        rating={4.4}
        reviewCount={87}
        admissionStatus="Waitlist only"
        admissionTone="waitlist"
        tier="b"
        location="Baner, Pune"
        distance="3.0 km"
        tags={["Day Care", "Ages 1.5–5"]}
        feeFrom={55000}
        onSaveToggle={fn()}
      />
    </div>
  )
};
