import { forwardRef, HTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { BadgeCheck, Camera, Clock, MessageCircle, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatTile, type StatTileProps } from "@/components/molecules/StatTile";
import { Link } from "@/components/atoms/Link";

/**
 * VerifyStrip — the editorial "trust band" organism from the Super Schools
 * preschool detail page (`.verify-strip`). It pairs a verified badge + heading
 * with a row of {@link StatTile}s describing the verification methodology and a
 * pair of trust links (report an issue / how we verify).
 *
 * Two forms:
 * - `editorial` — the detail-page band: badge, "Editorially verified profile"
 *   heading, a plain-English promise (zero paid rank placements) and four
 *   `vs-stat` methodology tiles (last verified, fields confirmed, paid
 *   placements, signals checked).
 * - `tiers` — the listing "How we verify" four-tier trust model: Verified,
 *   Photos confirmed, Fees confirmed, Replies fast. No star ratings, no paid
 *   badges.
 */
const verifyStripVariants = cva(
  "rounded-lg border border-line bg-surface-2 text-left",
  {
    variants: {
      density: {
        comfortable: "p-6",
        compact: "p-4"
      }
    },
    defaultVariants: { density: "comfortable" }
  }
);

/** A single row inside the four-tier "How we verify" trust model. */
export interface VerifyTier {
  /** Short tier label (e.g. `Verified`, `Photos confirmed`). */
  label: string;
  /** One-line proof of what the tier attests (e.g. `School confirmed core details`). */
  description: string;
  /** Optional leading glyph; defaults to a tier-appropriate lucide icon. */
  icon?: ReactNode;
}

/** A verification methodology stat rendered as a `card`-variant {@link StatTile}. */
export interface VerifyStat {
  /** Headline value (e.g. `Mar 2026`, `42`, `0`). */
  value: ReactNode;
  /** Supporting caption (e.g. `Last verified`, `Paid rank placements`). */
  label: ReactNode;
  /** Optional tone forwarded to the tile value colour. */
  tone?: StatTileProps["tone"];
}

export interface VerifyStripProps
  extends Omit<HTMLAttributes<HTMLElement>, "title">,
    VariantProps<typeof verifyStripVariants> {
  /** Which trust surface to render. */
  variant?: "editorial" | "tiers";
  /** Badge / heading text (defaults per variant). */
  heading?: string;
  /** Supporting promise copy under the heading. */
  description?: ReactNode;
  /** Methodology tiles for the `editorial` band. */
  stats?: VerifyStat[];
  /** Trust tiers for the `tiers` variant. */
  tiers?: VerifyTier[];
  /** Link label + href/handler for "report an issue". Hidden when omitted. */
  reportLabel?: string;
  reportHref?: string;
  onReport?: () => void;
  /** Link label + href/handler for "how we verify". Hidden when omitted. */
  verifyLabel?: string;
  verifyHref?: string;
  onVerify?: () => void;
}

const DEFAULT_TIERS: VerifyTier[] = [
  { label: "Verified", description: "School confirmed core details", icon: <BadgeCheck /> },
  { label: "Photos confirmed", description: "Campus photos reviewed", icon: <Camera /> },
  { label: "Fees confirmed", description: "Updated within 30 days", icon: <Wallet /> },
  { label: "Replies fast", description: "Responds within 24 hrs", icon: <MessageCircle /> }
];

export const VerifyStrip = forwardRef<HTMLElement, VerifyStripProps>(function VerifyStrip(
  {
    className,
    density,
    variant = "editorial",
    heading,
    description,
    stats,
    tiers,
    reportLabel = "Report an issue",
    reportHref,
    onReport,
    verifyLabel = "How we verify",
    verifyHref,
    onVerify,
    ...props
  },
  ref
) {
  const isTiers = variant === "tiers";
  const resolvedHeading =
    heading ?? (isTiers ? "How we verify" : "Editorially verified profile");
  const resolvedTiers = tiers ?? DEFAULT_TIERS;
  const showReport = Boolean(reportHref || onReport);
  const showVerify = Boolean(verifyHref || onVerify);
  const showLinks = showReport || showVerify;

  return (
    <section
      ref={ref}
      className={cn(verifyStripVariants({ density }), className)}
      aria-label={resolvedHeading}
      {...props}
    >
      <div className="mb-4">
        <div className="inline-flex items-center gap-1.5 text-sm font-bold text-success">
          <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden />
          {resolvedHeading}
        </div>
        {description ? (
          <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-ink-2">{description}</p>
        ) : null}
      </div>

      {isTiers ? (
        <ul className="mb-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {resolvedTiers.map((tier) => (
            <li
              key={tier.label}
              className="flex items-start gap-2.5 rounded-lg border border-line bg-card p-3.5"
            >
              <span
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-50 text-success [&_svg]:h-3.5 [&_svg]:w-3.5"
                aria-hidden
              >
                {tier.icon}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold leading-tight text-foreground">
                  {tier.label}
                </span>
                <span className="text-[11.5px] font-medium leading-tight text-ink-3">
                  {tier.description}
                </span>
              </span>
            </li>
          ))}
        </ul>
      ) : stats && stats.length > 0 ? (
        <div className="mb-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatTile
              key={`${stat.label}-${i}`}
              variant="card"
              tone={stat.tone}
              value={stat.value}
              label={stat.label}
            />
          ))}
        </div>
      ) : null}

      {showLinks ? (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
          {showReport ? (
            <Link
              variant="muted"
              href={reportHref ?? "#"}
              onClick={onReport}
              leftIcon={<Clock className="h-3.5 w-3.5" aria-hidden />}
            >
              {reportLabel}
            </Link>
          ) : null}
          {showVerify ? (
            <Link
              variant="default"
              href={verifyHref ?? "#"}
              onClick={onVerify}
              leftIcon={<BadgeCheck className="h-3.5 w-3.5" aria-hidden />}
            >
              {verifyLabel}
            </Link>
          ) : null}
        </div>
      ) : null}
    </section>
  );
});

export { verifyStripVariants };
export default VerifyStrip;
