"use client";

import { ReactNode, useState } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import {
  ChevronDown,
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  MapPin,
  Twitter,
  Youtube
} from "lucide-react";
import { SelectContent, SelectItem } from "@/components/atoms/Select";
import { cn } from "@/lib/utils";

/**
 * Footer — the global brand-blue site footer organism for the Super Schools
 * parent-facing site. Composes a brand + support/help card row, four columns of
 * navigation links, a locale (language / country) `Select` pair and a social
 * row, then collapses gracefully from a 2-up top row + 4-col link grid on
 * desktop down to a single column + 2-col link grid on mobile.
 *
 * It reuses the design-system `Select` panel primitives (`SelectContent` /
 * `SelectItem`) for the locale dropdowns so they stay keyboard-operable and
 * screen-reader friendly, with white-on-blue ghost triggers that match the
 * footer surface.
 */

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  /** Column heading (rendered uppercase, tracked). */
  title: string;
  links: FooterLink[];
}

export interface FooterSocial {
  /** Accessible label for the icon-only link, e.g. "Instagram". */
  label: string;
  href: string;
  icon: ReactNode;
}

export interface LocaleOption {
  label: string;
  value: string;
}

export interface FooterProps {
  /** Wordmark text shown as the footer logo. */
  brandName?: string;
  /** Short description paragraph under the wordmark. */
  lede?: string;
  /** Primary (solid white) CTA in the brand column. */
  claimCta?: FooterLink;
  /** Help/support card heading. */
  helpTitle?: string;
  /** Help/support card body text. */
  helpText?: string;
  /** Help/support card (ghost) CTA. */
  helpCta?: FooterLink;
  /** The four (or more) link columns. */
  columns?: FooterColumn[];
  /** Language options for the locale Select. */
  languages?: LocaleOption[];
  /** Country options for the locale Select. */
  countries?: LocaleOption[];
  /** Controlled/initial language value. */
  defaultLanguage?: string;
  /** Controlled/initial country value. */
  defaultCountry?: string;
  /** Fired when language or country changes. */
  onLocaleChange?: (next: { language: string; country: string }) => void;
  /** Social media links (icon-only). */
  socials?: FooterSocial[];
  /** Copyright / legal line. */
  copyright?: string;
  className?: string;
}

export const DEFAULT_FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "For parents",
    links: [
      { label: "Search schools", href: "/search" },
      { label: "Tax savings calculator", href: "/tools/tax-savings" },
      { label: "Visit checklist", href: "/tools/visit-checklist" },
      { label: "Preschool readiness", href: "/guides/getting-ready" }
    ]
  },
  {
    title: "For schools",
    links: [
      { label: "Claim your profile", href: "/for-schools/claim" },
      { label: "List your preschool", href: "/for-schools/list" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" }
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
];

export const DEFAULT_FOOTER_SOCIALS: FooterSocial[] = [
  { label: "Twitter", href: "https://twitter.com/superschools", icon: <Twitter className="h-4 w-4" aria-hidden /> },
  { label: "Instagram", href: "https://instagram.com/superschools", icon: <Instagram className="h-4 w-4" aria-hidden /> },
  { label: "Facebook", href: "https://facebook.com/superschools", icon: <Facebook className="h-4 w-4" aria-hidden /> },
  { label: "LinkedIn", href: "https://linkedin.com/company/superschools", icon: <Linkedin className="h-4 w-4" aria-hidden /> },
  { label: "YouTube", href: "https://youtube.com/@superschools", icon: <Youtube className="h-4 w-4" aria-hidden /> }
];

const DEFAULT_LANGUAGES: LocaleOption[] = [
  { label: "English", value: "en" },
  { label: "हिन्दी", value: "hi" },
  { label: "मराठी", value: "mr" },
  { label: "ಕನ್ನಡ", value: "kn" },
  { label: "தமிழ்", value: "ta" }
];

const DEFAULT_COUNTRIES: LocaleOption[] = [
  { label: "India", value: "in" },
  { label: "United Arab Emirates", value: "ae" },
  { label: "Singapore", value: "sg" }
];

/** A white-on-blue ghost locale dropdown built on the DS Select panel. */
function LocaleSelect({
  label,
  icon,
  value,
  onValueChange,
  options
}: {
  label: string;
  icon: ReactNode;
  value: string;
  onValueChange: (value: string) => void;
  options: LocaleOption[];
}) {
  return (
    <SelectPrimitive.Root value={value} onValueChange={onValueChange}>
      <SelectPrimitive.Trigger
        aria-label={label}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-white/35 bg-transparent px-3.5 py-2 text-[13px] font-medium text-white outline-none transition-colors",
          "hover:border-white/55 hover:bg-white/10",
          "focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary",
          "data-[state=open]:border-white/65 data-[state=open]:bg-white/[0.14]"
        )}
      >
        <span className="text-white/80">{icon}</span>
        <SelectPrimitive.Value />
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="h-4 w-4 text-white/80 transition-transform data-[state=open]:rotate-180" aria-hidden />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectContent className="min-w-[9rem]">
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectPrimitive.Root>
  );
}

/** A solid/ghost pill button styled for the brand-blue footer surface. */
function FooterButton({
  href,
  variant,
  children
}: {
  href: string;
  variant: "solid" | "ghost";
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full border px-[22px] py-[11px] text-sm font-semibold transition-colors outline-none",
        "focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary",
        variant === "solid"
          ? "border-transparent bg-white text-primary hover:bg-white/90"
          : "border-white/35 bg-white/10 text-white hover:bg-white/[0.18]"
      )}
    >
      {children}
    </a>
  );
}

export function Footer({
  brandName = "SuperSchools",
  lede = "SuperSchools is India's parent-first school discovery and comparison platform — search preschools, daycare centres, day schools, boarding schools and tutors with verified profiles, transparent fees and parent reviews.",
  claimCta = { label: "Claim school profile", href: "/for-schools/claim" },
  helpTitle = "Need help choosing a school?",
  helpText = "Our admissions support team can help you shortlist schools, compare fees and book visits.",
  helpCta = { label: "Get free admissions help", href: "/guides/admissions" },
  columns = DEFAULT_FOOTER_COLUMNS,
  languages = DEFAULT_LANGUAGES,
  countries = DEFAULT_COUNTRIES,
  defaultLanguage = "en",
  defaultCountry = "in",
  onLocaleChange,
  socials = DEFAULT_FOOTER_SOCIALS,
  copyright = "© 2026 GoSuper AI Learning Solutions Private Limited. All rights reserved.",
  className
}: FooterProps) {
  const [language, setLanguage] = useState(defaultLanguage);
  const [country, setCountry] = useState(defaultCountry);

  const handleLanguage = (value: string) => {
    setLanguage(value);
    onLocaleChange?.({ language: value, country });
  };
  const handleCountry = (value: string) => {
    setCountry(value);
    onLocaleChange?.({ language, country: value });
  };

  return (
    <footer
      aria-labelledby="ss-footer-heading"
      className={cn("bg-primary pb-7 pt-14 text-white", className)}
    >
      <h2 id="ss-footer-heading" className="sr-only">
        Site footer
      </h2>

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* TOP: brand + help card */}
        <div className="mb-9 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2">
          <div className="flex flex-col items-start gap-[18px] md:pr-10">
            <a
              href="/"
              aria-label={`${brandName} home`}
              className="inline-flex items-center text-[28px] font-extrabold leading-none tracking-[-0.02em] text-white outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              {brandName}
            </a>
            <p className="m-0 max-w-[560px] text-sm leading-relaxed text-white/90">{lede}</p>
            <FooterButton href={claimCta.href} variant="solid">
              {claimCta.label}
            </FooterButton>
          </div>

          <aside className="flex flex-col items-start gap-3 rounded-[18px] border border-white/[0.18] bg-white/[0.08] p-6 sm:p-7">
            <h3 className="m-0 text-lg font-bold tracking-[-0.02em] text-white">{helpTitle}</h3>
            <p className="m-0 text-sm leading-relaxed text-white/[0.86]">{helpText}</p>
            <FooterButton href={helpCta.href} variant="ghost">
              {helpCta.label}
            </FooterButton>
          </aside>
        </div>

        <hr className="mb-8 border-0 border-t border-white/[0.18]" />

        {/* MIDDLE: 4 link columns */}
        <nav aria-label="Footer navigation" className="mb-8 grid grid-cols-2 gap-x-7 gap-y-8 md:grid-cols-4">
          {columns.map((col) => (
            <section key={col.title}>
              <h4 className="mb-[18px] text-[13px] font-bold uppercase tracking-[0.08em] text-white">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="rounded-sm text-sm text-white/90 outline-none transition-colors hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>

        <hr className="mb-8 border-0 border-t border-white/[0.18]" />

        {/* BOTTOM: copyright + locale + social */}
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row md:gap-6">
          <p className="m-0 text-center text-[13px] text-white/[0.78] md:text-left">{copyright}</p>

          <div className="flex flex-col items-center gap-4 md:flex-row md:justify-end">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <LocaleSelect
                label="Language"
                icon={<Globe className="h-4 w-4" aria-hidden />}
                value={language}
                onValueChange={handleLanguage}
                options={languages}
              />
              <LocaleSelect
                label="Country"
                icon={<MapPin className="h-4 w-4" aria-hidden />}
                value={country}
                onValueChange={handleCountry}
                options={countries}
              />
            </div>

            <ul aria-label="Social media" className="flex items-center gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/35 text-white outline-none transition-colors hover:border-white/60 hover:bg-white/[0.12] focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
