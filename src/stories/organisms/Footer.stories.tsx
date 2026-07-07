import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Footer } from "@/components/organisms/Footer";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/organisms/Footer.tsx";

/**
 * `Footer` is the global **brand-blue** site footer organism for the parent-facing
 * Super Schools site.
 *
 * ### Anatomy
 * | Region | Contents |
 * | --- | --- |
 * | **Top** | Wordmark + lede + solid "Claim school profile" CTA, beside a translucent **help/support card** with a ghost CTA. |
 * | **Middle** | Four columns of navigation links (For parents / For schools / Company / Support). |
 * | **Bottom** | Copyright, a **language + country `Select`** pair (white-on-blue ghost triggers on the DS Select panel) and an icon-only **social row**. |
 *
 * ### When to use
 * Mount once at the bottom of every marketing / discovery page. Pass `columns`,
 * `socials`, `languages` and `countries` to localise; wire `onLocaleChange` to
 * your i18n router.
 *
 * ### Responsive
 * The top row is 2-up on desktop and stacks on mobile; the link grid goes
 * 4-col → 2-col; the bottom row stacks and centres under `md`.
 *
 * ### Accessibility
 * Semantic `<footer>` labelled by an `sr-only` heading, `<nav aria-label>` around
 * the columns, `aria-label` on every icon-only social link and on both locale
 * triggers (which are keyboard-operable Radix Selects with a visible focus ring).
 */
const meta = {
  title: "Organisms/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Global brand-blue footer: brand + help/support card, four link columns, a language/country Select pair and a social row. Fully responsive and keyboard accessible."
      }
    }
  },
  argTypes: {
    brandName: { description: "Wordmark text shown as the logo.", control: "text", table: { defaultValue: { summary: "SuperSchools" } } },
    lede: { description: "Short description under the wordmark.", control: "text" },
    claimCta: { description: "Primary (solid white) CTA in the brand column.", control: "object" },
    helpTitle: { description: "Help/support card heading.", control: "text" },
    helpText: { description: "Help/support card body text.", control: "text" },
    helpCta: { description: "Ghost CTA in the help/support card.", control: "object" },
    columns: { description: "Navigation link columns.", control: "object" },
    languages: { description: "Language options for the locale Select.", control: "object" },
    countries: { description: "Country options for the locale Select.", control: "object" },
    defaultLanguage: { description: "Initial language value.", control: "text", table: { defaultValue: { summary: "en" } } },
    defaultCountry: { description: "Initial country value.", control: "text", table: { defaultValue: { summary: "in" } } },
    copyright: { description: "Legal / copyright line.", control: "text" },
    socials: { control: false },
    onLocaleChange: { action: "localeChange", table: { disable: true } },
    className: { control: false }
  },
  args: { onLocaleChange: fn() }
} satisfies Meta<typeof Footer>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Full default footer with all regions and real Super Schools content. */
export const Playground: Story = {};

/** Preschool-specific column set (calculators, checklists, readiness guides). */
export const PreschoolLinks: Story = {
  args: {
    lede:
      "Compare preschools and daycare centres in Bengaluru and Pune for ages 2–6 — verified profiles, fees shown before you call and honest parent reviews. No paid rankings.",
    columns: [
      {
        title: "For parents",
        links: [
          { label: "Search preschools", href: "/preschools" },
          { label: "Tax savings calculator", href: "/tools/tax-savings" },
          { label: "Visit checklist", href: "/tools/visit-checklist" },
          { label: "Fees & admissions guide", href: "/guides/fees" }
        ]
      },
      {
        title: "By city",
        links: [
          { label: "Preschools in Bengaluru", href: "/preschools/bengaluru" },
          { label: "Preschools in Pune", href: "/preschools/pune" },
          { label: "Daycare near me", href: "/daycare" }
        ]
      },
      {
        title: "For schools",
        links: [
          { label: "Claim your profile", href: "/for-schools/claim" },
          { label: "Get verified", href: "/for-schools/verify" }
        ]
      },
      {
        title: "Support",
        links: [
          { label: "Help centre", href: "/help" },
          { label: "Privacy policy", href: "/privacy" },
          { label: "Terms", href: "/terms" }
        ]
      }
    ]
  }
};

/** Locale pre-set to Hindi + UAE to show the controlled Select state. */
export const HindiUAE: Story = {
  args: { defaultLanguage: "hi", defaultCountry: "ae" }
};

/** Mobile viewport — top row and link grid collapse; bottom row stacks and centres. */
export const Mobile: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } }
};
