"use client";

import { type ReactNode } from "react";
import {
  ArrowRight,
  Baby,
  BadgeCheck,
  CalendarCheck,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Wallet
} from "lucide-react";
import { SiteHeader, type SiteHeaderProps } from "@/components/organisms/SiteHeader";
import { SearchFilterBar, type SearchFilterValue } from "@/components/organisms/SearchFilterBar";
import {
  SimilarSchoolsCarousel,
  type SimilarSchool
} from "@/components/organisms/SimilarSchoolsCarousel";
import { Footer } from "@/components/organisms/Footer";
import { Badge } from "@/components/atoms/Badge";
import { cn } from "@/lib/utils";

/**
 * HomePage — the Super Schools parent-facing landing page **template**.
 *
 * Composition (top → bottom): global {@link SiteHeader} · a hero band with the
 * value proposition and an embedded {@link SearchFilterBar} · a "how we rank"
 * strip of transparent **ranking-tier cards** (Tier S/A/B/C, tokens
 * `tier-{s,a,b,c}`) · a grid of **category tiles** that deep-link into filtered
 * listings · a featured {@link SimilarSchoolsCarousel} ("Popular preschools near
 * you") · and the brand-blue {@link Footer}. All content is mockable via props so
 * the template stays a faithful, functional preview of the live homepage.
 */

/** One transparent ranking-tier explainer card. */
export interface RankingTier {
  /** Tier key — drives the token colour (`tier-{s,a,b,c}`). */
  tier: "s" | "a" | "b" | "c";
  /** Human label, e.g. "Tier S". */
  label: string;
  /** One-word intent, e.g. "Exceptional". */
  intent: string;
  /** Short description of what earns this tier. */
  description: string;
  /** Approximate share of schools in this tier, e.g. "Top 5%". */
  share?: string;
}

/** One category tile linking into a pre-filtered listing. */
export interface CategoryTile {
  /** Tile label, e.g. "Montessori preschools". */
  label: string;
  /** Supporting line under the label. */
  hint: string;
  /** Destination href. */
  href: string;
  /** Leading icon. */
  icon: ReactNode;
}

export interface HomePageProps {
  /** City the homepage is localised to (used across headings). @default "Bengaluru" */
  city?: string;
  /** Props forwarded to the global {@link SiteHeader}. */
  header?: SiteHeaderProps;
  /** Hero eyebrow pill text. */
  heroEyebrow?: string;
  /** Hero headline (the city is appended automatically). */
  heroTitle?: string;
  /** Hero supporting paragraph. */
  heroSubtitle?: string;
  /** Cover image shown beside the hero copy on wide screens. */
  heroImageSrc?: string;
  /** Result count surfaced under the hero search bar. */
  resultsCount?: number;
  /** Ranking-tier explainer cards. */
  rankingTiers?: RankingTier[];
  /** Category tiles for the "Explore" grid. */
  categories?: CategoryTile[];
  /** Featured schools for the carousel. */
  featuredSchools?: SimilarSchool[];
  /** Heading for the featured carousel. */
  featuredHeading?: string;
  /** Fired when the hero search commits (any apply/toggle/sort). */
  onSearch?: (value: SearchFilterValue) => void;
  /** Fired when a featured card's save heart toggles. */
  onSaveToggle?: (id: string, saved: boolean) => void;
}

const TIER_ACCENT = {
  s: { chip: "bg-tier-s/10 text-tier-s", bar: "bg-tier-s", ring: "group-hover:border-tier-s/40" },
  a: { chip: "bg-tier-a/10 text-tier-a", bar: "bg-tier-a", ring: "group-hover:border-tier-a/40" },
  b: { chip: "bg-tier-b/10 text-tier-b", bar: "bg-tier-b", ring: "group-hover:border-tier-b/40" },
  c: { chip: "bg-tier-c/10 text-tier-c", bar: "bg-tier-c", ring: "group-hover:border-tier-c/40" }
} as const;

const DEFAULT_TIERS: RankingTier[] = [
  {
    tier: "s",
    label: "Tier S",
    intent: "Exceptional",
    share: "Top 5%",
    description: "Outstanding safety, warm caregiving and consistently glowing parent reviews across every visit."
  },
  {
    tier: "a",
    label: "Tier A",
    intent: "Excellent",
    share: "Top 20%",
    description: "Strong routines and ratios with a well-structured day and dependable, verified staff."
  },
  {
    tier: "b",
    label: "Tier B",
    intent: "Very good",
    share: "Top 45%",
    description: "Solid fundamentals and happy families, with a couple of areas still growing."
  },
  {
    tier: "c",
    label: "Tier C",
    intent: "Worth a look",
    share: "Meets our bar",
    description: "Clears every safety and care essential — a fair option to shortlist and visit."
  }
];

const DEFAULT_CATEGORIES: CategoryTile[] = [
  {
    label: "Montessori preschools",
    hint: "Child-led, mixed-age classrooms",
    href: "/bengaluru/preschools?curriculum=montessori",
    icon: <Sparkles className="h-5 w-5" aria-hidden />
  },
  {
    label: "Playgroup schools",
    hint: "Gentle first steps, ages 1.5–3",
    href: "/bengaluru/preschools?age=playgroup",
    icon: <Baby className="h-5 w-5" aria-hidden />
  },
  {
    label: "Preschools with daycare",
    hint: "Full-day care for working parents",
    href: "/bengaluru/preschools?amenity=daycare",
    icon: <Sun className="h-5 w-5" aria-hidden />
  },
  {
    label: "Accepting admissions",
    hint: "Open seats for the 2026 intake",
    href: "/bengaluru/preschools?admissions=open",
    icon: <CalendarCheck className="h-5 w-5" aria-hidden />
  },
  {
    label: "Budget preschools under ₹50K",
    hint: "Quality picks that stay affordable",
    href: "/bengaluru/preschools?fees=under-50k",
    icon: <Wallet className="h-5 w-5" aria-hidden />
  },
  {
    label: "Top-rated near you",
    hint: "Highest parent ratings in the city",
    href: "/bengaluru/preschools?sort=rating",
    icon: <Star className="h-5 w-5" aria-hidden />
  }
];

const DEFAULT_FEATURED: SimilarSchool[] = [
  {
    id: "sunshine-montessori",
    href: "/bengaluru/koramangala/sunshine-montessori-house",
    name: "Sunshine Montessori House",
    imageSrc: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80",
    location: "Koramangala, Bengaluru",
    rating: 4.7,
    reviewCount: 214,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    tier: "s",
    verified: true,
    tags: ["Montessori", "Ages 2–6"],
    feeFrom: 58000,
    feePeriod: "year"
  },
  {
    id: "little-lighthouse",
    href: "/bengaluru/whitefield/little-lighthouse-preschool",
    name: "Little Lighthouse Preschool",
    imageSrc: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80",
    location: "Whitefield, Bengaluru",
    rating: 4.6,
    reviewCount: 168,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    tier: "a",
    verified: true,
    tags: ["Playgroup", "Daycare"],
    feeFrom: 42000,
    feePeriod: "year"
  },
  {
    id: "greenwood",
    href: "/bengaluru/hsr-layout/greenwood-early-years",
    name: "Greenwood Early Years",
    imageSrc: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=600&q=80",
    location: "HSR Layout, Bengaluru",
    rating: 4.4,
    reviewCount: 124,
    admissionStatus: "Waitlist",
    admissionTone: "waitlist",
    tier: "a",
    tags: ["Play-led", "Nursery"],
    feeFrom: 47000,
    feePeriod: "year"
  },
  {
    id: "tinytown",
    href: "/bengaluru/indiranagar/tiny-town-preschool",
    name: "Tiny Town Preschool",
    imageSrc: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80",
    location: "Indiranagar, Bengaluru",
    rating: 4.5,
    reviewCount: 96,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    tier: "b",
    tags: ["Reggio", "Playgroup"],
    feeFrom: 39000,
    feePeriod: "year"
  },
  {
    id: "bloom",
    href: "/bengaluru/jayanagar/bloom-preschool-daycare",
    name: "Bloom Preschool & Daycare",
    imageSrc: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80",
    location: "Jayanagar, Bengaluru",
    rating: 4.3,
    reviewCount: 142,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    tier: "b",
    verified: true,
    tags: ["Full-day", "Nursery"],
    feeFrom: 36000,
    feePeriod: "year"
  }
];

/** Section wrapper — centred max-width column matching header/footer gutters. */
function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10", className)}>{children}</div>
  );
}

/** Small centred eyebrow + heading + optional lede for a section. */
function SectionHead({
  eyebrow,
  title,
  lede
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      {eyebrow && (
        <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.1em] text-primary">{eyebrow}</p>
      )}
      <h2 className="text-[26px] font-bold tracking-[-0.02em] text-foreground sm:text-[30px]">{title}</h2>
      {lede && <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{lede}</p>}
    </div>
  );
}

export function HomePage({
  city = "Bengaluru",
  header,
  heroEyebrow = "No paid rankings, ever",
  heroTitle = "Find safe, caring preschools",
  heroSubtitle = "A gentle first school, from playgroup to UKG. Compare on safety, daily routine, teacher warmth and distance from home — with honest, parent-first reviews.",
  heroImageSrc = "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=900&q=80",
  resultsCount = 486,
  rankingTiers = DEFAULT_TIERS,
  categories = DEFAULT_CATEGORIES,
  featuredSchools = DEFAULT_FEATURED,
  featuredHeading = "Popular preschools near you",
  onSearch,
  onSaveToggle
}: HomePageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-2 text-foreground">
      <SiteHeader {...header} />

      <main className="flex-1">
        {/* ---------------------------------------------------------------- Hero */}
        <section aria-labelledby="home-hero-title" className="border-b border-line bg-card">
          <Container className="py-10 sm:py-14 lg:py-16">
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[13px] font-semibold text-primary">
                  <ShieldCheck className="h-4 w-4" aria-hidden />
                  {heroEyebrow}
                </span>
                <h1
                  id="home-hero-title"
                  className="mt-4 text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[44px] lg:text-[48px]"
                >
                  {heroTitle}{" "}
                  <span className="text-primary">in {city}</span>
                </h1>
                <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ink-2">{heroSubtitle}</p>

                <div className="mt-7">
                  <SearchFilterBar resultsCount={resultsCount} onApply={onSearch} onChange={onSearch} />
                </div>

                <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-ink-2">
                  <li className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="h-4 w-4 text-primary" aria-hidden />
                    Verified profiles
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 text-rating" aria-hidden />
                    Real parent reviews
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <Wallet className="h-4 w-4 text-success" aria-hidden />
                    Transparent fees
                  </li>
                </ul>
              </div>

              {/* Hero media — decorative, hidden on small screens */}
              <div className="relative hidden lg:block">
                <div className="overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-ds">
                  <img
                    src={heroImageSrc}
                    alt=""
                    aria-hidden
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 shadow-ds-lg">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-tier-s/10 text-tier-s">
                    <Sparkles className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="leading-tight">
                    <p className="tabular text-[17px] font-bold text-foreground">{resultsCount}</p>
                    <p className="text-[13px] text-ink-3">preschools indexed</p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* -------------------------------------------------- Ranking tier cards */}
        <section aria-labelledby="home-rank-title">
          <Container className="py-12 sm:py-16">
            <SectionHead
              eyebrow="How we rank"
              title="Every preschool earns its tier"
              lede="No school has ever paid to rank. We score each preschool on safety, care, routine, distance and verified parent reviews — then place it into a transparent tier."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {rankingTiers.map((t) => {
                const accent = TIER_ACCENT[t.tier];
                return (
                  <article
                    key={t.tier}
                    className={cn(
                      "group relative flex flex-col overflow-hidden rounded-xl border border-line bg-card p-5 shadow-ds-sm transition-all duration-200",
                      "hover:-translate-y-0.5 hover:shadow-ds",
                      accent.ring
                    )}
                  >
                    <span className={cn("absolute inset-x-0 top-0 h-1", accent.bar)} aria-hidden />
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <Badge className={cn("border-transparent font-bold", accent.chip)}>{t.label}</Badge>
                      {t.share && <span className="text-[12px] font-semibold text-ink-3">{t.share}</span>}
                    </div>
                    <h3 className="text-[17px] font-bold tracking-[-0.01em] text-foreground">{t.intent}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{t.description}</p>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ---------------------------------------------------- Category tiles */}
        <section aria-labelledby="home-cat-title" className="border-y border-line bg-card">
          <Container className="py-12 sm:py-16">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.1em] text-primary">Browse by</p>
                <h2
                  id="home-cat-title"
                  className="text-[26px] font-bold tracking-[-0.02em] text-foreground sm:text-[30px]"
                >
                  Explore preschools in {city}
                </h2>
              </div>
              <a
                href={`/${city.toLowerCase()}/preschools`}
                className="hidden shrink-0 items-center gap-1 text-[14px] font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:inline-flex"
              >
                View all
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className={cn(
                    "group flex items-center gap-4 rounded-xl border border-line bg-card p-4 shadow-ds-sm transition-all duration-200 outline-none",
                    "hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-ds",
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  )}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    {c.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-bold text-foreground">{c.label}</span>
                    <span className="mt-0.5 block truncate text-[13px] text-ink-3">{c.hint}</span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-ink-4 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden
                  />
                </a>
              ))}
            </div>
          </Container>
        </section>

        {/* ----------------------------------------------- Featured carousel */}
        <section aria-label={featuredHeading}>
          <Container className="py-12 sm:py-16">
            <SimilarSchoolsCarousel
              className="border-t-0 pt-0"
              heading={featuredHeading}
              subheading={`Highest-rated preschools accepting admissions across ${city}.`}
              browseAllHref={`/${city.toLowerCase()}/preschools`}
              browseAllLabel={`Browse all in ${city}`}
              schools={featuredSchools}
              onSaveToggle={onSaveToggle}
            />
          </Container>
        </section>

        {/* ------------------------------------------------------ Claim banner */}
        <section className="bg-primary text-white">
          <Container className="flex flex-col items-start gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[22px] font-bold tracking-[-0.02em]">Own or manage a preschool?</h2>
              <p className="mt-1 max-w-xl text-sm text-white/85">
                Claim your profile to keep fees, photos and admissions up to date — reach thousands of {city} parents.
              </p>
            </div>
            <a
              href="/for-schools/claim"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary outline-none transition-colors hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Claim your profile
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
