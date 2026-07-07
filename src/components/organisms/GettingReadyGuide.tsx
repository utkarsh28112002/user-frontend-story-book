"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode
} from "react";
import {
  ArrowRight,
  Check,
  Heart,
  Info,
  Sparkles,
  Sun,
  type LucideIcon
} from "lucide-react";
import { Card } from "@/components/molecules/Card";
import { InfoCallout } from "@/components/molecules/InfoCallout";
import { Link } from "@/components/atoms/Link";
import { cn } from "@/lib/utils";

/**
 * GettingReadyGuide — an editorial parent-guide **organism** for the Super Schools
 * user side. It composes a hero, an article lede, a checkable **numbered step
 * grid** (the "what to practise" plan), a set of tinted **InfoCallouts** (what's
 * normal / first morning / when to check in), a short "how this works" strip, a
 * **related links** card and a gradient CTA.
 *
 * The numbered step grid is real: each step toggles done, drives a progress bar
 * and persists to `localStorage` (guarded by `typeof window`), so a returning
 * parent keeps their ticks. All content is prop-driven with sensible preschool
 * defaults drawn from the getting-ready reference page.
 */

/** A single numbered, checkable practise step. */
export interface GuideStep {
  /** Short imperative title (also the persistence key). */
  title: string;
  /** Supporting how-to copy. */
  description: string;
  /** Optional urgency pill, e.g. "Start now" / "1 week before". */
  tag?: string;
}

/** A tinted InfoCallout block with a bulleted body. */
export interface GuideCallout {
  tone: "ok" | "warm" | "alert" | "info";
  /** Lead line of the callout. */
  title: string;
  /** Short teaser under the title. */
  teaser?: string;
  /** Bullet items (rich nodes allowed). */
  items: ReactNode[];
  /** Optional italic footnote. */
  footnote?: string;
  /** Override the tone's default icon. */
  icon?: LucideIcon;
}

/** A step in the "how this works" strip. */
export interface GuideHowStep {
  title: string;
  description: string;
}

/** A related-guide link. */
export interface GuideLink {
  label: string;
  href: string;
  description?: string;
}

/** The closing gradient CTA. */
export interface GuideCta {
  title: string;
  description: string;
  actionLabel: string;
  href: string;
}

export interface GettingReadyGuideProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Uppercase eyebrow pill above the headline. */
  eyebrow?: string;
  /** Page headline. */
  title?: string;
  /** Lead paragraph under the headline. */
  intro?: string;
  /** Warm "the read" callout body shown above the plan. */
  lede?: ReactNode;
  /** Heading for the numbered step grid. */
  practiseTitle?: string;
  /** The numbered, checkable practise steps. */
  steps?: GuideStep[];
  /** Tinted InfoCallout blocks. */
  callouts?: GuideCallout[];
  /** Heading for the "how this works" strip. */
  howItWorksTitle?: string;
  /** The 3-step "how this works" strip. */
  howItWorks?: GuideHowStep[];
  /** Heading for the related-links card. */
  relatedTitle?: string;
  /** Related guide links. */
  relatedLinks?: GuideLink[];
  /** Closing CTA card. */
  cta?: GuideCta | null;
  /** localStorage key for persisted ticks. Pass `null` to disable persistence. */
  storageKey?: string | null;
  /** Fires whenever a step is ticked or un-ticked. */
  onStepToggle?: (title: string, checked: boolean) => void;
}

const toneIcon: Record<GuideCallout["tone"], LucideIcon> = {
  ok: Heart,
  warm: Sun,
  alert: Info,
  info: Info
};

export const DEFAULT_STEPS: GuideStep[] = [
  {
    title: "Practise short goodbyes",
    description:
      "Leave your child with a familiar adult for 10–15 minutes, then slowly build up. The goal: the first day isn't the first time you've been apart.",
    tag: "Start now"
  },
  {
    title: "Set a goodbye ritual",
    description:
      "Pick a short, predictable goodbye — a hug, a wave and “see you after snack.” Say it, then go. Lingering or sneaking out both make it harder."
  },
  {
    title: "Talk the day through",
    description:
      "In simple words, walk through the morning: how you'll get there, what they'll do, and when you'll be back. A “first day of school” picture book helps it click."
  },
  {
    title: "Warm up to the place",
    description:
      "Look at the school photos together, visit the gate or playground if you can, and ask the school about a trial or phase-in day so it feels familiar."
  },
  {
    title: "Build toilet independence",
    description:
      "Practise pulling pants up and down, regular potty trips and hand-washing. Tell the school where your child is — good ones follow the child's lead."
  },
  {
    title: "Lock the morning routine",
    description:
      "About a week before, run the real timings — same wake-up, breakfast and leave time — so mornings feel familiar, not rushed.",
    tag: "1 week before"
  }
];

export const DEFAULT_CALLOUTS: GuideCallout[] = [
  {
    tone: "ok",
    title: "What's normal in the first days",
    teaser: "Crying, clinginess and a short settling-in period are all expected.",
    items: [
      <>
        Crying at drop-off is one of the most common things at this age — and it{" "}
        <strong>usually stops within minutes</strong> of you leaving.
      </>,
      <>
        Settling in often takes anywhere from a{" "}
        <strong>few days to about two weeks</strong>. Some children take a little
        longer, and that's okay.
      </>,
      <>
        A bit of regression — extra clinginess, broken sleep, the odd accident — is
        normal in the first weeks and passes.
      </>
    ]
  },
  {
    tone: "warm",
    title: "On the first morning",
    teaser: "A few simple things make that first drop-off go smoothly.",
    items: [
      "The night before, pack the bag together and lay out clothes — then an early night.",
      "Keep breakfast calm and leave a few minutes early, so no one feels rushed.",
      "If the school allows it, send a small comfort item — a favourite toy or a family photo.",
      "Make your goodbye short, warm and confident: a hug, your ritual, then go."
    ]
  },
  {
    tone: "alert",
    title: "When to check in with the teacher or doctor",
    teaser: "Most wobbles pass — here's when it's worth asking for help.",
    items: [
      <>
        Distress at drop-off isn't easing after about <strong>3–4 weeks</strong>.
      </>,
      "Your child regularly refuses to go, or won't enter the room at all.",
      "Tummy aches, headaches or sleep trouble that show up mainly around drop-off.",
      "The worry is spilling into eating, sleeping or play at home."
    ],
    footnote:
      "General guidance only — your child's teacher and paediatrician know your situation best."
  }
];

export const DEFAULT_HOW_IT_WORKS: GuideHowStep[] = [
  {
    title: "Tell us about your child",
    description:
      "Three quick taps — when school starts, time spent apart so far, and what's worrying you most."
  },
  {
    title: "Get your plan & tick it off",
    description:
      "A personalised list of things to practise. Tick each one as you go and watch your progress fill up."
  },
  {
    title: "Keep it close",
    description:
      "Download or print the plan for the fridge, so the whole family is ready for the big morning."
  }
];

export const DEFAULT_RELATED_LINKS: GuideLink[] = [
  {
    label: "How preschool fees work in India",
    href: "#fees",
    description: "Term fees, deposits and what's really included."
  },
  {
    label: "Questions to ask on a school visit",
    href: "#visit",
    description: "A printable checklist for your first walkthrough."
  },
  {
    label: "Settling-in: the first two weeks",
    href: "#settling",
    description: "A day-by-day guide to those early mornings."
  }
];

const DEFAULT_CTA: GuideCta = {
  title: "Meet the teacher before day one",
  description:
    "Seeing the room and a familiar face makes the first morning far easier. Book a quick visit at the school.",
  actionLabel: "Book a visit",
  href: "#book"
};

const DEFAULT_INTRO =
  "Once you've chosen a school, the next worry is usually the first morning. We've turned advice from paediatricians and early-years educators into a simple plan — what to practise now, what's perfectly normal in the early days, and when it's worth a word with the teacher.";

const DEFAULT_LEDE = (
  <>
    Your child hasn't spent much time apart from you yet, so the priority is{" "}
    <strong>gentle, daily separation practice</strong> — start small and build up
    slowly while you have time.
  </>
);

function readTicks(key: string | null): Record<string, boolean> {
  if (!key || typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function GettingReadyGuide({
  eyebrow = "Prep for day one",
  title = "Getting your child ready for preschool",
  intro = DEFAULT_INTRO,
  lede = DEFAULT_LEDE,
  practiseTitle = "What to practise",
  steps = DEFAULT_STEPS,
  callouts = DEFAULT_CALLOUTS,
  howItWorksTitle = "How this works",
  howItWorks = DEFAULT_HOW_IT_WORKS,
  relatedTitle = "Keep reading",
  relatedLinks = DEFAULT_RELATED_LINKS,
  cta = DEFAULT_CTA,
  storageKey = "ss_getready_v1",
  onStepToggle,
  className,
  ...props
}: GettingReadyGuideProps) {
  const [ticked, setTicked] = useState<Record<string, boolean>>({});

  // Hydrate persisted ticks after mount (guarded for SSR).
  useEffect(() => {
    setTicked(readTicks(storageKey));
  }, [storageKey]);

  const persist = useCallback(
    (next: Record<string, boolean>) => {
      if (!storageKey || typeof window === "undefined") return;
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        /* private mode / quota — ignore */
      }
    },
    [storageKey]
  );

  const toggle = useCallback(
    (stepTitle: string) => {
      setTicked((prev) => {
        const next = { ...prev, [stepTitle]: !prev[stepTitle] };
        if (!next[stepTitle]) delete next[stepTitle];
        persist(next);
        onStepToggle?.(stepTitle, Boolean(next[stepTitle]));
        return next;
      });
    },
    [persist, onStepToggle]
  );

  const doneCount = useMemo(
    () => steps.reduce((n, s) => n + (ticked[s.title] ? 1 : 0), 0),
    [steps, ticked]
  );
  const total = steps.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  const allDone = total > 0 && doneCount === total;

  return (
    <article
      className={cn("mx-auto max-w-[860px] text-[15px] text-foreground", className)}
      {...props}
    >
      {/* HERO */}
      <header>
        {eyebrow && (
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-warning">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {eyebrow}
          </span>
        )}
        <h1 className="max-w-[20ch] text-[clamp(1.625rem,4vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em]">
          {title}
        </h1>
        {intro && (
          <p className="mt-3.5 max-w-[64ch] text-[16px] leading-relaxed text-ink-2">
            {intro}
          </p>
        )}
      </header>

      {/* LEDE — the warm read */}
      {lede && (
        <InfoCallout
          tone="warm"
          icon={Sparkles}
          title="Your personalised prep plan"
          className="mt-8"
        >
          {lede}
        </InfoCallout>
      )}

      {/* NUMBERED STEP GRID — checkable practise plan */}
      {steps.length > 0 && (
        <Card variant="elevated" className="mt-4 p-6 sm:p-7">
        <div className="mb-3.5 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-[15.5px] font-bold tracking-[-0.01em]">
            <Check className="h-[18px] w-[18px] text-primary" aria-hidden />
            {practiseTitle}
          </h2>
          <span
            className={cn(
              "tabular whitespace-nowrap text-[12.5px] font-bold",
              allDone ? "text-success" : "text-ink-3"
            )}
            aria-live="polite"
          >
            {allDone ? "All done 🎉" : `${doneCount} of ${total} done`}
          </span>
        </div>

        {/* progress bar */}
        <div
          className="mb-5 h-2 overflow-hidden rounded-full border border-line bg-surface-2"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Practise progress"
        >
          <div
            className="h-full rounded-full bg-success transition-[width] duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>

        <ol className="grid gap-2.5 sm:grid-cols-2">
          {steps.map((step, i) => {
            const done = Boolean(ticked[step.title]);
            return (
              <li key={step.title}>
                <button
                  type="button"
                  onClick={() => toggle(step.title)}
                  aria-pressed={done}
                  className={cn(
                    "flex h-full w-full items-start gap-3 rounded-lg border-[1.5px] p-3.5 text-left outline-none transition-colors",
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    done
                      ? "border-success bg-success/10"
                      : "border-line bg-card hover:border-primary/60"
                  )}
                >
                  {/* checkbox / number */}
                  <span
                    className={cn(
                      "tabular mt-0.5 grid h-6 w-6 flex-shrink-0 place-items-center rounded-md text-[11px] font-extrabold transition-colors",
                      done
                        ? "bg-success text-white"
                        : "bg-accent text-primary"
                    )}
                    aria-hidden
                  >
                    {done ? <Check className="h-3.5 w-3.5" strokeWidth={3.2} /> : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "text-[14px] font-bold leading-snug",
                          done ? "text-ink-2" : "text-foreground"
                        )}
                      >
                        {step.title}
                      </span>
                      {step.tag && (
                        <span className="rounded-full border border-warning/25 bg-warning/10 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.03em] text-warning">
                          {step.tag}
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-ink-2">
                      {step.description}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-center text-[12px] text-ink-4">
          Tick each one as you practise it.
        </p>
        </Card>
      )}

      {/* INFO CALLOUTS */}
      {callouts.length > 0 && (
        <div className="mt-4 grid gap-3">
          {callouts.map((c) => (
            <InfoCallout
              key={c.title}
              tone={c.tone}
              icon={c.icon ?? toneIcon[c.tone]}
              title={c.title}
            >
              {c.teaser && (
                <p className="mb-2 text-[12.5px] text-ink-3">{c.teaser}</p>
              )}
              <ul className="grid gap-2">
                {c.items.map((item, idx) => (
                  <li key={idx} className="flex gap-2 leading-relaxed">
                    <span
                      className={cn(
                        "mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full",
                        c.tone === "ok" && "bg-success",
                        c.tone === "warm" && "bg-warning",
                        c.tone === "alert" && "bg-destructive",
                        c.tone === "info" && "bg-primary"
                      )}
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {c.footnote && (
                <p className="mt-3 text-[12px] italic text-ink-3">{c.footnote}</p>
              )}
            </InfoCallout>
          ))}
        </div>
      )}

      {/* HOW THIS WORKS */}
      {howItWorks.length > 0 && (
        <Card variant="outline" className="mt-8 p-6 sm:p-7">
          <h2 className="mb-4 text-base font-bold tracking-[-0.01em]">
            {howItWorksTitle}
          </h2>
          <ol className="grid gap-5 sm:grid-cols-3">
            {howItWorks.map((s, i) => (
              <li key={s.title} className="flex items-start gap-3">
                <span
                  className="tabular grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg bg-warning/10 text-[14px] font-extrabold text-warning"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[14px] font-bold">{s.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-3">
                    {s.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      )}

      {/* RELATED LINKS */}
      {relatedLinks.length > 0 && (
        <Card variant="outline" className="mt-4 p-6 sm:p-7">
          <h2 className="mb-4 text-base font-bold tracking-[-0.01em]">
            {relatedTitle}
          </h2>
          <ul className="grid gap-1">
            {relatedLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  variant="arrow"
                  className="w-full items-start justify-between rounded-lg px-3 py-3 hover:bg-surface-2"
                >
                  <span className="flex min-w-0 flex-col text-left">
                    <span className="font-semibold text-foreground">{l.label}</span>
                    {l.description && (
                      <span className="mt-0.5 text-[13px] font-normal text-ink-3">
                        {l.description}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* CTA */}
      {cta && (
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl bg-gradient-to-br from-primary to-blue-700 p-7 text-white shadow-ds">
            <div className="max-w-[48ch]">
              <h2 className="text-[19px] font-bold tracking-[-0.01em]">{cta.title}</h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/90">
                {cta.description}
              </p>
            </div>
            <a
              href={cta.href}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-[14.5px] font-bold text-primary outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              {cta.actionLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      )}
    </article>
  );
}

export default GettingReadyGuide;
