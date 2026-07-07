import type { Meta, StoryObj } from "@storybook/react";
import { CalendarClock, GraduationCap, Info, Star, Wallet } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
  type TabItem
} from "@/components/molecules/Tabs";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/Tabs.tsx";

/**
 * `Tabs` is the **underline-style section switcher** used on the Super Schools
 * preschool detail page — the sub-navigation that flips between Overview, Fees,
 * Admissions and Reviews without a page reload.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `TabsList` | The horizontal bar with a bottom hairline; scrolls on overflow. |
 * | `TabsTrigger` | A single tab — ink-3 when idle, brand text + 2px brand underline when active. |
 * | `TabsContent` | The panel shown for the active tab; fades in on switch. |
 *
 * ### When to use
 * Peer sections of one entity that a user reads one-at-a-time. For navigating to a
 * different page use links; for a small set of mutually-exclusive filters use a
 * segmented control.
 *
 * ### Accessibility
 * Built on Radix Tabs: `role="tablist"/"tab"/"tabpanel"` wiring, `aria-selected`,
 * roving-tabindex arrow-key navigation, `Home`/`End` support, and a visible
 * `focus-visible` ring. Icon labels are paired with text so no `aria-label` is needed.
 */
const meta = {
  title: "Molecules/Tabs",
  component: Tabs,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Underline-style, keyboard-navigable tab switcher (Radix Tabs). Pass an `items` array to the convenience `Tabs`, or compose the `TabsRoot`/`TabsList`/`TabsTrigger`/`TabsContent` primitives."
      }
    }
  },
  argTypes: {
    items: { description: "The tabs to render, in order.", control: false },
    defaultValue: {
      description: "Uncontrolled initial tab (defaults to the first item).",
      control: "text",
      table: { type: { summary: "string" } }
    },
    value: { description: "Controlled active tab value.", control: false, table: { disable: true } },
    onValueChange: { description: "Fires with the new value on tab change.", action: "valueChange", table: { disable: true } },
    orientation: {
      description: "Tab bar orientation.",
      control: "inline-radio",
      options: ["horizontal", "vertical"],
      table: { defaultValue: { summary: "horizontal" } }
    },
    listClassName: { control: false },
    className: { control: false }
  },
  args: {}
} satisfies Meta<typeof Tabs>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

const detailItems: TabItem[] = [
  {
    value: "overview",
    label: "Overview",
    icon: <Info className="h-4 w-4" aria-hidden />,
    content: (
      <div className="max-w-prose space-y-3">
        <h3 className="text-base font-bold tracking-[-0.02em] text-foreground">
          Sunshine Montessori, Koramangala
        </h3>
        <p>
          A play-based Montessori preschool for ages 2–6 in Bengaluru, with mixed-age
          classrooms, a 1:8 teacher ratio and an outdoor discovery garden. Open
          8:30 AM–3:30 PM, Monday to Friday.
        </p>
      </div>
    )
  },
  {
    value: "fees",
    label: "Fees",
    icon: <Wallet className="h-4 w-4" aria-hidden />,
    content: (
      <ul className="max-w-prose space-y-2">
        <li className="flex justify-between border-b border-line py-2">
          <span>Nursery (age 2–3)</span>
          <span className="tabular font-semibold text-foreground">₹92,000 / yr</span>
        </li>
        <li className="flex justify-between border-b border-line py-2">
          <span>LKG (age 3–4)</span>
          <span className="tabular font-semibold text-foreground">₹1,04,000 / yr</span>
        </li>
        <li className="flex justify-between py-2">
          <span>UKG (age 4–5)</span>
          <span className="tabular font-semibold text-foreground">₹1,12,000 / yr</span>
        </li>
      </ul>
    )
  },
  {
    value: "admissions",
    label: "Admissions",
    icon: <GraduationCap className="h-4 w-4" aria-hidden />,
    content: (
      <div className="max-w-prose space-y-2">
        <p>Admissions for the 2026–27 session are open until 31 August 2026.</p>
        <p className="text-ink-3">
          Submit an enquiry, attend a campus visit, then complete the registration form
          with your child's birth certificate and two photographs.
        </p>
      </div>
    )
  },
  {
    value: "reviews",
    label: "Reviews",
    icon: <Star className="h-4 w-4" aria-hidden />,
    content: (
      <div className="max-w-prose space-y-2">
        <p className="flex items-center gap-2">
          <Star className="h-4 w-4 fill-rating text-rating" aria-hidden />
          <span className="font-semibold text-foreground">4.7</span>
          <span className="text-ink-3">· 128 parent reviews</span>
        </p>
        <p>
          "Warm, attentive teachers and a genuinely child-led approach. Our daughter
          settled in within a week." — Priya R., parent
        </p>
      </div>
    )
  }
];

/** The default detail-page sub-navigation. Try the arrow keys to move between tabs. */
export const Playground: Story = { args: { items: detailItems } };

/** A slim three-tab group — the common Overview / Fees / Reviews split. */
export const ThreeTabs: Story = {
  args: {
    items: [detailItems[0], detailItems[1], detailItems[3]]
  }
};

/** Opens on a later tab via `defaultValue`. */
export const DefaultToFees: Story = {
  args: { items: detailItems, defaultValue: "fees" }
};

/** Text-only tabs, no icons — for denser bars. */
export const WithoutIcons: Story = {
  args: {
    items: detailItems.map(({ icon: _icon, ...rest }) => rest)
  }
};

/** A disabled tab (Admissions) is skipped by keyboard navigation and not selectable. */
export const WithDisabledTab: Story = {
  args: {
    items: detailItems.map((item) =>
      item.value === "admissions" ? { ...item, disabled: true } : item
    )
  }
};

/** Overflowing labels scroll horizontally (scrollbar hidden) on a narrow container. */
export const ScrollingOverflow: Story = {
  parameters: { layout: "centered" },
  args: {
    items: [
      ...detailItems,
      {
        value: "facilities",
        label: "Facilities & Safety",
        icon: <CalendarClock className="h-4 w-4" aria-hidden />,
        content: <p>CCTV-monitored campus, on-site nurse, and child-safe play equipment.</p>
      }
    ]
  },
  decorators: [(S) => <div className="w-80"><S /></div>]
};

/**
 * Full composition with the primitives — use when you need custom bar layout or to
 * place content outside the panel flow.
 */
export const Composed: Story = {
  args: { items: [] },
  parameters: { controls: { disable: true } },
  render: () => (
    <TabsRoot defaultValue="overview" className="w-full max-w-xl">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="fees">Fees</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        Play-based Montessori for ages 2–6 in Koramangala, Bengaluru.
      </TabsContent>
      <TabsContent value="fees">
        <span className="tabular font-semibold text-foreground">₹92,000</span> – ₹1,12,000 per year.
      </TabsContent>
      <TabsContent value="reviews">Rated 4.7 across 128 verified parent reviews.</TabsContent>
    </TabsRoot>
  )
};
