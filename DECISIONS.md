# Build decisions — Super Schools user-side design system

_Greenfield project derived from the 7 parent-facing HTML files. User-side only; no admin / school-admin surfaces._

## Source files → what they contributed

| HTML file | Contributed components |
| --- | --- |
| `superschools_preschool_detail_unclaimed_ENHANCED.html` | HeroGallery, QuickFactsStrip, QuickContactCard, StickyCtaBar, ScrollSpySubnav, category Accordion, RatingSummary, StatTile, Breadcrumb, Trust/verify strip, EmailSignup band, Footer, PreschoolDetailPage (unclaimed state) |
| `superschools_preschool_detail_verified_v1-guided.html` | Same detail patterns in **verified** state → merged into PreschoolDetailPage via a profile-state prop |
| `preschool-visit-checklist.html` | VisitChecklist (selectable cards + counts + Select-all + progress + copy/print + localStorage), Progress |
| `preschool-tax-savings-calculator.html` | FeeCalculator, NumberInput, Slider, CapacityMeter, Select, RadioGroup |
| `preschool-getting-ready.html` | GettingReadyGuide, InfoCallout, numbered steps, EligibilityChecker |
| `Listing _Preschool.html` | PropertyCard, SearchFilterBar, Pagination, Tag/FilterChips, SegmentControl (List/Map), SortDropdown, BottomSheet |
| `SuperSchools Homepage …html` | SiteHeader, HeroSearch, RankingTierCard, CategoryTiles, SimilarSchoolsCarousel, Footer |

## Dedupe decisions (same pattern across files → one canonical component)

- **PropertyCard** — the school/listing card appears on the listing page, homepage featured rows, and "similar schools" on detail. Merged into **one** `PropertyCard` (media + fractional rating pill + save heart + admission tag + fee-from + tier badge + hover-lift). Listing was the richest source; homepage's tier badge folded in.
- **Button / CTA** — the detail pages use `.mqc-primary/.mqc-sec/.mqc-tert/.mqc-util` + a WhatsApp green CTA; listing/homepage repeat them. Collapsed into one `Button` atom (variants primary/secondary/tertiary/ghost/whatsapp/…, `elevated` for the glow+lift CTA).
- **RatingStars / RatingSummary** — listing used a pink save-heart + gold stars; homepage used gold stars. Canonical rating colour = **gold `#F5A623`** (`--color-rating`); the pink was retired. Fractional star fill (percentage-clipped overlay) is the single implementation, reused by `PropertyCard` and `RatingSummary`.
- **Accordion** — detail's category-coloured sections, checklist's category groups, and getting-ready's tinted info blocks share one `Accordion` (with a category-theme variant) + `InfoCallout` for standalone tinted notes.
- **Dialog vs BottomSheet** — desktop modals and mobile bottom-sheets are one behaviour at two breakpoints: `Dialog` (Radix) + `BottomSheet` (mobile), with the reviews/filter overlays mapping onto them.
- **Footer / Header** — homepage and detail share the same shell → one `SiteHeader` + one `Footer`.
- **Profile lifecycle** — unclaimed / claimed / verified are **not** three pages; they are a `profileState` prop/context on `PreschoolDetailPage` that themes trust badges, CTAs and visible sections.

## Token reconciliation
Codified in `src/styles/globals.css` `@theme` (see `Foundations/Colors`). Non-token literals from the HTML were promoted: rating gold `--color-rating`, ranking tiers `--color-tier-{s,a,b,c}`, WhatsApp `--color-whatsapp`. Legacy radius aliases (`--r 12 / 16 / 20`) normalised to `--radius-sm/md/lg/xl` (6/8/12/16).

## Out of scope (excluded — admin / school-admin)
Editors, upload/gallery *managers*, program-fee editor grids, drag-and-sort, moderation/verification consoles, MPIN/OTP admin login, internal data tables.

## HTML ↔ Storybook reconciliation pass (2026-07-07)
A full re-audit compared every component + story against the literal contents of all 7 HTML files (one reader agent per file).

**Removals:** none. All 51 original components map to a real pattern in at least one HTML file. The 3 atoms with no on-page basis — **Skeleton, Spinner, Tooltip** — were deliberately **kept** as foundational primitives (owner decision), since the pages use native `title=""` and gradient placeholders rather than dedicated widgets.

**Additions (15 new, grounded in the HTML):** patterns that existed in the HTML with no component were built and deduped into one canonical each:
- **Atoms:** `SourcePill` (`.source-pill` verified / school-provided / public-record provenance marker).
- **Molecules:** `DataField` (`.field` label→value spec row, good/warn states, provenance slot — the most-repeated detail-page pattern), `StepCard` (`.howto-steps` + homepage methodology `01–04` + detail four-lenses, one canonical numbered-step), `CtaBand` (the gradient `.cta-strip` promo band recurring in **all 7** files), `EmptyState` (`.cards-empty` + `.pl-empty`), `ReviewCard` (`.review-card`), `FeeTable` (`.tbl` class×fee table), `ArticleCard` (detail `.article-card` + homepage guide cards), `LeaderCard` (`.leader-card` + quote), `FilterChip` (listing filter-chip strip + toggles + clear-all), `SortDropdown` (`.rhead` result-count + 5-mode sort menu), `DecisionSummaryBox` (`.decision-box`).
- **Organisms:** `CompareTray` (`.ctray` compare system, cap-3), `ProfileIntegrityPanel` (`.profile-integrity` 4-cell, state-variant), `VerifyStrip` (detail `.verify-strip` editorial band + listing four-tier trust model).

**Deferred (composition of existing parts, not rebuilt):** ReviewsModal (= Dialog + ReviewCard + SortDropdown + FilterChip), Leaflet LocationMap, MobileBottomNav / NavDrawer (SiteHeader chrome), CityPicker, CommuteBanner.

Post-pass state: **69 components**, 74 stories, tsc 0, build 0.
