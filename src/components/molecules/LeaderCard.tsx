import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/atoms/Avatar";

/**
 * LeaderCard — the "School Team → Leadership" molecule of the Super Schools
 * user-side design system. Mirrors the detail page's `.leader-card`: a tinted
 * surface row pairing a monogram/photo Avatar with the leader's name, uppercase
 * role and a credentials line, plus an optional italic `.leader-quote`
 * blockquote in a primary-tinted callout.
 */
export interface LeaderCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "role"> {
  /** Full name — drives the Avatar monogram (e.g. "Priya Iyer" → "PI"). */
  name: string;
  /** Role / title line, rendered uppercase (e.g. "Centre Head & Founder"). */
  role: ReactNode;
  /** Credentials — an array joined with middot separators, or a ready node. */
  credentials: string[] | ReactNode;
  /** Optional pull-quote rendered as a `.leader-quote` blockquote. */
  quote?: ReactNode;
  /** Optional photo URL; falls back to the monogram when absent or on error. */
  photo?: string;
}

function renderCredentials(credentials: LeaderCardProps["credentials"]): ReactNode {
  if (Array.isArray(credentials)) {
    return credentials.filter(Boolean).join(" · ");
  }
  return credentials;
}

export const LeaderCard = forwardRef<HTMLDivElement, LeaderCardProps>(function LeaderCard(
  { name, role, credentials, quote, photo, className, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div className="flex items-center gap-4 rounded-xl bg-surface-2 p-4">
        <Avatar name={name} src={photo} size="lg" tone="primary" />
        <div className="min-w-0">
          <h5 className="text-[15px] font-bold text-foreground">{name}</h5>
          <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.04em] text-ink-3">
            {role}
          </p>
          <p className="mt-1.5 text-[13px] text-ink-2">{renderCredentials(credentials)}</p>
        </div>
      </div>
      {quote ? (
        <blockquote className="leader-quote mt-3 rounded-xl border-l-[3px] border-primary bg-blue-50 px-[18px] py-3.5 text-sm italic leading-relaxed text-foreground">
          {quote}
        </blockquote>
      ) : null}
    </div>
  );
});

export default LeaderCard;
