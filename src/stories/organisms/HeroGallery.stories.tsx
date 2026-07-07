import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { useState } from "react";
import { HeroGallery, type GalleryPhoto } from "@/components/organisms/HeroGallery";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/HeroGallery.tsx";

/**
 * `HeroGallery` is the Airbnb-style photo hero at the top of a preschool detail
 * page. It adapts across breakpoints and drives a keyboard-operable lightbox.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | **Desktop mosaic** | 1 large + 4 small tiles (`2fr 1fr 1fr` × 2 rows), hover-zoom, category chips. |
 * | **Mobile carousel** | Full-bleed embla scroll-snap slides with a live `current / total` counter + save / share controls. |
 * | **Show all** | Floating "Show all N photos" button that opens the lightbox. |
 * | **Lightbox** | Radix `Dialog` with prev / next buttons, ←/→ keys, and a thumbnail strip. |
 *
 * ### When to use
 * At the very top of a school detail page, above the summary card. Pass the full
 * ordered photo set; the first five fill the desktop mosaic and `totalCount`
 * drives the "Show all" / counter labels.
 *
 * ### Accessibility
 * Semantic `<section aria-label>`, every tile is a real `<button>` with a
 * descriptive label, the counter is `aria-live`, the lightbox traps focus (Radix)
 * and is fully keyboard-operable, and the active thumbnail carries `aria-current`.
 * Resize the preview below `640px` to see the mobile carousel.
 */

const PHOTOS: GalleryPhoto[] = [
  {
    src: "https://images.unsplash.com/photo-1587653263995-422546a7a569?w=1400&q=80",
    alt: "Sunshine Montessori main entrance and garden",
    category: "Main Campus"
  },
  {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&q=80",
    alt: "Montessori classroom with hands-on materials",
    category: "Classroom"
  },
  {
    src: "https://images.unsplash.com/photo-1597392582469-a697322d5c16?w=900&q=80",
    alt: "Cosy reading corner with picture books",
    category: "Library"
  },
  {
    src: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=900&q=80",
    alt: "Outdoor play area with sand pit",
    category: "Outdoor Play"
  },
  {
    src: "https://images.unsplash.com/photo-1597393353415-b3730f3719fe?w=900&q=80",
    alt: "Children painting at the art table",
    category: "Art & Activities"
  },
  {
    src: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=900&q=80",
    alt: "Circle time with the class teacher",
    category: "Circle Time"
  },
  {
    src: "https://images.unsplash.com/photo-1550439062-609e1531270e?w=900&q=80",
    alt: "Nap and quiet-rest room",
    category: "Rest Room"
  }
];

const meta = {
  title: "Organisms/HeroGallery",
  component: HeroGallery,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Detail-page photo hero: desktop mosaic (1 large + 4 small) + mobile embla carousel with live counter, plus a keyboard-operable Radix lightbox. Resize below 640px for the mobile view."
      }
    }
  },
  argTypes: {
    photos: { control: false, description: "Ordered photos; first 5 fill the desktop mosaic." },
    totalCount: {
      control: "number",
      description: "Total photo count for the counter and \"Show all N photos\" label.",
      table: { defaultValue: { summary: "photos.length" } }
    },
    schoolName: {
      control: "text",
      description: "Used for accessible save / share labels.",
      table: { defaultValue: { summary: "this preschool" } }
    },
    saved: { control: "boolean", description: "Controlled saved (heart) state for the mobile control." },
    onToggleSave: { action: "toggleSave", table: { disable: true } },
    onShare: { action: "share", table: { disable: true } }
  },
  args: {
    photos: PHOTOS,
    totalCount: 24,
    schoolName: "Sunshine Montessori",
    onToggleSave: fn(),
    onShare: fn()
  }
} satisfies Meta<typeof HeroGallery>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** The default detail-page hero — 24 total photos, mosaic + "Show all" button. */
export const Default: Story = {};

/** Exactly five photos, so the total equals the mosaic and the counter reads "… / 5". */
export const ExactlyFivePhotos: Story = {
  args: { photos: PHOTOS.slice(0, 5), totalCount: 5 }
};

/** A larger library — the "Show all 48 photos" label and lightbox strip scale up. */
export const LargeLibrary: Story = {
  args: { totalCount: 48 }
};

/** Tiles without category chips (an unclaimed profile built from public records). */
export const NoCategoryChips: Story = {
  args: {
    photos: PHOTOS.map(({ category, ...rest }) => rest),
    totalCount: 12,
    schoolName: "Little Explorers Preschool"
  }
};

/**
 * Controlled save state — the parent owns `saved` and reacts to `onToggleSave`.
 * Visible in the mobile carousel (resize below 640px).
 */
export const ControlledSave: Story = {
  render: (args) => {
    const [saved, setSaved] = useState(true);
    return (
      <HeroGallery
        {...args}
        saved={saved}
        onToggleSave={(next) => {
          setSaved(next);
          args.onToggleSave?.(next);
        }}
      />
    );
  }
};
