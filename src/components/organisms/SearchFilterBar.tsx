"use client";

import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode
} from "react";
import {
  BookOpen,
  Bus,
  ChevronDown,
  GraduationCap,
  MapPin,
  Search,
  SlidersHorizontal,
  Sun,
  Utensils,
  Wallet,
  X
} from "lucide-react";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "@/components/molecules/Popover";
import { BottomSheet } from "@/components/molecules/BottomSheet";
import { Input } from "@/components/atoms/Input";
import { Button } from "@/components/atoms/Button";
import { Tag } from "@/components/atoms/Tag";
import { Select } from "@/components/atoms/Select";
import { Checkbox } from "@/components/atoms/Checkbox";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * SearchFilterBar — the listing-page search + filter toolbar.
 *
 * A location-search pill (with a live suggestions dropdown) sits beside a
 * scrollable row of filter cells — City, Age, Fees and Curriculum. On desktop
 * each cell opens an anchored {@link Popover}; below `md` the same panel is
 * presented as a {@link BottomSheet}. Quick amenity chips ({@link Tag}) toggle
 * inline, a {@link Select} controls sort order, and every committed choice is
 * echoed as a removable applied-filter pill so the current query is always
 * visible. State is fully functional: panels draft locally and commit on Apply.
 * ------------------------------------------------------------------ */

/** A selectable option in a filter panel. */
export interface FilterOption {
  label: string;
  value: string;
  /** Optional supporting line (e.g. an age range under a program name). */
  hint?: string;
}

/** Monthly-fee window. `max` at `feeCap` reads as an open "and above" bound. */
export interface FeeRange {
  min: number;
  max: number;
}

/** The full committed filter state emitted by the bar. */
export interface SearchFilterValue {
  /** Free-text area / pincode from the location pill. */
  location: string;
  /** Single selected city (`null` when unset). */
  city: string | null;
  /** Selected age-group / program values. */
  ages: string[];
  /** Monthly-fee window (`null` when unset). */
  fees: FeeRange | null;
  /** Selected curriculum / board values. */
  boards: string[];
  /** Selected quick-amenity values. */
  amenities: string[];
  /** Active sort key. */
  sort: string;
}

export interface SearchFilterBarProps {
  /** City options for the City cell. */
  cities?: FilterOption[];
  /** Age-group / program options for the Age cell. */
  ageGroups?: FilterOption[];
  /** Curriculum / board options for the Curriculum cell. */
  boards?: FilterOption[];
  /** Inline quick-toggle amenity chips. */
  amenities?: FilterOption[];
  /** Preset fee windows shown as chips inside the Fees panel. */
  feePresets?: { label: string; min: number; max: number }[];
  /** Upper bound of the fee window; a `max` at this value reads as "+". */
  feeCap?: number;
  /** Location strings offered in the search-pill dropdown. */
  locationSuggestions?: string[];
  /** Sort options for the trailing {@link Select}. */
  sortOptions?: FilterOption[];
  /** Initial committed state (uncontrolled). */
  defaultValue?: Partial<SearchFilterValue>;
  /** Fired whenever committed state changes (any apply / toggle / sort). */
  onChange?: (value: SearchFilterValue) => void;
  /** Fired on the same events, intended as the "run the search" hook. */
  onApply?: (value: SearchFilterValue) => void;
  /** Result count shown beside the applied filters. */
  resultsCount?: number;
  /** Force the presentation mode (else derived from viewport width). */
  variant?: "auto" | "desktop" | "mobile";
  className?: string;
}

/* ----------------------------- defaults ----------------------------- */

const DEFAULT_CITIES: FilterOption[] = [
  { label: "Bengaluru", value: "bengaluru" },
  { label: "Pune", value: "pune" },
  { label: "Mumbai", value: "mumbai" },
  { label: "Hyderabad", value: "hyderabad" },
  { label: "Delhi NCR", value: "delhi-ncr" },
  { label: "Chennai", value: "chennai" }
];

const DEFAULT_AGE_GROUPS: FilterOption[] = [
  { label: "Playgroup", value: "playgroup", hint: "1.5–2 yrs" },
  { label: "Pre-Nursery", value: "pre-nursery", hint: "2–3 yrs" },
  { label: "Nursery", value: "nursery", hint: "3–4 yrs" },
  { label: "LKG", value: "lkg", hint: "4–5 yrs" },
  { label: "UKG", value: "ukg", hint: "5–6 yrs" }
];

const DEFAULT_BOARDS: FilterOption[] = [
  { label: "Montessori", value: "montessori", hint: "Child-led, mixed-age" },
  { label: "Play-based", value: "play-based", hint: "Learning through play" },
  { label: "Reggio Emilia", value: "reggio", hint: "Project & inquiry led" },
  { label: "CBSE-aligned", value: "cbse", hint: "Preps for CBSE schools" },
  { label: "ICSE-aligned", value: "icse", hint: "Preps for ICSE schools" },
  { label: "Waldorf", value: "waldorf", hint: "Rhythm & imagination" }
];

const DEFAULT_AMENITIES: FilterOption[] = [
  { label: "Daycare", value: "daycare" },
  { label: "Transport", value: "transport" },
  { label: "Meals provided", value: "meals" }
];

const DEFAULT_FEE_PRESETS = [
  { label: "Under ₹8k", min: 0, max: 8000 },
  { label: "₹8k – ₹15k", min: 8000, max: 15000 },
  { label: "₹15k – ₹25k", min: 15000, max: 25000 },
  { label: "₹25k & above", min: 25000, max: 50000 }
];

const DEFAULT_SORT: FilterOption[] = [
  { label: "Relevance", value: "relevance" },
  { label: "Rating: High to low", value: "rating" },
  { label: "Fees: Low to high", value: "fees-asc" },
  { label: "Distance: Nearest", value: "distance" }
];

const DEFAULT_LOCATIONS = [
  "Whitefield, Bengaluru",
  "Indiranagar, Bengaluru",
  "Koramangala, Bengaluru",
  "HSR Layout, Bengaluru",
  "Baner, Pune",
  "Kothrud, Pune",
  "Powai, Mumbai",
  "560066",
  "560038"
];

const DEFAULT_FEE_CAP = 50000;

/* ----------------------------- helpers ----------------------------- */

function useIsMobile(query = "(max-width: 767px)"): boolean {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = () => setIsMobile(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return isMobile;
}

function formatFee(n: number): string {
  if (n >= 100000) return `₹${(n / 100000).toFixed(n % 100000 ? 1 : 0)}L`;
  if (n >= 1000) return `₹${Math.round(n / 1000)}k`;
  return `₹${n}`;
}

function formatFeeRange(fees: FeeRange, cap: number): string {
  const lo = fees.min <= 0;
  const hi = fees.max >= cap;
  if (lo && hi) return "Any fees";
  if (lo) return `Up to ${formatFee(fees.max)}/mo`;
  if (hi) return `${formatFee(fees.min)}+/mo`;
  return `${formatFee(fees.min)}–${formatFee(fees.max)}/mo`;
}

/* ------------------------------- chip ------------------------------- */

interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  active?: boolean;
  /** Count badge for multi-select cells. */
  count?: number;
  /** Hide the trailing chevron (used for the applied-summary read). */
  hideChevron?: boolean;
}

/** The pill trigger for a filter cell — mirrors the listing-page `.chip`. */
const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(function FilterChip(
  { icon, active = false, count, hideChevron = false, children, className, type = "button", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      data-active={active || undefined}
      className={cn(
        "inline-flex h-9 shrink-0 items-center gap-2 rounded-full border bg-card px-4 text-sm font-medium text-foreground",
        "transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "hover:border-blue-100 hover:bg-accent",
        active ? "border-primary bg-accent text-primary" : "border-line",
        className
      )}
      {...props}
    >
      <span className={cn("grid place-items-center", active ? "text-primary" : "text-primary/80")} aria-hidden>
        {icon}
      </span>
      <span className="whitespace-nowrap">{children}</span>
      {typeof count === "number" && count > 0 && (
        <span className="grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[11px] font-semibold tabular text-primary-foreground">
          {count}
        </span>
      )}
      {!hideChevron && <ChevronDown className="h-3.5 w-3.5 text-ink-3" aria-hidden />}
    </button>
  );
});

/* --------------------------- section cell --------------------------- */

interface SectionCellProps<T> {
  isMobile: boolean;
  icon: ReactNode;
  label: string;
  /** Text shown on the chip when the cell is active. */
  summary?: string;
  active: boolean;
  count?: number;
  title: string;
  description?: string;
  /** Currently committed value, copied into the panel draft on open. */
  committed: T;
  /** Value that represents "nothing selected" for this cell. */
  emptyValue: T;
  /** Commit a value (fired by Apply, or Clear with `emptyValue`). */
  onApply: (value: T) => void;
  /** Panel body — receives the working draft and a setter. */
  renderBody: (draft: T, setDraft: (value: T) => void) => ReactNode;
}

/**
 * A single filter cell: a {@link FilterChip} trigger plus a draft-and-commit
 * panel rendered as a Popover (desktop) or BottomSheet (mobile).
 */
function SectionCell<T>({
  isMobile,
  icon,
  label,
  summary,
  active,
  count,
  title,
  description,
  committed,
  emptyValue,
  onApply,
  renderBody
}: SectionCellProps<T>) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<T>(committed);

  const handleOpenChange = (next: boolean) => {
    if (next) setDraft(committed); // reseed the draft from committed state on open
    setOpen(next);
  };

  const apply = () => {
    onApply(draft);
    setOpen(false);
  };

  const clear = () => {
    setDraft(emptyValue);
    onApply(emptyValue);
    setOpen(false);
  };

  const chip = (
    <FilterChip
      icon={icon}
      active={active}
      count={count}
      aria-label={`${label} filter`}
      aria-haspopup="dialog"
      aria-expanded={open}
    >
      {active && summary ? summary : label}
    </FilterChip>
  );

  const footer = (
    <div className="flex w-full items-center justify-between gap-3">
      <Button variant="ghost" size="sm" onClick={clear} disabled={!active}>
        Clear
      </Button>
      <Button variant="primary" size="sm" onClick={apply}>
        Apply
      </Button>
    </div>
  );

  const body = renderBody(draft, setDraft);

  if (isMobile) {
    return (
      <BottomSheet
        open={open}
        onOpenChange={handleOpenChange}
        trigger={chip}
        title={title}
        description={description}
        footer={footer}
      >
        <div className="py-1">{body}</div>
      </BottomSheet>
    );
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>{chip}</PopoverTrigger>
      <PopoverContent align="start" className="w-80">
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          {description && <PopoverDescription>{description}</PopoverDescription>}
        </PopoverHeader>
        {body}
        <PopoverFooter>{footer}</PopoverFooter>
      </PopoverContent>
    </Popover>
  );
}

/* ------------------------- location search -------------------------- */

interface LocationSearchProps {
  value: string;
  suggestions: string[];
  onSelect: (value: string) => void;
}

function LocationSearch({ value, suggestions, onSelect }: LocationSearchProps) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);

  useEffect(() => setQuery(value), [value]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q ? suggestions.filter((s) => s.toLowerCase().includes(q)) : suggestions;
    return base.slice(0, 6);
  }, [query, suggestions]);

  const commit = (next: string) => {
    setQuery(next);
    onSelect(next);
    setOpen(false);
  };

  return (
    <Popover open={open && filtered.length > 0} onOpenChange={setOpen} modal={false}>
      <PopoverAnchor asChild>
        <div
          className={cn(
            "flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-card px-4",
            "transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/30"
          )}
        >
          <Search className="h-4 w-4 shrink-0 text-ink-3" aria-hidden />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && filtered[0]) {
                e.preventDefault();
                commit(filtered[0]);
              }
              if (e.key === "Escape") setOpen(false);
            }}
            placeholder="Search area or pincode"
            aria-label="Search by location"
            aria-haspopup="listbox"
            aria-expanded={open && filtered.length > 0}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-ink-4"
          />
          {query && (
            <button
              type="button"
              onClick={() => commit("")}
              aria-label="Clear location"
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-ink-3 transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        sideOffset={6}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="w-[min(22rem,90vw)] p-2"
      >
        <p className="px-2 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-wide text-ink-4">
          Suggested locations
        </p>
        <ul role="listbox" aria-label="Location suggestions" className="flex flex-col">
          {filtered.map((s) => (
            <li key={s} role="option" aria-selected={s === value}>
              <button
                type="button"
                onClick={() => commit(s)}
                className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left text-[15px] text-foreground transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
              >
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span className="truncate">{s}</span>
              </button>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}

/* ---------------------------- main bar ------------------------------ */

export function SearchFilterBar({
  cities = DEFAULT_CITIES,
  ageGroups = DEFAULT_AGE_GROUPS,
  boards = DEFAULT_BOARDS,
  amenities = DEFAULT_AMENITIES,
  feePresets = DEFAULT_FEE_PRESETS,
  feeCap = DEFAULT_FEE_CAP,
  locationSuggestions = DEFAULT_LOCATIONS,
  sortOptions = DEFAULT_SORT,
  defaultValue,
  onChange,
  onApply,
  resultsCount,
  variant = "auto",
  className
}: SearchFilterBarProps) {
  const autoMobile = useIsMobile();
  const isMobile = variant === "auto" ? autoMobile : variant === "mobile";

  const [value, setValue] = useState<SearchFilterValue>(() => ({
    location: "",
    city: null,
    ages: [],
    fees: null,
    boards: [],
    amenities: [],
    sort: sortOptions[0]?.value ?? "relevance",
    ...defaultValue
  }));

  const commit = (next: SearchFilterValue) => {
    setValue(next);
    onChange?.(next);
    onApply?.(next);
  };

  const patch = (partial: Partial<SearchFilterValue>) => commit({ ...value, ...partial });

  const toggleInList = (list: string[], v: string): string[] =>
    list.includes(v) ? list.filter((x) => x !== v) : [...list, v];

  const cityLabel = cities.find((c) => c.value === value.city)?.label;
  const feeSummary = value.fees ? formatFeeRange(value.fees, feeCap) : undefined;
  const feeDraftDefault: FeeRange = value.fees ?? { min: 0, max: feeCap };

  /* Applied-filter pills (each removable). */
  const applied: { key: string; label: string; onRemove: () => void }[] = [];
  if (value.city) applied.push({ key: `city-${value.city}`, label: cityLabel ?? value.city, onRemove: () => patch({ city: null }) });
  value.ages.forEach((a) => {
    const opt = ageGroups.find((o) => o.value === a);
    applied.push({ key: `age-${a}`, label: opt?.label ?? a, onRemove: () => patch({ ages: value.ages.filter((x) => x !== a) }) });
  });
  if (value.fees) applied.push({ key: "fees", label: formatFeeRange(value.fees, feeCap), onRemove: () => patch({ fees: null }) });
  value.boards.forEach((b) => {
    const opt = boards.find((o) => o.value === b);
    applied.push({ key: `board-${b}`, label: opt?.label ?? b, onRemove: () => patch({ boards: value.boards.filter((x) => x !== b) }) });
  });
  value.amenities.forEach((m) => {
    const opt = amenities.find((o) => o.value === m);
    applied.push({ key: `amenity-${m}`, label: opt?.label ?? m, onRemove: () => patch({ amenities: value.amenities.filter((x) => x !== m) }) });
  });

  const hasFilters = applied.length > 0 || value.location.length > 0;

  const clearAll = () =>
    commit({
      location: "",
      city: null,
      ages: [],
      fees: null,
      boards: [],
      amenities: [],
      sort: value.sort
    });

  return (
    <section
      aria-label="School search and filters"
      className={cn(
        "flex flex-col gap-3 rounded-xl border border-line bg-card p-3 shadow-ds-sm sm:p-4",
        className
      )}
    >
      {/* Row 1 — location pill + sort */}
      <div className="flex items-center gap-3">
        <LocationSearch
          value={value.location}
          suggestions={locationSuggestions}
          onSelect={(location) => patch({ location })}
        />
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <label htmlFor="sfb-sort" className="text-[13px] font-medium text-ink-3">
            Sort
          </label>
          <Select
            id="sfb-sort"
            value={value.sort}
            onValueChange={(sort) => patch({ sort })}
            options={sortOptions.map((o) => ({ label: o.label, value: o.value }))}
            fullWidth={false}
            sizeVariant="sm"
            className="w-[190px]"
          />
        </div>
      </div>

      {/* Row 2 — filter cells + amenity toggles */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span className="hidden shrink-0 items-center gap-1.5 text-[13px] font-semibold text-ink-2 sm:inline-flex">
          <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden />
          Filters
        </span>

        {/* City — single select */}
        <SectionCell<string>
          isMobile={isMobile}
          icon={<MapPin className="h-4 w-4" />}
          label="City"
          summary={cityLabel}
          active={!!value.city}
          title="Choose a city"
          description="Browse verified preschools by city."
          committed={value.city ?? ""}
          emptyValue=""
          onApply={(city) => patch({ city: city ? city : null })}
          renderBody={(draft, setDraft) => (
            <div className="flex flex-col gap-1" role="radiogroup" aria-label="City">
              {cities.map((c) => {
                const selected = draft === c.value;
                return (
                  <button
                    key={c.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDraft(selected ? "" : c.value)}
                    className={cn(
                      "flex items-center justify-between rounded-md border px-3 py-2.5 text-left text-[15px] transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      selected
                        ? "border-primary bg-accent font-semibold text-primary"
                        : "border-line text-foreground hover:bg-surface-2"
                    )}
                  >
                    <span>{c.label}</span>
                    <span
                      className={cn(
                        "grid h-4 w-4 place-items-center rounded-full border",
                        selected ? "border-primary bg-primary" : "border-ink-4"
                      )}
                      aria-hidden
                    >
                      {selected && <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        />

        {/* Age / program — multi select via Tag */}
        <SectionCell<string[]>
          isMobile={isMobile}
          icon={<GraduationCap className="h-4 w-4" />}
          label="Age"
          summary={value.ages.length === 1 ? ageGroups.find((a) => a.value === value.ages[0])?.label : undefined}
          active={value.ages.length > 0}
          count={value.ages.length}
          title="Age & program"
          description="Pick one or more programs your child is ready for."
          committed={value.ages}
          emptyValue={[]}
          onApply={(ages) => patch({ ages })}
          renderBody={(draft, setDraft) => (
            <div className="flex flex-wrap gap-2">
              {ageGroups.map((a) => (
                <Tag
                  key={a.value}
                  selected={draft.includes(a.value)}
                  onClick={() => setDraft(toggleInList(draft, a.value))}
                >
                  {a.label}
                  {a.hint && <span className="opacity-70">· {a.hint}</span>}
                </Tag>
              ))}
            </div>
          )}
        />

        {/* Fees — range with presets + inputs */}
        <SectionCell<FeeRange>
          isMobile={isMobile}
          icon={<Wallet className="h-4 w-4" />}
          label="Fees"
          summary={feeSummary}
          active={!!value.fees}
          title="Monthly fees"
          description="Set a comfortable monthly budget."
          committed={feeDraftDefault}
          emptyValue={{ min: 0, max: feeCap }}
          onApply={(range) => {
            const isAny = range.min <= 0 && range.max >= feeCap;
            patch({ fees: isAny ? null : range });
          }}
          renderBody={(draft, setDraft) => (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {feePresets.map((p) => {
                  const on = draft.min === p.min && draft.max === p.max;
                  return (
                    <Tag key={p.label} selected={on} onClick={() => setDraft({ min: p.min, max: p.max })}>
                      {p.label}
                    </Tag>
                  );
                })}
              </div>
              <div className="flex items-end gap-2">
                <label className="flex-1">
                  <span className="mb-1 block text-[13px] font-semibold text-ink-2">Min / month</span>
                  <Input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={feeCap}
                    value={draft.min || ""}
                    onChange={(e) => setDraft({ ...draft, min: Math.max(0, Number(e.target.value) || 0) })}
                    placeholder="0"
                    sizeVariant="sm"
                    aria-label="Minimum monthly fee"
                  />
                </label>
                <span className="pb-2 text-ink-4" aria-hidden>
                  –
                </span>
                <label className="flex-1">
                  <span className="mb-1 block text-[13px] font-semibold text-ink-2">Max / month</span>
                  <Input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={feeCap}
                    value={draft.max >= feeCap ? "" : draft.max || ""}
                    onChange={(e) => setDraft({ ...draft, max: Number(e.target.value) || feeCap })}
                    placeholder={`${feeCap}+`}
                    sizeVariant="sm"
                    aria-label="Maximum monthly fee"
                  />
                </label>
              </div>
              <p className="text-[13px] text-ink-3">
                Showing <span className="font-semibold text-foreground">{formatFeeRange(draft, feeCap)}</span>
              </p>
            </div>
          )}
        />

        {/* Curriculum / board — multi select via Checkbox */}
        <SectionCell<string[]>
          isMobile={isMobile}
          icon={<BookOpen className="h-4 w-4" />}
          label="Curriculum"
          summary={value.boards.length === 1 ? boards.find((b) => b.value === value.boards[0])?.label : undefined}
          active={value.boards.length > 0}
          count={value.boards.length}
          title="Curriculum & approach"
          description="Filter by teaching philosophy or board alignment."
          committed={value.boards}
          emptyValue={[]}
          onApply={(next) => patch({ boards: next })}
          renderBody={(draft, setDraft) => (
            <div className="flex flex-col gap-3">
              {boards.map((b) => (
                <Checkbox
                  key={b.value}
                  checked={draft.includes(b.value)}
                  onCheckedChange={() => setDraft(toggleInList(draft, b.value))}
                  label={b.label}
                  description={b.hint}
                />
              ))}
            </div>
          )}
        />

        {/* Amenity quick toggles */}
        <span className="mx-0.5 h-6 w-px shrink-0 bg-line" aria-hidden />
        {amenities.map((m) => (
          <Tag
            key={m.value}
            selected={value.amenities.includes(m.value)}
            onClick={() => patch({ amenities: toggleInList(value.amenities, m.value) })}
            icon={
              m.value === "transport" ? (
                <Bus className="h-3.5 w-3.5" aria-hidden />
              ) : m.value === "meals" ? (
                <Utensils className="h-3.5 w-3.5" aria-hidden />
              ) : (
                <Sun className="h-3.5 w-3.5" aria-hidden />
              )
            }
          >
            {m.label}
          </Tag>
        ))}
      </div>

      {/* Row 3 — applied filters + result count */}
      {(hasFilters || typeof resultsCount === "number") && (
        <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
          {typeof resultsCount === "number" && (
            <span className="mr-1 text-[13px] font-semibold text-ink-2">
              <span className="tabular text-foreground">{resultsCount}</span> preschools
            </span>
          )}
          {applied.map((p) => (
            <Tag key={p.key} size="sm" removable onRemove={p.onRemove}>
              {p.label}
            </Tag>
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold text-primary transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
              Clear all
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default SearchFilterBar;
