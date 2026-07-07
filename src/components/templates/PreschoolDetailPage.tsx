"use client";

import { type ReactNode } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Clock,
  Eye,
  Info,
  MapPin,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/atoms/Badge";
import { RatingStars } from "@/components/atoms/RatingStars";
import { Breadcrumb, type BreadcrumbItem } from "@/components/molecules/Breadcrumb";
import { QuickFactsStrip, type QuickFact } from "@/components/molecules/QuickFactsStrip";
import { Accordion, type AccordionItemData } from "@/components/molecules/Accordion";
import { EmailSignup } from "@/components/molecules/EmailSignup";
import { HeroGallery, type GalleryPhoto } from "@/components/organisms/HeroGallery";
import { ScrollSpySubnav, type ScrollSpyItem } from "@/components/organisms/ScrollSpySubnav";
import { QuickContactCard } from "@/components/organisms/QuickContactCard";
import {
  RatingSummary,
  type RatingDistributionBucket,
  type RatingReview,
  type RatingTheme,
} from "@/components/organisms/RatingSummary";
import { StickyCtaBar } from "@/components/organisms/StickyCtaBar";
import { Footer } from "@/components/organisms/Footer";
import { cn } from "@/lib/utils";

/**
 * Profile trust state. Themes the header badge, the quick-facts strip, the
 * enquiry CTAs (QuickContactCard + StickyCtaBar) and which trust sections show.
 * - `unclaimed` — school hasn't claimed the profile: data is from public sources,
 *   enquiry channels are disabled, and the page leads with fees.
 * - `claimed`   — the school owns the profile and answers enquiries.
 * - `verified`  — a SuperSchools team member has visited & verified the school;
 *   the strongest trust treatment and an extra verification band.
 */
export type ProfileState = "unclaimed" | "claimed" | "verified";

export interface PreschoolDetailPageProps {
  /** Trust state that themes badges, CTAs and visible trust sections. */
  profileState?: ProfileState;
  /** School display name shown in the H1. */
  schoolName?: string;
  /** Full locality line under the title (links to the map section). */
  locality?: string;
  /** One-line positioning statement, e.g. programme + age band. */
  tagline?: string;
  /** Overall parent rating, 0–5. */
  rating?: number;
  /** Total number of parent reviews. */
  reviewCount?: number;
  /** Formatted starting fee, e.g. "₹4,50,000". */
  fee?: string;
  /** Compact fee for the mobile sticky bar, e.g. "₹4.5L". */
  feeShort?: string;
  /** Academic year label for the admissions badge, e.g. "2026–27". */
  academicYear?: string;
  /** `tel:` number for the call channel. */
  phoneNumber?: string;
  /** wa.me deep link for the WhatsApp channel. */
  whatsappHref?: string;
  /** Ordered gallery photos (first 5 fill the desktop mosaic). */
  photos?: GalleryPhoto[];
  /** Fires when any primary Enquire CTA is pressed. */
  onEnquire?: () => void;
  /** Fires when the fee CTA (unclaimed) is pressed. */
  onSeeFees?: () => void;
  className?: string;
}

/* ------------------------------------------------------------------ *
 * Defaults — realistic Super Schools content (matches the detail HTML)
 * ------------------------------------------------------------------ */

const DEFAULT_PHOTOS: GalleryPhoto[] = [
  { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80", alt: "Bright Montessori classroom with wooden shelves", category: "Classroom" },
  { src: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=900&q=80", alt: "Children reading in the library corner", category: "Library" },
  { src: "https://images.unsplash.com/photo-1526634332515-d56c5fd16991?w=900&q=80", alt: "Outdoor play area with soft flooring", category: "Outdoor Play" },
  { src: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=900&q=80", alt: "Art and craft activity table", category: "Art Studio" },
  { src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&q=80", alt: "Nap and daycare room", category: "Daycare" },
  { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=80", alt: "Sensory learning materials", category: "Materials" },
];

const BREADCRUMBS: BreadcrumbItem[] = [
  { label: "Bengaluru", href: "/bengaluru" },
  { label: "Electronic City", href: "/bengaluru/electronic-city" },
  { label: "Preschools", href: "/bengaluru/electronic-city/preschools" },
  { label: "Starcare Preschool" },
];

const SUBNAV_ITEMS: ScrollSpyItem[] = [
  { id: "overview", label: "Overview" },
  { id: "fees", label: "Fees" },
  { id: "admissions", label: "Admissions" },
  { id: "safety", label: "Safety" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
];

const DISTRIBUTION: RatingDistributionBucket[] = [
  { stars: 5, count: 150 },
  { stars: 4, count: 38 },
  { stars: 3, count: 9 },
  { stars: 2, count: 3 },
  { stars: 1, count: 2 },
];

const THEMES: RatingTheme[] = [
  { key: "teachers", label: "Caring teachers", count: 96 },
  { key: "safety", label: "Safety", count: 71 },
  { key: "curriculum", label: "Montessori method", count: 54 },
  { key: "food", label: "Food & hygiene", count: 33 },
  { key: "communication", label: "Communication", count: 28 },
];

const REVIEWS: RatingReview[] = [
  { id: "r1", author: "Anjali R.", date: "February 2026 · Parent of Nursery", rating: 5, text: "The teachers genuinely know my daughter — settling in was smooth and the daily photo updates put me at ease. The Montessori materials are lovely and well kept.", themes: ["teachers", "curriculum", "communication"], sortDate: 202602 },
  { id: "r2", author: "Karthik M.", date: "January 2026 · Parent of Playgroup", rating: 5, text: "Small batch sizes and a real no-screen policy. Pickup security is strict — you need the OTP every single day, which I appreciate.", themes: ["safety", "teachers"], sortDate: 202601 },
  { id: "r3", author: "Sneha P.", date: "December 2025 · Parent of LKG", rating: 4, text: "Great early-years foundation and clean kitchen. Fees are on the higher side for the area but the daycare extension is genuinely useful for working parents.", themes: ["curriculum", "food"], sortDate: 202512 },
  { id: "r4", author: "Rahul D.", date: "November 2025 · Parent of Daycare", rating: 5, text: "Responsive on WhatsApp, warm staff, and the outdoor play area is shaded and safe. My son actually asks to go to school.", themes: ["communication", "safety"], sortDate: 202511 },
];

/* ------------------------------------------------------------------ *
 * Small building blocks
 * ------------------------------------------------------------------ */

function SpecGrid({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label} className="border-t border-line pt-3">
          <dt className="text-xs font-semibold uppercase tracking-[0.04em] text-ink-3">{label}</dt>
          <dd className="mt-1 text-[15px] font-semibold text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SectionAnchor({ id, children }: { id: string; children: ReactNode }) {
  // scroll-margin keeps the heading clear of the sticky subnav after a jump.
  return (
    <section id={id} className="scroll-mt-24">
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Per-state theming
 * ------------------------------------------------------------------ */

interface StateTheme {
  badge: ReactNode;
  facts: QuickFact[];
  claimStatus: "unclaimed" | "claimed" | "verified";
  enquiryEnabled: boolean;
  banner?: ReactNode;
  showVerificationBand: boolean;
}

function getStateTheme(profileState: ProfileState): StateTheme {
  if (profileState === "unclaimed") {
    return {
      claimStatus: "unclaimed",
      enquiryEnabled: false,
      badge: (
        <Badge variant="outline" icon={<Info className="h-3.5 w-3.5" aria-hidden />}>
          Unclaimed profile
        </Badge>
      ),
      facts: [
        { icon: <Info aria-hidden />, tone: "neutral", value: "Unclaimed profile", label: "Compiled from public sources" },
        { icon: <CalendarDays aria-hidden />, tone: "primary", value: "Founded 2008", label: "18 years in Electronic City" },
        { icon: <Eye aria-hidden />, tone: "neutral", value: "12,480 views", label: "Parents viewed in 30 days" },
      ],
      banner: (
        <div role="note" className="flex items-start gap-3 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-[13.5px] text-ink-2">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden />
          <p>
            This profile hasn&apos;t been claimed by the school yet, so enquiry replies aren&apos;t guaranteed. Details are compiled from public sources.{" "}
            <a href="/for-schools/claim" className="font-semibold text-primary underline underline-offset-2 hover:no-underline">
              Own this preschool? Claim it free.
            </a>
          </p>
        </div>
      ),
      showVerificationBand: false,
    };
  }

  if (profileState === "claimed") {
    return {
      claimStatus: "claimed",
      enquiryEnabled: true,
      badge: (
        <Badge variant="default" icon={<BadgeCheck className="h-3.5 w-3.5" aria-hidden />}>
          Claimed by school
        </Badge>
      ),
      facts: [
        { icon: <BadgeCheck aria-hidden />, tone: "primary", value: "Claimed profile", label: "Managed by the school" },
        { icon: <Clock aria-hidden />, tone: "success", value: "Responds in ~3 hrs", label: "Average enquiry reply" },
        { icon: <CalendarDays aria-hidden />, tone: "primary", value: "Founded 2008", label: "18 years in Electronic City" },
        { icon: <Users aria-hidden />, tone: "neutral", value: "1,247 enquiries", label: "Parents enquired in 30 days" },
      ],
      showVerificationBand: false,
    };
  }

  // verified
  return {
    claimStatus: "verified",
    enquiryEnabled: true,
    badge: (
      <Badge variant="success" icon={<ShieldCheck className="h-3.5 w-3.5" aria-hidden />}>
        Verified by SuperSchools
      </Badge>
    ),
    facts: [
      { icon: <ShieldCheck aria-hidden />, tone: "success", value: "Verified school", label: "SuperSchools team visited Feb 2026" },
      { icon: <Clock aria-hidden />, tone: "primary", value: "Responds in ~3 hrs", label: "Average enquiry reply" },
      { icon: <CalendarDays aria-hidden />, tone: "primary", value: "Founded 2008", label: "18 years in Electronic City" },
      { icon: <Users aria-hidden />, tone: "neutral", value: "1,247 enquiries", label: "Parents enquired in 30 days" },
    ],
    showVerificationBand: true,
  };
}

/* ------------------------------------------------------------------ *
 * Category accordion content (some rows adapt to trust state)
 * ------------------------------------------------------------------ */

function buildSections(profileState: ProfileState, fee: string): AccordionItemData[] {
  const verified = profileState === "verified";

  const sections: AccordionItemData[] = [
    {
      value: "overview",
      cat: "overview",
      title: "School Overview",
      subtitle: "Snapshot · Learning approach",
      children: (
        <div className="space-y-4">
          <p className="leading-relaxed text-ink-2">
            Starcare is a small, <strong className="text-foreground">Montessori-inspired preschool for ages 1.5 to 6</strong>, founded and led by Mrs. Priya Iyer in Electronic City Phase II since 2008. The day is built around quiet hands-on work, English-medium instruction with Hindi and Kannada exposure, and a strict no-screen-time policy.
          </p>
          <SpecGrid
            rows={[
              ["Programme", "Playgroup – UKG"],
              ["Age range", "1.5 – 6 years"],
              ["Curriculum", "Montessori-style"],
              ["Medium", "English (Hindi & Kannada exposure)"],
              ["Teacher : child ratio", "1 : 8"],
              ["Daycare", "Yes · until 6:30 PM"],
            ]}
          />
        </div>
      ),
    },
    {
      value: "fees",
      cat: "fees",
      title: "Fees & What's Included",
      subtitle: `Starting ${fee}/year`,
      count: 4,
      children: (
        <div className="space-y-4">
          <SpecGrid
            rows={[
              ["Playgroup (half day)", `${fee} / year`],
              ["Nursery – UKG", "₹5,20,000 / year"],
              ["One-time admission", "₹35,000"],
              ["Daycare add-on", "₹8,000 / month"],
            ]}
          />
          <p className="text-[13.5px] text-ink-3">
            Fees include learning materials, two snacks and a hot lunch. Transport is billed separately by distance slab.
          </p>
        </div>
      ),
    },
    {
      value: "admissions",
      cat: "admissions",
      title: "Admissions 2026–27",
      subtitle: "Open · Rolling intake",
      children: (
        <div className="space-y-4">
          <ol className="ml-4 list-decimal space-y-2 text-ink-2 marker:font-semibold marker:text-primary">
            <li>Submit an enquiry and book a campus visit.</li>
            <li>Attend a parent–child interaction (30 minutes).</li>
            <li>Confirm the seat with the admission fee to lock the batch.</li>
          </ol>
          <SpecGrid
            rows={[
              ["Seats (Playgroup)", "6 of 24 open"],
              ["Documents", "Birth certificate · Aadhaar · 2 photos"],
              ["Waitlist", "Yes — for Nursery"],
              ["Sibling priority", "Yes"],
            ]}
          />
        </div>
      ),
    },
    {
      value: "safety",
      cat: "safety",
      title: "Safety & Verification",
      subtitle: verified ? "Independently verified" : "Self-reported",
      children: (
        <div className="space-y-3">
          <ul className="space-y-2 text-ink-2">
            {[
              "CCTV in every classroom and corridor",
              "OTP-based, ID-checked child pickup",
              "Fire safety NOC on file · staff trained in first aid",
              "Police-verified teaching & support staff",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className={cn("text-[13.5px]", verified ? "text-success" : "text-ink-3")}>
            {verified
              ? "Verified on-site by a SuperSchools reviewer in February 2026."
              : "These safety details are self-reported by the school and not yet independently verified."}
          </p>
        </div>
      ),
    },
  ];

  return sections;
}

/* ------------------------------------------------------------------ *
 * Template
 * ------------------------------------------------------------------ */

export function PreschoolDetailPage({
  profileState = "verified",
  schoolName = "Starcare Preschool",
  locality = "Anantnagar, Electronic City Phase II, Bengaluru",
  tagline = "Playgroup–UKG · 1.5–6 yrs · Montessori-inspired · English-medium",
  rating = 4.5,
  reviewCount = 202,
  fee = "₹4,50,000",
  feeShort = "₹4.5L",
  academicYear = "2026–27",
  phoneNumber = "+918041234567",
  whatsappHref = "https://wa.me/918041234567",
  photos = DEFAULT_PHOTOS,
  onEnquire,
  onSeeFees,
  className,
}: PreschoolDetailPageProps) {
  const theme = getStateTheme(profileState);
  const sections = buildSections(profileState, fee);

  return (
    <div className={cn("min-h-screen bg-surface-2 text-foreground", className)}>
      {/* ---------- Header block ---------- */}
      <header className="bg-card">
        <div className="mx-auto max-w-6xl px-4 pb-5 pt-6 sm:px-6 lg:px-10">
          <Breadcrumb items={BREADCRUMBS} separator={<span aria-hidden>›</span>} className="mb-4" />

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {theme.badge}
              <Badge
                variant="success"
                icon={
                  <span className="relative flex h-2 w-2" aria-hidden>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                  </span>
                }
              >
                Admissions Open · {academicYear}
              </Badge>
            </div>

            <h1 className="text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
              {schoolName}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13.5px] text-ink-3">
              <RatingStars value={rating} size="sm" showValue />
              <a href="#reviews" className="text-primary underline underline-offset-2 hover:no-underline">
                {reviewCount} reviews
              </a>
              <span className="hidden h-1 w-1 rounded-full bg-ink-4 sm:inline-block" aria-hidden />
              <a href="#location" className="inline-flex items-center gap-1 hover:text-foreground">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {locality}
              </a>
            </div>

            <p className="text-[15px] text-ink-2">{tagline}</p>
          </div>
        </div>
      </header>

      {/* ---------- Gallery + quick facts ---------- */}
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-4 sm:px-6 lg:px-10">
        <HeroGallery photos={photos} totalCount={48} schoolName={schoolName} />
        {theme.banner}
        <QuickFactsStrip facts={theme.facts} />
      </div>

      {/* ---------- Sticky section subnav ---------- */}
      <ScrollSpySubnav items={SUBNAV_ITEMS} scrollOffset={80} aria-label={`${schoolName} sections`} />

      {/* ---------- Body: content + sticky contact card ---------- */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* LEFT — content */}
          <div className="min-w-0 space-y-8">
            {theme.showVerificationBand && (
              <div
                role="note"
                className="flex items-start gap-3 rounded-xl border border-success/25 bg-success/[0.07] px-5 py-4"
              >
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
                <div>
                  <p className="text-sm font-bold text-foreground">Verified by the SuperSchools team</p>
                  <p className="mt-0.5 text-[13.5px] text-ink-2">
                    A reviewer visited on 12 Feb 2026 and confirmed safety, staffing and facilities on site.
                  </p>
                </div>
              </div>
            )}

            {/* Overview / Fees / Admissions / Safety accordions.
                Each Radix item id is targeted by the ScrollSpy subnav. */}
            <div className="space-y-4">
              {sections.map((s) => (
                <SectionAnchor key={s.value} id={s.value}>
                  <Accordion type="single" collapsible defaultValue={s.value === "overview" ? "overview" : undefined} items={[s]} />
                </SectionAnchor>
              ))}
            </div>

            {/* Reviews */}
            <SectionAnchor id="reviews">
              <RatingSummary
                score={rating}
                reviewCount={reviewCount}
                distribution={DISTRIBUTION}
                reviews={REVIEWS}
                themes={THEMES}
                verifyHref="/how-we-verify-reviews"
                subtitle="From verified parents across Playgroup to UKG."
              />
            </SectionAnchor>

            {/* Location */}
            <SectionAnchor id="location">
              <div className="rounded-xl border border-border bg-card p-5 shadow-ds-sm sm:p-6">
                <h2 className="text-lg font-bold tracking-[-0.02em] text-foreground">Location</h2>
                <p className="mt-1 flex items-center gap-1.5 text-[13.5px] text-ink-2">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden />
                  {locality}
                </p>
                <div className="mt-4 grid h-56 place-items-center rounded-lg border border-line bg-surface-2 text-[13px] text-ink-3">
                  Map preview
                </div>
              </div>
            </SectionAnchor>
          </div>

          {/* RIGHT — sticky enquiry card (hidden on mobile; StickyCtaBar takes over) */}
          <div className="hidden lg:block">
            <QuickContactCard
              schoolName={schoolName}
              schoolId="starcare-electronic-city"
              fee={fee}
              feeComparison="~18% above area average"
              admissionStatus="open"
              academicYear={academicYear}
              claimStatus={theme.claimStatus}
              enquiryEnabled={theme.enquiryEnabled}
              rating={rating}
              reviewCount={reviewCount}
              distance="3.2 km away"
              hours="9:00 AM – 6:30 PM"
              whatsappHref={theme.enquiryEnabled ? whatsappHref : undefined}
              phoneNumber={theme.enquiryEnabled ? phoneNumber : undefined}
              enquiryCount={theme.claimStatus === "unclaimed" ? undefined : 1247}
              responseTime={theme.claimStatus === "unclaimed" ? undefined : "~3 hrs"}
              sourceNote={profileState === "unclaimed" ? "Compiled from public sources" : "Provided by the school"}
              updatedLabel="Updated Feb 2026"
              reportHref="/report"
              onEnquire={onEnquire}
              onSeeFees={onSeeFees}
            />
          </div>
        </div>
      </div>

      {/* ---------- Email engagement band ---------- */}
      <section aria-label="Admissions updates" className="bg-primary">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 py-12 text-center sm:px-6">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-white">
            Get Bengaluru admissions updates
          </h2>
          <p className="max-w-xl text-[15px] text-white/85">
            New preschool openings, fee changes and admission deadlines in Electronic City — straight to your inbox.
          </p>
          <div className="w-full max-w-md">
            <EmailSignup variant="band" placeholder="you@example.com" buttonText="Notify me" />
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <Footer />

      {/* ---------- Mobile sticky CTA bar (≤lg) ---------- */}
      <div className="lg:hidden">
        <StickyCtaBar
          feeAmount={feeShort}
          feePeriod="/yr"
          callHref={theme.enquiryEnabled ? `tel:${phoneNumber}` : undefined}
          whatsappHref={theme.enquiryEnabled ? whatsappHref : undefined}
          enquireLabel={theme.enquiryEnabled ? "Enquire" : "See fees"}
          enquireDisabled={false}
          onEnquire={theme.enquiryEnabled ? onEnquire : onSeeFees}
        />
      </div>
      {/* Spacer so the fixed bar never hides the footer tail on mobile. */}
      <div className="h-20 lg:hidden" aria-hidden />
    </div>
  );
}

export default PreschoolDetailPage;
