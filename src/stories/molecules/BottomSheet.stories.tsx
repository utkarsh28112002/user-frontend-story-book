import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { useState } from "react";
import { CalendarCheck, MapPin, Phone, Filter, SlidersHorizontal } from "lucide-react";
import { BottomSheet } from "@/components/molecules/BottomSheet";
import { Button } from "@/components/atoms/Button";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/BottomSheet.tsx";

/**
 * `BottomSheet` is the mobile action/detail surface — a `vaul` Drawer that slides
 * up from the bottom edge with a **drag handle**, drag-to-dismiss, tap-scrim /
 * Esc close, optional **snap points**, and `safe-area-inset-bottom` padding so a
 * pinned CTA clears the iOS home indicator.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `handle` | The grab bar; drag it (or the panel) down to dismiss. |
 * | header | `title` + `description` + close button. |
 * | body | `children`, scrolls independently when it overflows. |
 * | `footer` | Sticky CTA row, padded past the safe area. |
 *
 * ### When to use
 * Enquiry / call-back forms, filter panels, "book a visit" flows, and any
 * secondary detail you want reachable one-handed on a phone. Prefer a Dialog on
 * desktop.
 *
 * ### Accessibility
 * Rendered as a labelled dialog (`title` becomes the accessible name), focus is
 * trapped while open, the scrim is inert, and the icon-only close has an
 * `aria-label`. Fully keyboard operable with a visible focus ring.
 */
const meta = {
  title: "Molecules/BottomSheet",
  component: BottomSheet,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Mobile bottom sheet on vaul — drag handle, snap points, drag/scrim/Esc dismiss, and safe-area-aware sticky footer."
      }
    }
  },
  argTypes: {
    trigger: { control: false, description: "Element that opens the sheet." },
    title: { control: "text", description: "Heading — becomes the dialog's accessible name." },
    description: { control: "text", description: "Supporting line under the title." },
    footer: { control: false, description: "Sticky footer (CTA row), padded past the safe area." },
    children: { control: false, description: "Scrollable body content." },
    open: { control: false, description: "Controlled open state.", table: { category: "Controlled" } },
    defaultOpen: { control: "boolean", description: "Start open when uncontrolled." },
    snapPoints: { control: false, description: "Fractional/px snap points, e.g. [0.4, 0.9]." },
    showClose: { control: "boolean", table: { defaultValue: { summary: "true" } } },
    hideHandle: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    onOpenChange: { action: "openChange", table: { disable: true } }
  },
  args: {
    title: "Enquire — Sunshine Montessori",
    description: "Koramangala, Bengaluru · Ages 2–6 · Verified",
    showClose: true,
    hideHandle: false,
    onOpenChange: fn()
  }
} satisfies Meta<typeof BottomSheet>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

const enquiryBody = (
  <div className="space-y-4 py-1">
    <div className="rounded-lg bg-surface-2 p-3 text-sm text-ink-2">
      <p className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-primary" aria-hidden /> 80 Feet Road, Koramangala 4th Block
      </p>
      <p className="mt-1.5 flex items-center gap-2">
        <CalendarCheck className="h-4 w-4 text-success" aria-hidden /> Admissions open for 2026–27
      </p>
    </div>
    <label className="block text-sm font-medium text-foreground">
      Parent name
      <input
        className="mt-1 h-11 w-full rounded-md border border-input bg-card px-3 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        placeholder="e.g. Priya Sharma"
      />
    </label>
    <label className="block text-sm font-medium text-foreground">
      Mobile number
      <input
        inputMode="tel"
        className="mt-1 h-11 w-full rounded-md border border-input bg-card px-3 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        placeholder="+91 90000 00000"
      />
    </label>
    <p className="text-xs text-ink-3">Fees start at Rs 8,500 / month. The school usually replies within a day.</p>
  </div>
);

const enquiryFooter = (
  <div className="flex gap-3">
    <Button variant="whatsapp" fullWidth leftIcon={<Phone className="h-4 w-4" />}>
      Call now
    </Button>
    <Button variant="primary" fullWidth elevated>
      Send enquiry
    </Button>
  </div>
);

/** Default open path — tap the trigger to slide the enquiry sheet up. */
export const Playground: Story = {
  args: {
    trigger: <Button variant="primary" elevated>Enquire now</Button>,
    children: enquiryBody,
    footer: enquiryFooter
  }
};

/** The primary use: a call-back / enquiry form with a pinned, safe-area-aware CTA row. */
export const EnquiryForm: Story = {
  args: {
    trigger: <Button variant="primary" fullWidth elevated>Enquire on this preschool</Button>,
    children: enquiryBody,
    footer: enquiryFooter
  },
  parameters: { layout: "padded" },
  decorators: [(S) => <div className="w-[380px]"><S /></div>]
};

/** Filter panel — no footer; the handle + scrollable body do the work. */
export const FilterPanel: Story = {
  args: {
    title: "Filter preschools",
    description: "Bengaluru · 214 results",
    trigger: (
      <Button variant="secondary" leftIcon={<SlidersHorizontal className="h-4 w-4" />}>
        Filters
      </Button>
    ),
    footer: undefined,
    children: (
      <div className="space-y-5 py-1">
        {[
          { label: "Curriculum", opts: ["Montessori", "Play-way", "CBSE-aligned", "Waldorf"] },
          { label: "Fees / month", opts: ["Under Rs 8k", "Rs 8k–15k", "Rs 15k–25k", "Rs 25k+"] },
          { label: "Status", opts: ["Verified", "Claimed", "Unclaimed"] }
        ].map((g) => (
          <div key={g.label}>
            <p className="mb-2 text-sm font-semibold text-foreground">{g.label}</p>
            <div className="flex flex-wrap gap-2">
              {g.opts.map((o) => (
                <button
                  key={o}
                  className="rounded-full border border-line bg-card px-3 py-1.5 text-sm text-ink-2 transition-colors hover:border-primary hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  }
};

/** Snap points — opens at 45% height, drag up to expand to full. */
export const WithSnapPoints: Story = {
  args: {
    title: "Nearby preschools",
    description: "Drag up to see more",
    snapPoints: [0.45, 0.95],
    trigger: (
      <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />}>
        Browse map results
      </Button>
    ),
    footer: undefined,
    children: (
      <ul className="divide-y divide-line py-1">
        {[
          ["Sunshine Montessori", "Koramangala · Rs 8.5k/mo · Verified"],
          ["Little Scholars Play School", "Indiranagar · Rs 12k/mo · Claimed"],
          ["Bloom Preschool", "HSR Layout · Rs 9.2k/mo · Verified"],
          ["Tiny Tots Academy", "Whitefield · Rs 7k/mo · Unclaimed"],
          ["Green Meadows Kids", "JP Nagar · Rs 14k/mo · Claimed"],
          ["Kidzee Jayanagar", "Jayanagar · Rs 10k/mo · Verified"]
        ].map(([name, meta]) => (
          <li key={name} className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold text-foreground">{name}</p>
              <p className="truncate text-sm text-ink-3">{meta}</p>
            </div>
            <Button variant="tertiary" size="sm">View</Button>
          </li>
        ))}
      </ul>
    )
  }
};

/** Controlled — parent owns `open`; here a button toggles it and state is mirrored. */
export const Controlled: Story = {
  args: { children: null },
  parameters: { controls: { disable: true } },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex flex-col items-center gap-3">
        <Button variant="primary" onClick={() => setOpen(true)}>
          Book a visit
        </Button>
        <p className="text-sm text-ink-3">Sheet is {open ? "open" : "closed"}</p>
        <BottomSheet
          {...args}
          open={open}
          onOpenChange={setOpen}
          title="Book a school visit"
          description="Sunshine Montessori · Koramangala"
          footer={
            <Button variant="primary" fullWidth elevated onClick={() => setOpen(false)}>
              Confirm slot
            </Button>
          }
        >
          <div className="space-y-2 py-1">
            {["Mon 6 Jul · 10:00 AM", "Tue 7 Jul · 11:30 AM", "Thu 9 Jul · 4:00 PM"].map((slot) => (
              <button
                key={slot}
                className="flex w-full items-center justify-between rounded-lg border border-line bg-card px-4 py-3 text-left text-[15px] text-foreground transition-colors hover:border-primary hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {slot}
                <CalendarCheck className="h-4 w-4 text-primary" aria-hidden />
              </button>
            ))}
          </div>
        </BottomSheet>
      </div>
    );
  }
};
