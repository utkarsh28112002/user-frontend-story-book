"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import {
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  Copy,
  HelpCircle,
  Plus,
  Printer,
  Sparkles,
  Trash2
} from "lucide-react";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { Checkbox } from "@/components/atoms/Checkbox";
import { Card } from "@/components/molecules/Card";
import { Progress } from "@/components/molecules/Progress";
import { cn } from "@/lib/utils";

/**
 * VisitChecklist — a parent-facing organism that lets a family **build their own
 * preschool visit checklist**. Questions are grouped into emoji-tagged categories
 * (Safety, Fees, Teachers, Food …); each is a selectable card that also explains
 * *why the question matters*. A live summary rail counts what's picked, a progress
 * bar tracks coverage, and the finished list can be copied to the clipboard or
 * printed to take on every school visit. Selections persist to `localStorage`.
 *
 * It reproduces the Super Schools "visit-checklist builder" reference page as clean
 * React + Tailwind, composing the design-system `Checkbox`, `Progress`, `Badge`,
 * `Card`, `Button` and a Radix accordion for the collapsible categories.
 */

/** A single question a parent can add to their visit checklist. */
export interface ChecklistItem {
  /** Stable, globally-unique id used for selection + persistence. */
  id: string;
  /** The question to ask on the visit. */
  question: string;
  /** One-line rationale — why this question is worth asking. */
  why?: string;
  /** Pre-selected on a first visit / part of "the essentials". */
  recommended?: boolean;
}

/** A themed group of related questions. */
export interface ChecklistCategory {
  /** Stable category id. */
  id: string;
  /** Emoji shown in the tinted category tile. */
  emoji: string;
  /** Category name (e.g. "Safety & security"). */
  name: string;
  /** Questions in this category. */
  items: ChecklistItem[];
}

/** A one-tap preset that swaps the whole selection to a curated set of ids. */
export interface FocusPack {
  id: string;
  label: string;
  emoji: string;
  /** Item ids to select. When omitted, `mode` decides the behaviour. */
  ids?: string[];
  /** `recommended` selects every `recommended` item; `all` selects everything; `clear` empties. */
  mode?: "recommended" | "all" | "clear";
}

/** The default Super Schools question bank (9 categories, 45 questions). */
export const DEFAULT_CHECKLIST: ChecklistCategory[] = [
  {
    id: "saf",
    emoji: "🛡️",
    name: "Safety & security",
    items: [
      { id: "cctv", recommended: true, question: "Is there CCTV in classrooms, play areas and at entry/exit — and can I get live access on my phone?", why: "Cameras only protect your child if you can actually see the footage. Ask to view the live app, not just hear it exists." },
      { id: "pickup", recommended: true, question: "How is the entrance controlled, and who is allowed to collect my child?", why: "A clear, documented pick-up process is one of the biggest safety signals." },
      { id: "verified", recommended: true, question: "Are ALL staff — teachers, helpers, drivers, cleaners — police / background verified?", why: "Verification should cover everyone who can be near children, not only teachers." },
      { id: "firstaid", recommended: true, question: "Are teachers trained in first aid and infant/child CPR? Is there a nurse or clinic tie-up?", why: "Minutes matter in an emergency — find out who acts before parents arrive." },
      { id: "drills", question: "How often are fire and evacuation drills run, and is the fire NOC current?", why: "Regular drills mean staff and children know what to do under stress." },
      { id: "pocso", question: "What is the child-protection / POCSO policy, and how is a complaint handled?", why: "A good school has this written down and can explain it in plain words." }
    ]
  },
  {
    id: "fee",
    emoji: "💰",
    name: "Fees & money",
    items: [
      { id: "schedule", recommended: true, question: "Can I get the complete fee schedule in writing — tuition, admission, deposit, transport, daycare and extras?", why: "Verbal quotes change. A written breakdown lets you compare schools honestly." },
      { id: "refund", recommended: true, question: "Exactly what is refundable if we leave, and on what timeline?", why: "Refund terms vary a lot — get the percentages and notice period in writing." },
      { id: "discounts", question: "Are there sibling discounts, scholarships or early-bird offers?", why: "Many schools have these but won't mention them unless you ask." },
      { id: "hike", question: "How much do fees usually rise each year?", why: "Preschool is a multi-year commitment — a 15% annual hike adds up fast." },
      { id: "hidden", question: "What costs come up later — uniforms, books, trips, annual day, photos?", why: "These 'extras' can add tens of thousands a year beyond the headline fee." }
    ]
  },
  {
    id: "tea",
    emoji: "👩‍🏫",
    name: "Teachers & class",
    items: [
      { id: "ratio", recommended: true, question: "What's the adult-to-child ratio in my child's class, and is there always a second adult?", why: "Lower ratios mean more attention; a second adult means cover if one steps out." },
      { id: "meetteacher", recommended: true, question: "Can I meet the actual teacher who would be assigned to my child?", why: "The tour guide is rarely the teacher — meet the person who'll spend the day with your child." },
      { id: "turnover", question: "How long do teachers usually stay? What's the turnover like?", why: "High turnover unsettles young children and often signals problems behind the scenes." },
      { id: "qualifications", question: "What training and qualifications do the teachers have?", why: "Early-years training is different from general teaching — ask specifically." },
      { id: "classsize", question: "What's the maximum number of children in a class?", why: "Even a good ratio feels different in a class of 30 vs 15." }
    ]
  },
  {
    id: "rou",
    emoji: "🧸",
    name: "Daily routine & settling in",
    items: [
      { id: "typicalday", recommended: true, question: "Can you walk me through a typical day, from drop-off to pick-up?", why: "The rhythm of the day tells you more than any brochure." },
      { id: "settling", recommended: true, question: "How do you help a new, crying or anxious child settle in the first weeks?", why: "Separation is hard — a thoughtful settling-in plan makes a huge difference." },
      { id: "nap", question: "What's the nap / rest arrangement, and where do children sleep?", why: "For younger children, where and how they rest matters a lot." },
      { id: "toilet", question: "How is toilet training and diaper changing handled and recorded?", why: "Look for a calm, hygienic, well-documented routine — and no shaming." },
      { id: "screen", question: "Is screen time used at all? When and how much?", why: "Many parents prefer little or no screens at this age — ask for the policy." }
    ]
  },
  {
    id: "lea",
    emoji: "📚",
    name: "Learning & curriculum",
    items: [
      { id: "approach", recommended: true, question: "What curriculum or approach do you follow — Montessori, play-based, blended — and why?", why: "Ask them to explain it in plain words and show it in the classroom." },
      { id: "progress", question: "How do you track and share my child's progress?", why: "You want to know how your child is doing without having to chase the school." },
      { id: "playvslearn", question: "How much of the day is free play vs structured activity?", why: "At this age, play IS learning — but balance matters." },
      { id: "differentiation", question: "How do you support a child who's ahead, or one who needs extra help?", why: "Good teachers meet each child where they are." },
      { id: "homework", question: "Is there homework at this age?", why: "Many experts say formal homework isn't right for preschoolers — see what they say." }
    ]
  },
  {
    id: "foo",
    emoji: "🍎",
    name: "Food & health",
    items: [
      { id: "menu", recommended: true, question: "Is food provided or packed from home? Can I see the actual menu?", why: "Ask for this week's menu, not a sample — and check variety and freshness." },
      { id: "allergies", recommended: true, question: "Exactly how are food allergies identified and prevented day to day?", why: "For an allergic child this can be life-or-death — look for a real, specific system." },
      { id: "sick", question: "What's the sick-child policy — when do you call, and when must a child stay home?", why: "Clear rules protect every child and show how illness spread is handled." },
      { id: "meds", question: "How are medicines given and recorded during the day?", why: "You want a documented, double-checked process — not a casual one." },
      { id: "hygiene", question: "How are handwashing and hygiene built into the daily routine?", why: "Simple habits like handwashing before meals cut illness dramatically." }
    ]
  },
  {
    id: "spa",
    emoji: "🏫",
    name: "Space & facilities",
    items: [
      { id: "walk", recommended: true, question: "Can I walk the outdoor play area, nap room and washrooms myself?", why: "A polished reception can hide tired classrooms — see the real spaces." },
      { id: "outdoor", question: "Is the outdoor play space safe, shaded and right for my child's age?", why: "Daily outdoor time matters — check it's usable in heat and rain." },
      { id: "washrooms", question: "How clean are the washrooms, and are they child-height?", why: "Washrooms are the honest test of how well a place is actually run." },
      { id: "water", question: "Is drinking water safe, and how is it filtered and stored?", why: "A small thing that affects your child every single day." },
      { id: "space", question: "Does the indoor space feel crowded? How much room is there per child?", why: "Cramped rooms raise stress, noise and illness." }
    ]
  },
  {
    id: "log",
    emoji: "🚌",
    name: "Timings, daycare & transport",
    items: [
      { id: "timings", recommended: true, question: "What are the exact timings, and what are the full-day / daycare hours?", why: "Make sure the hours actually fit your family's day." },
      { id: "latepickup", question: "What's the latest pick-up time, and what happens if I'm running late?", why: "Working parents need the real cut-off and any late fees." },
      { id: "transport", question: "Is transport available on my route — with GPS, an attendant and a verified driver?", why: "If you'll use the bus, its safety setup matters as much as the classroom." },
      { id: "calendar", question: "What's the holiday calendar and how many working days a year?", why: "Two schools at the same fee can differ by weeks of actual care." },
      { id: "absence", question: "What happens to fees and care when my child is absent or sick?", why: "Understand whether you pay for days your child can't attend." }
    ]
  },
  {
    id: "com",
    emoji: "📱",
    name: "Communication & trust",
    items: [
      { id: "updates", recommended: true, question: "How and how often will I hear about my child's day?", why: "Daily photos/notes vs a monthly summary is a big lifestyle difference." },
      { id: "currentparents", recommended: true, question: "Can I speak to two or three current parents before deciding?", why: "Current parents tell you what a tour never will." },
      { id: "response", question: "How quickly do you respond when a worried parent messages or calls?", why: "Responsiveness now predicts responsiveness when something's wrong." },
      { id: "complaints", question: "How are parent concerns and complaints actually handled?", why: "Every school has issues — what matters is how they respond." },
      { id: "trial", question: "Can my child do a trial or settling-in session before we commit?", why: "Seeing your child in the space is the best signal of fit." }
    ]
  }
];

/** The default one-tap focus packs from the reference builder. */
export const DEFAULT_FOCUS_PACKS: FocusPack[] = [
  { id: "essentials", label: "Just the essentials", emoji: "⭐", mode: "recommended" },
  { id: "safety", label: "Safety first", emoji: "🛡️", ids: ["cctv", "pickup", "verified", "firstaid", "drills", "pocso", "currentparents", "transport", "walk"] },
  { id: "working", label: "Working parent", emoji: "💼", ids: ["timings", "latepickup", "transport", "absence", "calendar", "updates", "nap", "schedule", "refund"] },
  { id: "health", label: "Allergies & health", emoji: "🍎", ids: ["menu", "allergies", "sick", "meds", "hygiene", "firstaid", "water", "nap"] },
  { id: "all", label: "Everything", emoji: "📋", mode: "all" },
  { id: "clear", label: "Clear all", emoji: "🗑️", mode: "clear" }
];

export interface VisitChecklistProps {
  /** Question bank to render. Defaults to {@link DEFAULT_CHECKLIST}. */
  categories?: ChecklistCategory[];
  /** One-tap presets shown in the Quick-start strip. Defaults to {@link DEFAULT_FOCUS_PACKS}. */
  focusPacks?: FocusPack[];
  /** School the checklist is being built for — shown in the header and export. */
  schoolName?: string;
  /** `localStorage` key for persistence. */
  storageKey?: string;
  /** Persist selections to `localStorage` (SSR-guarded). Defaults to `true`. */
  persist?: boolean;
  /** Show the Quick-start focus-pack strip. Defaults to `true`. */
  showFocusPacks?: boolean;
  /** Allow parents to add their own custom questions. Defaults to `true`. */
  allowCustom?: boolean;
  /**
   * Selection to use on first load when nothing is stored. When omitted, every
   * `recommended` question starts selected.
   */
  defaultSelectedIds?: string[];
  /** Fires with the ordered list of selected ids whenever the selection changes. */
  onChange?: (selectedIds: string[]) => void;
  className?: string;
}

interface CustomQuestion {
  id: string;
  question: string;
}

interface StoredState {
  selected: string[];
  custom: CustomQuestion[];
}

const CUSTOM_CAT_ID = "__custom";

/** Ordered, flattened lookup of every catalogue question id → its metadata. */
function buildLookup(categories: ChecklistCategory[]) {
  const map = new Map<string, { question: string; emoji: string; category: string }>();
  categories.forEach((cat) =>
    cat.items.forEach((item) => map.set(item.id, { question: item.question, emoji: cat.emoji, category: cat.name }))
  );
  return map;
}

interface SummaryGroup {
  emoji: string;
  name: string;
  questions: string[];
}

/**
 * Build a plain-text worksheet from the selected questions — used for both the
 * copy-to-clipboard payload and the print view.
 */
export function buildChecklistText(groups: SummaryGroup[], schoolName?: string): string {
  const lines: string[] = [];
  lines.push("PRESCHOOL VISIT CHECKLIST");
  lines.push(`School: ${schoolName ?? "______________________________"}`);
  lines.push("Visit date: ____________     Rating: ____ / 5");
  lines.push("Prepared with Super Schools");
  lines.push("");
  let counter = 0;
  groups.forEach((group) => {
    lines.push(group.name.toUpperCase());
    group.questions.forEach((q) => {
      counter += 1;
      lines.push(`  ${counter}. ${q}`);
      lines.push("     Answer: ____________________________________________");
      lines.push("");
    });
  });
  lines.push(`— ${counter} question${counter === 1 ? "" : "s"} · superschools`);
  return lines.join("\n");
}

export function VisitChecklist({
  categories = DEFAULT_CHECKLIST,
  focusPacks = DEFAULT_FOCUS_PACKS,
  schoolName,
  storageKey = "ss_visit_checklist_v1",
  persist = true,
  showFocusPacks = true,
  allowCustom = true,
  defaultSelectedIds,
  onChange,
  className
}: VisitChecklistProps) {
  const recommendedIds = useMemo(
    () => categories.flatMap((c) => c.items.filter((i) => i.recommended).map((i) => i.id)),
    [categories]
  );

  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(defaultSelectedIds ?? recommendedIds)
  );
  const [custom, setCustom] = useState<CustomQuestion[]>([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [open, setOpen] = useState<string[]>(() => {
    const seed = new Set(defaultSelectedIds ?? recommendedIds);
    const withSel = categories.filter((c) => c.items.some((i) => seed.has(i.id))).map((c) => c.id);
    return withSel.length ? withSel : categories.slice(0, 1).map((c) => c.id);
  });

  const loadedRef = useRef(false);
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const customSeq = useRef(1);
  const rootId = useId();

  const lookup = useMemo(() => buildLookup(categories), [categories]);

  // ---- hydrate from localStorage (client-only) ----
  useEffect(() => {
    if (!persist || typeof window === "undefined") {
      loadedRef.current = true;
      return;
    }
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const data = JSON.parse(raw) as Partial<StoredState>;
        if (Array.isArray(data.custom)) {
          setCustom(data.custom);
          customSeq.current = data.custom.length + 1;
        }
        if (Array.isArray(data.selected)) setSelected(new Set(data.selected));
      }
    } catch {
      /* storage unavailable — run in memory only */
    }
    loadedRef.current = true;
  }, [persist, storageKey]);

  // ---- persist on change (after hydration) ----
  useEffect(() => {
    if (!persist || typeof window === "undefined" || !loadedRef.current) return;
    try {
      const payload: StoredState = { selected: Array.from(selected), custom };
      window.localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, [selected, custom, persist, storageKey]);

  useEffect(() => {
    return () => {
      if (statusTimer.current) clearTimeout(statusTimer.current);
    };
  }, []);

  const flash = useCallback((msg: string) => {
    setStatus(msg);
    if (statusTimer.current) clearTimeout(statusTimer.current);
    statusTimer.current = setTimeout(() => setStatus(null), 2400);
  }, []);

  // ---- derived: ordered selected + grouped summary ----
  const allCatalogueIds = useMemo(
    () => categories.flatMap((c) => c.items.map((i) => i.id)),
    [categories]
  );
  const totalCount = allCatalogueIds.length + custom.length;
  const selectedCount = useMemo(
    () =>
      allCatalogueIds.filter((id) => selected.has(id)).length +
      custom.filter((c) => selected.has(c.id)).length,
    [allCatalogueIds, custom, selected]
  );

  const groups: SummaryGroup[] = useMemo(() => {
    const out: SummaryGroup[] = [];
    categories.forEach((cat) => {
      const picked = cat.items.filter((i) => selected.has(i.id)).map((i) => i.question);
      if (picked.length) out.push({ emoji: cat.emoji, name: cat.name, questions: picked });
    });
    const customPicked = custom.filter((c) => selected.has(c.id)).map((c) => c.question);
    if (customPicked.length) out.push({ emoji: "📝", name: "Your own questions", questions: customPicked });
    return out;
  }, [categories, custom, selected]);

  // ---- notify parent ----
  const orderedSelectedIds = useMemo(
    () => [
      ...allCatalogueIds.filter((id) => selected.has(id)),
      ...custom.filter((c) => selected.has(c.id)).map((c) => c.id)
    ],
    [allCatalogueIds, custom, selected]
  );
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  useEffect(() => {
    onChangeRef.current?.(orderedSelectedIds);
  }, [orderedSelectedIds]);

  // ---- mutations ----
  const toggle = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleCategory = useCallback((cat: ChecklistCategory, selectAll: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      cat.items.forEach((i) => (selectAll ? next.add(i.id) : next.delete(i.id)));
      return next;
    });
  }, []);

  const applyPack = useCallback(
    (pack: FocusPack) => {
      let nextIds: string[] = [];
      if (pack.mode === "clear") {
        nextIds = [];
      } else if (pack.mode === "all") {
        nextIds = [...allCatalogueIds, ...custom.map((c) => c.id)];
      } else if (pack.mode === "recommended") {
        nextIds = recommendedIds;
      } else if (pack.ids) {
        nextIds = pack.ids.filter((id) => lookup.has(id));
      }
      const nextSet = new Set(nextIds);
      setSelected(nextSet);
      const catsWithSel = categories.filter((c) => c.items.some((i) => nextSet.has(i.id))).map((c) => c.id);
      setOpen(
        pack.mode === "clear"
          ? categories.slice(0, 1).map((c) => c.id)
          : catsWithSel.length
            ? catsWithSel
            : categories.slice(0, 1).map((c) => c.id)
      );
      flash(pack.mode === "clear" ? "Checklist cleared" : `Loaded “${pack.label}”`);
    },
    [allCatalogueIds, categories, custom, flash, lookup, recommendedIds]
  );

  const addCustom = useCallback(() => {
    const value = draft.trim();
    if (!value) return;
    const id = `custom-${customSeq.current++}`;
    setCustom((prev) => [...prev, { id, question: value }]);
    setSelected((prev) => new Set(prev).add(id));
    setDraft("");
    setOpen((prev) => (prev.includes(CUSTOM_CAT_ID) ? prev : [...prev, CUSTOM_CAT_ID]));
    flash("Added your question");
  }, [draft, flash]);

  const removeCustom = useCallback((id: string) => {
    setCustom((prev) => prev.filter((c) => c.id !== id));
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  // ---- exports ----
  const isEmpty = selectedCount === 0;

  const handleCopy = useCallback(async () => {
    if (isEmpty || typeof window === "undefined") return;
    const text = buildChecklistText(groups, schoolName);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        flash("Copied to clipboard");
        return;
      }
      throw new Error("clipboard unavailable");
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        flash("Copied to clipboard");
      } catch {
        flash("Couldn't copy — try Print instead");
      }
    }
  }, [groups, isEmpty, schoolName, flash]);

  const handlePrint = useCallback(() => {
    if (isEmpty || typeof window === "undefined") return;
    window.print();
  }, [isEmpty]);

  const pct = totalCount > 0 ? Math.round((selectedCount / totalCount) * 100) : 0;

  return (
    <div
      className={cn(
        "grid grid-cols-1 items-start gap-6 text-[15px] text-foreground lg:grid-cols-[1.5fr_1fr]",
        className
      )}
    >
      {/* ---------------- LEFT: builder ---------------- */}
      <div className="min-w-0 space-y-4">
        {showFocusPacks && (
          <Card variant="outline" className="p-5">
            <h3 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.05em] text-ink-3">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden />
              Quick start
            </h3>
            <p className="mt-1 text-[13px] text-ink-3">
              In a hurry? Tap a focus pack to pre-select the right questions — then fine-tune below.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {focusPacks.map((pack) => {
                const isClear = pack.mode === "clear";
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => applyPack(pack)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-semibold outline-none transition-colors",
                      "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      isClear
                        ? "ml-auto border-line text-ink-3 hover:border-destructive hover:bg-red-50 hover:text-destructive"
                        : "border-line bg-card text-ink-2 hover:border-primary hover:bg-accent hover:text-primary"
                    )}
                  >
                    <span aria-hidden>{pack.emoji}</span>
                    {pack.label}
                  </button>
                );
              })}
            </div>
          </Card>
        )}

        <AccordionPrimitive.Root
          type="multiple"
          value={open}
          onValueChange={setOpen}
          className="flex flex-col gap-3"
        >
          {categories.map((cat) => {
            const count = cat.items.filter((i) => selected.has(i.id)).length;
            const allOn = count === cat.items.length && cat.items.length > 0;
            return (
              <CategorySection
                key={cat.id}
                idBase={`${rootId}-${cat.id}`}
                emoji={cat.emoji}
                name={cat.name}
                count={count}
                total={cat.items.length}
                value={cat.id}
                allSelected={allOn}
                onToggleAll={() => toggleCategory(cat, !allOn)}
              >
                {cat.items.map((item) => (
                  <ItemRow
                    key={item.id}
                    id={`${rootId}-${item.id}`}
                    question={item.question}
                    why={item.why}
                    checked={selected.has(item.id)}
                    onToggle={() => toggle(item.id)}
                  />
                ))}
              </CategorySection>
            );
          })}

          {allowCustom && custom.length > 0 && (
            <CategorySection
              idBase={`${rootId}-custom`}
              emoji="📝"
              name="Your own questions"
              count={custom.filter((c) => selected.has(c.id)).length}
              total={custom.length}
              value={CUSTOM_CAT_ID}
            >
              {custom.map((c) => (
                <ItemRow
                  key={c.id}
                  id={`${rootId}-${c.id}`}
                  question={c.question}
                  checked={selected.has(c.id)}
                  onToggle={() => toggle(c.id)}
                  onRemove={() => removeCustom(c.id)}
                />
              ))}
            </CategorySection>
          )}
        </AccordionPrimitive.Root>

        {allowCustom && (
          <Card variant="ghost" className="border border-dashed border-line p-5">
            <h3 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.05em] text-ink-3">
              <Plus className="h-4 w-4 text-primary" aria-hidden />
              Add your own question
            </h3>
            <div className="mt-3 flex gap-2.5">
              <input
                type="text"
                value={draft}
                maxLength={160}
                aria-label="Your own question"
                placeholder="e.g. Do you celebrate festivals from different cultures?"
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustom();
                  }
                }}
                className={cn(
                  "min-w-0 flex-1 rounded-lg border border-input bg-card px-3.5 py-2.5 text-[14px] text-foreground outline-none transition-colors",
                  "placeholder:text-ink-4 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                )}
              />
              <Button type="button" onClick={addCustom} disabled={!draft.trim()}>
                Add
              </Button>
            </div>
          </Card>
        )}
      </div>

      {/* ---------------- RIGHT: summary rail ---------------- */}
      <Card variant="raised" className="lg:sticky lg:top-6">
        <div className="border-b border-line p-5">
          <h2 className="flex items-center gap-2 text-[16px] font-bold tracking-[-0.02em] text-foreground">
            <ClipboardCheck className="h-5 w-5 text-primary" aria-hidden />
            Your visit checklist
          </h2>
          <div className="mt-3.5 flex items-baseline gap-2">
            <span
              className={cn(
                "tabular text-[32px] font-extrabold leading-none",
                isEmpty ? "text-ink-4" : "text-success"
              )}
            >
              {selectedCount}
            </span>
            <span className="text-[12.5px] leading-tight text-ink-3">
              {selectedCount === 1 ? "question" : "questions"} selected
              {groups.length > 0 && ` · ${groups.length} ${groups.length === 1 ? "topic" : "topics"}`}
            </span>
          </div>
          <div className="mt-4">
            <Progress
              value={selectedCount}
              max={totalCount}
              tone="success"
              size="sm"
              showLabel
              label="Checklist coverage"
              completeAccent
              ariaLabel="Checklist coverage"
              valueText={`${selectedCount} of ${totalCount} questions selected`}
            />
          </div>
        </div>

        <div className="p-5" aria-live="polite">
          {isEmpty ? (
            <div className="py-4 text-center text-[13px] leading-relaxed text-ink-3">
              <ClipboardList className="mx-auto mb-2.5 h-8 w-8 text-ink-4" strokeWidth={1.6} aria-hidden />
              No questions yet.
              <br />
              Tap a focus pack above, or pick the questions that matter to you.
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                {groups.map((g) => (
                  <Badge key={g.name} variant="outline" className="gap-1.5 bg-surface-2 py-1 pl-2.5 pr-1.5">
                    <span aria-hidden>{g.emoji}</span>
                    <span className="text-[12.5px] font-semibold text-ink-2">{g.name}</span>
                    <span className="tabular inline-grid h-[19px] min-w-[19px] place-items-center rounded-full bg-success px-1.5 text-[11px] font-bold text-success-foreground">
                      {g.questions.length}
                    </span>
                  </Badge>
                ))}
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed text-ink-3">
                Your questions are ready — copy them to your phone or print the worksheet to take on your visit.
              </p>
            </>
          )}
        </div>

        <div className="grid gap-2.5 border-t border-line p-5">
          <Button
            type="button"
            fullWidth
            elevated
            onClick={handlePrint}
            disabled={isEmpty}
            leftIcon={<Printer className="h-4 w-4" aria-hidden />}
          >
            Print worksheet
          </Button>
          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={handleCopy}
            disabled={isEmpty}
            leftIcon={<Copy className="h-4 w-4" aria-hidden />}
          >
            Copy as text
          </Button>
          <p
            role="status"
            aria-live="polite"
            className={cn(
              "min-h-[18px] text-center text-[12.5px] font-semibold text-success transition-opacity",
              status ? "opacity-100" : "opacity-0"
            )}
          >
            {status}
          </p>
        </div>
      </Card>
    </div>
  );
}

/* ---------------- internal pieces ---------------- */

interface CategorySectionProps {
  idBase: string;
  emoji: string;
  name: string;
  count: number;
  total: number;
  value: string;
  allSelected?: boolean;
  onToggleAll?: () => void;
  children: ReactNode;
}

function CategorySection({
  idBase,
  emoji,
  name,
  count,
  total,
  value,
  allSelected,
  onToggleAll,
  children
}: CategorySectionProps) {
  const hasSel = count > 0;
  return (
    <AccordionPrimitive.Item
      value={value}
      className="overflow-hidden rounded-xl border border-line bg-card shadow-ds-sm transition-shadow data-[state=open]:shadow-ds"
    >
      <AccordionPrimitive.Header className="flex">
        <AccordionPrimitive.Trigger
          className={cn(
            "group flex w-full items-center gap-3 px-4 py-3.5 text-left outline-none transition-colors",
            "hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          )}
        >
          <span
            className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[11px] bg-accent text-[19px]"
            aria-hidden
          >
            {emoji}
          </span>
          <span className="min-w-0 flex-1 text-[15.5px] font-bold text-foreground">{name}</span>
          <span
            className={cn(
              "tabular shrink-0 rounded-full px-2.5 py-1 text-[12px] font-bold",
              hasSel ? "bg-teal-50 text-success" : "bg-surface-2 text-ink-4"
            )}
          >
            {count} / {total}
          </span>
          <ChevronDown
            className="h-5 w-5 shrink-0 text-ink-3 transition-transform duration-200 group-data-[state=open]:rotate-180"
            aria-hidden
          />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>

      <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        {onToggleAll && (
          <div className="flex justify-end border-t border-line px-4 py-2.5">
            <button
              type="button"
              onClick={onToggleAll}
              aria-describedby={idBase}
              className="rounded-md px-2.5 py-1 text-[12px] font-semibold text-primary outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
            >
              {allSelected ? "Clear all" : "Select all"}
            </button>
          </div>
        )}
        <div className="grid gap-2.5 px-4 pb-4 pt-1">{children}</div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  );
}

interface ItemRowProps {
  id: string;
  question: string;
  why?: string;
  checked: boolean;
  onToggle: () => void;
  onRemove?: () => void;
}

function ItemRow({ id, question, why, checked, onToggle, onRemove }: ItemRowProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-lg border-[1.5px] p-3.5 transition-colors",
        checked ? "border-success bg-teal-50/60" : "border-line bg-card hover:border-ink-3"
      )}
    >
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={() => onToggle()}
        className="mt-0.5"
        aria-label={question}
      />
      <label htmlFor={id} className="min-w-0 flex-1 cursor-pointer">
        <span
          className={cn(
            "block text-[13.8px] font-semibold leading-snug",
            checked ? "text-ink-2" : "text-foreground"
          )}
        >
          {question}
        </span>
        {why && (
          <span className="mt-1.5 flex items-start gap-1.5 text-[12px] leading-snug text-ink-3">
            <HelpCircle className="mt-px h-3.5 w-3.5 shrink-0 text-ink-4" aria-hidden />
            <span>{why}</span>
          </span>
        )}
      </label>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove question: ${question}`}
          className="shrink-0 rounded-md p-1 text-ink-4 outline-none transition-colors hover:bg-red-50 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
      )}
    </div>
  );
}

export default VisitChecklist;
