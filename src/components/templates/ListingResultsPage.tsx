"use client";

import { useMemo, useState, type ReactNode } from "react";
import { LayoutGrid, MapPin, SearchX } from "lucide-react";
import { cn } from "@/lib/utils";
import { SearchFilterBar, type SearchFilterValue } from "@/components/organisms/SearchFilterBar";
import { PropertyCard, type PropertyCardProps } from "@/components/molecules/PropertyCard";
import { SegmentControl } from "@/components/molecules/SegmentControl";
import { Pagination } from "@/components/molecules/Pagination";
import { Select } from "@/components/atoms/Select";
import { Button } from "@/components/atoms/Button";

/* ------------------------------------------------------------------ *
 * ListingResultsPage — the preschool search-results template.
 *
 * Composes the listing page top-to-bottom: a {@link SearchFilterBar}
 * toolbar, a result header (live count + a Sort {@link Select} + a
 * List/Map {@link SegmentControl}), a responsive {@link PropertyCard}
 * grid and a {@link Pagination} footer. State is fully functional —
 * filters applied on the bar narrow the set, the Sort control reorders
 * it, the segment switches the List grid for a Map placeholder, and the
 * pager slices the current page (resetting to page 1 whenever the query
 * changes). Import-and-compose only; every piece is a real component.
 * ------------------------------------------------------------------ */

/** A single result row — the {@link PropertyCard} fields the grid needs plus a stable id. */
export interface ListingResult
  extends Pick<
    PropertyCardProps,
    | "name"
    | "href"
    | "imageSrc"
    | "rating"
    | "reviewCount"
    | "admissionStatus"
    | "admissionTone"
    | "verified"
    | "location"
    | "distance"
    | "tags"
    | "description"
    | "feeFrom"
    | "feePeriod"
    | "tier"
  > {
  /** Stable key + React key for the card. */
  id: string;
  /** City slug used by the SearchFilterBar city filter (e.g. "bengaluru"). */
  city?: string;
}

/** A sort option: a visible label plus a comparator over two results. */
export interface ListingSortOption {
  label: string;
  value: string;
  compare: (a: ListingResult, b: ListingResult) => number;
}

export interface ListingResultsPageProps {
  /** Page heading (e.g. "Preschools in Bengaluru"). */
  heading?: string;
  /** Supporting line under the heading. */
  subheading?: string;
  /** The full result set (pre-filter). Defaults to eight sample schools. */
  results?: ListingResult[];
  /** Cards per page. */
  pageSize?: number;
  /** Initial List/Map view. */
  defaultView?: "list" | "map";
  /** Sort options for the header Select. Defaults to relevance / rating / fees / distance. */
  sortOptions?: ListingSortOption[];
  /** Extra classes for the outer wrapper. */
  className?: string;
}

/* ------------------------------ helpers ------------------------------ */

function parseDistance(distance?: string): number {
  if (!distance) return Number.POSITIVE_INFINITY;
  const n = parseFloat(distance);
  return Number.isFinite(n) ? n : Number.POSITIVE_INFINITY;
}

const DEFAULT_SORT_OPTIONS: ListingSortOption[] = [
  { label: "Relevance", value: "relevance", compare: () => 0 },
  {
    label: "Rating: High to low",
    value: "rating",
    compare: (a, b) => (b.rating ?? 0) - (a.rating ?? 0)
  },
  {
    label: "Fees: Low to high",
    value: "fees-asc",
    compare: (a, b) => (a.feeFrom ?? Infinity) - (b.feeFrom ?? Infinity)
  },
  {
    label: "Distance: Nearest",
    value: "distance",
    compare: (a, b) => parseDistance(a.distance) - parseDistance(b.distance)
  }
];

/* ---------------------------- sample data ---------------------------- */

const IMG = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=640&q=60`;

const DEFAULT_RESULTS: ListingResult[] = [
  {
    id: "sunshine-montessori",
    name: "Sunshine Montessori",
    href: "#sunshine-montessori",
    imageSrc: IMG("photo-1587616211892-f743fcca64f9"),
    rating: 4.8,
    reviewCount: 214,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    verified: true,
    tier: "s",
    city: "bengaluru",
    location: "Whitefield, Bengaluru",
    distance: "2.4 km",
    tags: ["Playgroup", "Montessori", "Daycare"],
    description:
      "Child-led Montessori environment with trained guides, mixed-age rooms and a large outdoor play area.",
    feeFrom: 12500,
    feePeriod: "month"
  },
  {
    id: "little-explorers",
    name: "Little Explorers Preschool",
    href: "#little-explorers",
    imageSrc: IMG("photo-1503454537195-1dcabb73ffb9"),
    rating: 4.6,
    reviewCount: 168,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    verified: true,
    tier: "a",
    city: "bengaluru",
    location: "Indiranagar, Bengaluru",
    distance: "3.1 km",
    tags: ["Nursery", "Play-based", "Transport"],
    description:
      "Play-based early years with inquiry corners, music and movement, and a strong parent-communication rhythm.",
    feeFrom: 9800,
    feePeriod: "month"
  },
  {
    id: "green-acres-kids",
    name: "Green Acres Kids",
    href: "#green-acres-kids",
    imageSrc: IMG("photo-1544776193-352d25ca82cd"),
    rating: 4.5,
    reviewCount: 121,
    admissionStatus: "Few seats left",
    admissionTone: "waitlist",
    verified: true,
    tier: "a",
    city: "bengaluru",
    location: "Koramangala, Bengaluru",
    distance: "4.7 km",
    tags: ["Pre-Nursery", "Reggio Emilia", "Meals provided"],
    description:
      "Reggio-inspired studios, a working kitchen garden and generous nature-immersion sessions each week.",
    feeFrom: 15200,
    feePeriod: "month"
  },
  {
    id: "bright-beginnings",
    name: "Bright Beginnings Academy",
    href: "#bright-beginnings",
    imageSrc: IMG("photo-1526634332515-d56c5fd16991"),
    rating: 4.3,
    reviewCount: 96,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    verified: false,
    tier: "b",
    city: "bengaluru",
    location: "HSR Layout, Bengaluru",
    distance: "5.9 km",
    tags: ["Nursery", "CBSE-aligned"],
    description:
      "Structured kindergarten prep with phonics, early numeracy and a gentle transition into formal schooling.",
    feeFrom: 8500,
    feePeriod: "month"
  },
  {
    id: "tiny-tots-house",
    name: "Tiny Tots House",
    href: "#tiny-tots-house",
    imageSrc: IMG("photo-1567746455504-cb3213f8f5b8"),
    rating: 4.7,
    reviewCount: 143,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    verified: true,
    tier: "a",
    city: "pune",
    location: "Baner, Pune",
    distance: "1.8 km",
    tags: ["Playgroup", "Play-based", "Daycare"],
    description:
      "Warm home-style setting with low child-to-adult ratios, full daycare and healthy freshly-cooked meals.",
    feeFrom: 7600,
    feePeriod: "month"
  },
  {
    id: "wonder-years",
    name: "Wonder Years Preschool",
    href: "#wonder-years",
    imageSrc: IMG("photo-1602052577122-f73b9710adba"),
    rating: 4.4,
    reviewCount: 108,
    admissionStatus: "Waitlist only",
    admissionTone: "waitlist",
    verified: true,
    tier: "b",
    city: "pune",
    location: "Kothrud, Pune",
    distance: "3.6 km",
    tags: ["Nursery", "Montessori", "Transport"],
    description:
      "Montessori-aligned classrooms with practical-life work, sensorial materials and daily outdoor time.",
    feeFrom: 11200,
    feePeriod: "month"
  },
  {
    id: "happy-feet",
    name: "Happy Feet Learning Centre",
    href: "#happy-feet",
    imageSrc: IMG("photo-1560582861-45078880e48e"),
    rating: 4.2,
    reviewCount: 74,
    admissionStatus: "Admissions closed",
    admissionTone: "closed",
    verified: false,
    tier: "c",
    city: "pune",
    location: "Viman Nagar, Pune",
    distance: "6.4 km",
    tags: ["Pre-Nursery", "Play-based"],
    description:
      "Bright, colourful rooms focused on social-emotional growth, storytelling and confident early expression.",
    feeFrom: 6900,
    feePeriod: "month"
  },
  {
    id: "curious-minds",
    name: "Curious Minds Montessori",
    href: "#curious-minds",
    imageSrc: IMG("photo-1522661067900-ab829854a57f"),
    rating: 4.9,
    reviewCount: 187,
    admissionStatus: "Admissions open",
    admissionTone: "open",
    verified: true,
    tier: "s",
    city: "bengaluru",
    location: "Jayanagar, Bengaluru",
    distance: "5.2 km",
    tags: ["Playgroup", "Montessori", "Meals provided"],
    description:
      "Award-winning guides, a rich prepared environment and an emphasis on independence and concentration.",
    feeFrom: 16800,
    feePeriod: "month"
  }
];

/* ------------------------------ filtering ---------------------------- */

/** Narrow results by the committed SearchFilterBar value (city + program/curriculum tags). */
function applyFilters(results: ListingResult[], value: SearchFilterValue): ListingResult[] {
  return results.filter((r) => {
    if (value.city && r.city !== value.city) return false;

    const tags = (r.tags ?? []).map((t) => t.toLowerCase());
    const matchesAny = (labels: string[]) =>
      labels.length === 0 || labels.some((l) => tags.includes(l.toLowerCase()));

    // Age/program values map to human tags (e.g. "playgroup" → "Playgroup").
    const toLabel = (v: string) => v.replace(/-/g, " ");
    if (!matchesAny(value.ages.map(toLabel))) return false;
    if (!matchesAny(value.boards.map(toLabel))) return false;
    if (!matchesAny(value.amenities.map(toLabel))) return false;

    if (value.location.trim()) {
      const q = value.location.trim().toLowerCase();
      const loc = (r.location ?? "").toLowerCase();
      // Match on the leading area token so "Whitefield, Bengaluru" still finds Whitefield.
      const area = q.split(",")[0].trim();
      if (area && !loc.includes(area)) return false;
    }
    return true;
  });
}

/* ------------------------------ component ---------------------------- */

const VIEW_OPTIONS = [
  { value: "list", label: "List", icon: <LayoutGrid className="h-4 w-4" aria-hidden /> },
  { value: "map", label: "Map", icon: <MapPin className="h-4 w-4" aria-hidden /> }
];

export function ListingResultsPage({
  heading = "Preschools in Bengaluru",
  subheading = "Verified montessori, play-based and Reggio preschools for ages 1.5–6.",
  results = DEFAULT_RESULTS,
  pageSize = 6,
  defaultView = "list",
  sortOptions = DEFAULT_SORT_OPTIONS,
  className
}: ListingResultsPageProps) {
  const [filters, setFilters] = useState<SearchFilterValue>({
    location: "",
    city: null,
    ages: [],
    fees: null,
    boards: [],
    amenities: [],
    sort: "relevance"
  });
  const [sort, setSort] = useState<string>(sortOptions[0]?.value ?? "relevance");
  const [view, setView] = useState<"list" | "map">(defaultView);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => applyFilters(results, filters), [results, filters]);

  const sorted = useMemo(() => {
    const opt = sortOptions.find((o) => o.value === sort);
    if (!opt) return filtered;
    return [...filtered].sort(opt.compare);
  }, [filtered, sort, sortOptions]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageItems = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const rangeStart = sorted.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, sorted.length);

  const handleApply = (value: SearchFilterValue) => {
    setFilters(value);
    setPage(1);
  };

  const handleSort = (value: string) => {
    setSort(value);
    setPage(1);
  };

  const resetAll = () => {
    setFilters({
      location: "",
      city: null,
      ages: [],
      fees: null,
      boards: [],
      amenities: [],
      sort: "relevance"
    });
    setPage(1);
  };

  return (
    <div className={cn("min-h-screen bg-surface-2", className)}>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Page heading */}
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
            {heading}
          </h1>
          {subheading && <p className="text-[15px] text-ink-3">{subheading}</p>}
        </header>

        {/* Search + filters */}
        <SearchFilterBar
          variant="desktop"
          resultsCount={filtered.length}
          onApply={handleApply}
          onChange={handleApply}
        />

        {/* Result header — count + Sort + List/Map */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-ink-2" aria-live="polite" role="status">
            {sorted.length === 0 ? (
              <span className="font-semibold text-foreground">No preschools found</span>
            ) : (
              <>
                Showing{" "}
                <span className="font-semibold tabular text-foreground">
                  {rangeStart}–{rangeEnd}
                </span>{" "}
                of{" "}
                <span className="font-semibold tabular text-foreground">{sorted.length}</span>{" "}
                preschools
              </>
            )}
          </p>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="listing-sort" className="text-[13px] font-medium text-ink-3">
                Sort
              </label>
              <Select
                id="listing-sort"
                value={sort}
                onValueChange={handleSort}
                options={sortOptions.map((o) => ({ label: o.label, value: o.value }))}
                fullWidth={false}
                sizeVariant="sm"
                className="w-[190px]"
              />
            </div>
            <SegmentControl
              size="sm"
              aria-label="Switch between list and map view"
              options={VIEW_OPTIONS}
              value={view}
              onValueChange={(v) => setView(v as "list" | "map")}
            />
          </div>
        </div>

        {/* Results body */}
        {sorted.length === 0 ? (
          <EmptyResults onReset={resetAll} />
        ) : view === "map" ? (
          <MapView items={pageItems} />
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((r) => (
              <li key={r.id} className="flex">
                <PropertyCard
                  className="max-w-none"
                  href={r.href}
                  name={r.name}
                  imageSrc={r.imageSrc}
                  rating={r.rating}
                  reviewCount={r.reviewCount}
                  admissionStatus={r.admissionStatus}
                  admissionTone={r.admissionTone}
                  verified={r.verified}
                  tier={r.tier}
                  location={r.location}
                  distance={r.distance}
                  tags={r.tags}
                  description={r.description}
                  feeFrom={r.feeFrom}
                  feePeriod={r.feePeriod}
                />
              </li>
            ))}
          </ul>
        )}

        {/* Pagination */}
        {sorted.length > 0 && (
          <Pagination
            className="pt-2"
            page={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
            aria-label="Preschool results pages"
          />
        )}
      </main>
    </div>
  );
}

/* --------------------------- sub-presentations --------------------------- */

/** A lightweight map stand-in: a pin-dotted canvas plus a compact result list. */
function MapView({ items }: { items: ListingResult[] }): ReactNode {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div
        aria-label="Map of results"
        role="img"
        className="relative min-h-[420px] overflow-hidden rounded-xl border border-line bg-accent shadow-ds-sm"
      >
        {/* faux map grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E5E7EB 1px, transparent 1px), linear-gradient(to bottom, #E5E7EB 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}
        />
        {items.map((r, i) => (
          <span
            key={r.id}
            className="absolute z-10 inline-flex -translate-x-1/2 -translate-y-full items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground shadow-ds"
            style={{
              left: `${14 + ((i * 23) % 72)}%`,
              top: `${22 + ((i * 31) % 60)}%`
            }}
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            <span className="tabular">₹{(r.feeFrom ?? 0).toLocaleString("en-IN")}</span>
          </span>
        ))}
        <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-card/95 px-3 py-1 text-xs font-medium text-ink-3 shadow-ds-sm backdrop-blur">
          Map preview · {items.length} on this page
        </p>
      </div>

      <ul className="flex flex-col gap-2">
        {items.map((r) => (
          <li key={r.id}>
            <a
              href={r.href}
              className="flex items-center gap-3 rounded-lg border border-line bg-card p-3 shadow-ds-sm outline-none transition-colors hover:border-primary/30 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <img
                src={r.imageSrc}
                alt=""
                loading="lazy"
                className="h-16 w-16 shrink-0 rounded-md object-cover"
              />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[15px] font-semibold text-foreground">{r.name}</span>
                <span className="truncate text-[13px] text-ink-3">{r.location}</span>
                <span className="mt-0.5 text-[13px] font-semibold text-foreground">
                  <span className="font-normal text-ink-3">From </span>
                  <span className="tabular">₹{(r.feeFrom ?? 0).toLocaleString("en-IN")}</span>
                  <span className="font-normal text-ink-3">/{r.feePeriod}</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Shown when the active filters exclude every result. */
function EmptyResults({ onReset }: { onReset: () => void }): ReactNode {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-line bg-card px-6 py-16 text-center shadow-ds-sm">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-surface-2 text-ink-3" aria-hidden>
        <SearchX className="h-6 w-6" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-lg font-bold tracking-[-0.01em] text-foreground">No preschools match your filters</p>
        <p className="text-[15px] text-ink-3">Try widening your budget, area or curriculum to see more schools.</p>
      </div>
      <Button variant="outline" size="sm" onClick={onReset}>
        Clear all filters
      </Button>
    </div>
  );
}

export default ListingResultsPage;
