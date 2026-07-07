import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { SiteHeader } from "@/components/organisms/SiteHeader";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/SiteHeader.tsx";

/**
 * `SiteHeader` is the global user-side top bar — brand logo, primary section nav,
 * a Saved control with a live count, a primary CTA and a mobile hamburger that
 * opens a right-hand drawer/sheet. It composes the `Button` and `Badge` atoms.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Brand | Logo mark + wordmark, links home. |
 * | Primary nav | Section links (Preschools / Day Schools / Boarding / Jobs); collapses into the drawer below `lg`. |
 * | Saved | Heart control with a `Badge` count; hidden badge when empty. |
 * | CTA | Elevated primary action (Sign up free). |
 * | Drawer | Radix Dialog sheet with grouped nav + Sign in / Sign up footer. |
 *
 * ### When to use
 * As the persistent chrome across every user-facing page (listing, detail, saved,
 * compare). It is `sticky` so nav + CTA stay reachable while scrolling.
 *
 * ### Accessibility
 * Semantic `<header>`/`<nav>`, `aria-current="page"` on the active link,
 * `aria-label` on the icon-only Saved + hamburger controls, and a Radix drawer
 * that traps focus, restores it to the trigger, and dismisses on `Escape` /
 * overlay click.
 */
const meta = {
  title: "Organisms/SiteHeader",
  component: SiteHeader,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Sticky global top bar: brand, section nav, Saved count, primary CTA, and a mobile hamburger drawer (Radix Dialog). Composes Button + Badge."
      }
    }
  },
  argTypes: {
    brandName: { description: "Brand wordmark.", control: "text", table: { defaultValue: { summary: "SuperSchools" } } },
    brandHref: { description: "Logo destination.", control: "text", table: { defaultValue: { summary: "/" } } },
    navLinks: { description: "Primary section links.", control: "object" },
    savedCount: { description: "Saved-schools count on the heart + drawer link.", control: { type: "number", min: 0 }, table: { defaultValue: { summary: "0" } } },
    savedHref: { description: "Saved control href.", control: "text", table: { defaultValue: { summary: "/saved" } } },
    ctaLabel: { description: "Primary CTA label.", control: "text", table: { defaultValue: { summary: "Sign up free" } } },
    defaultDrawerOpen: { description: "Open the mobile drawer on mount (preview only).", control: "boolean", table: { defaultValue: { summary: "false" } } },
    onSavedClick: { action: "saved", table: { disable: true } },
    onCtaClick: { action: "cta", table: { disable: true } },
    onSignInClick: { action: "signin", table: { disable: true } }
  },
  args: {
    brandName: "SuperSchools",
    brandHref: "/",
    savedCount: 3,
    ctaLabel: "Sign up free",
    onSavedClick: fn(),
    onCtaClick: fn(),
    onSignInClick: fn()
  }
} satisfies Meta<typeof SiteHeader>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Fully interactive — resize the preview below `lg` to reveal the hamburger drawer. */
export const Playground: Story = {};

/** Signed-out visitor with saved schools — the default across listing/detail pages. */
export const Default: Story = {
  args: { savedCount: 3 }
};

/** Empty saved state — the count `Badge` is hidden entirely. */
export const NoSavedItems: Story = {
  args: { savedCount: 0 }
};

/** A parent mid-shortlist — high saved count renders on the heart control. */
export const ManySaved: Story = {
  args: { savedCount: 12 }
};

/** Active section highlighted via `aria-current` — here the user is browsing Day Schools. */
export const DaySchoolsActive: Story = {
  args: {
    savedCount: 5,
    navLinks: [
      { label: "Preschools", href: "/preschools" },
      { label: "Day Schools", href: "/day-schools", active: true },
      { label: "Boarding", href: "/boarding-schools" },
      { label: "Jobs", href: "/jobs" }
    ]
  }
};

/** The mobile drawer, opened on mount, over a phone-width viewport. */
export const MobileDrawerOpen: Story = {
  args: { savedCount: 4, defaultDrawerOpen: true },
  parameters: { viewport: { defaultViewport: "mobile1" } }
};

/** Sticky in context — scroll the page and the header pins to the top. */
export const StickyInContext: Story = {
  args: { savedCount: 2 },
  render: (args) => (
    <div>
      <SiteHeader {...args} />
      <div className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="mb-3 text-2xl font-bold tracking-[-0.02em] text-foreground">Sunshine Montessori, Koramangala</h1>
        <p className="mb-6 text-[15px] text-ink-2">Verified preschool · Ages 2–6 · Fees from ₹85,000/yr · Bengaluru</p>
        {Array.from({ length: 12 }).map((_, i) => (
          <p key={i} className="mb-4 text-[15px] leading-relaxed text-ink-2">
            Play-based Montessori curriculum with trained educators, secure campus and daily activity updates for
            parents. Scroll to keep the sticky header pinned to the top of the viewport.
          </p>
        ))}
      </div>
    </div>
  )
};
