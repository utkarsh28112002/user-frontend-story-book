"use client";

import { HTMLAttributes, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, GraduationCap, Heart, Menu, X } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import { cn } from "@/lib/utils";

/**
 * SiteHeader — the global user-side top bar for Super Schools.
 *
 * Anatomy: brand/logo (left) · primary section nav (centre, desktop) · a Saved
 * control with a live count badge, a primary CTA and a hamburger (right). It is
 * `sticky` to the top with a translucent, blurred surface (mirrors the `.topbar`
 * pattern in the detail pages). On narrow screens the section nav collapses into
 * a right-hand **drawer/sheet** (Radix Dialog) opened by the hamburger, which
 * portals above the page, traps focus, and dismisses on `Escape`/overlay click.
 *
 * Composes the {@link Button} and {@link Badge} atoms.
 */

export interface NavLink {
  /** Visible label, e.g. "Preschools". */
  label: string;
  /** Destination href. */
  href: string;
  /** Marks the current section — renders `aria-current="page"` + active styling. */
  active?: boolean;
}

export interface SiteHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  /** Brand wordmark shown next to the logo mark. @default "SuperSchools" */
  brandName?: string;
  /** Where the logo links to. @default "/" */
  brandHref?: string;
  /** Primary section navigation links (desktop bar + drawer). */
  navLinks?: NavLink[];
  /** Number of saved schools shown on the heart control + drawer link. @default 0 */
  savedCount?: number;
  /** Href for the Saved control. @default "/saved" */
  savedHref?: string;
  /** Fired when the Saved control is activated (in addition to navigation). */
  onSavedClick?: () => void;
  /** Label for the primary CTA. @default "Sign up free" */
  ctaLabel?: string;
  /** Fired when the primary CTA is activated. */
  onCtaClick?: () => void;
  /** Fired when the drawer "Sign in" action is activated. */
  onSignInClick?: () => void;
  /** Opens the mobile drawer on mount — for previews/stories with a real open path. */
  defaultDrawerOpen?: boolean;
}

const DEFAULT_NAV: NavLink[] = [
  { label: "Preschools", href: "/preschools", active: true },
  { label: "Day Schools", href: "/day-schools" },
  { label: "Boarding", href: "/boarding-schools" },
  { label: "Jobs", href: "/jobs" }
];

/** Brand wordmark + logo mark, reused in the bar and the drawer head. */
function Brand({ name, href, className }: { name: string; href: string; className?: string }) {
  return (
    <a
      href={href}
      aria-label={`${name} home`}
      className={cn(
        "inline-flex items-center gap-2 font-bold tracking-[-0.035em] text-primary transition-colors hover:text-blue-700",
        "rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
    >
      <GraduationCap className="h-6 w-6" aria-hidden />
      <span>{name}</span>
    </a>
  );
}

export function SiteHeader({
  brandName = "SuperSchools",
  brandHref = "/",
  navLinks = DEFAULT_NAV,
  savedCount = 0,
  savedHref = "/saved",
  onSavedClick,
  ctaLabel = "Sign up free",
  onCtaClick,
  onSignInClick,
  defaultDrawerOpen = false,
  className,
  ...props
}: SiteHeaderProps) {
  const [open, setOpen] = useState(defaultDrawerOpen);
  const hasSaved = savedCount > 0;
  const savedLabel = `Saved schools — ${savedCount} saved`;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-line",
        "bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Brand name={brandName} href={brandHref} className="text-[22px]" />

        {/* Desktop section nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.active ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-2 text-[15px] font-semibold transition-colors outline-none",
                "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                link.active
                  ? "bg-accent text-primary"
                  : "text-ink-2 hover:bg-surface-2 hover:text-foreground"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Saved schools — icon + count badge */}
          <a
            href={savedHref}
            onClick={onSavedClick}
            aria-label={savedLabel}
            className={cn(
              "relative grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-foreground transition-colors",
              "hover:border-primary hover:bg-accent hover:text-primary",
              "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            )}
          >
            <Heart className={cn("h-[18px] w-[18px]", hasSaved && "fill-current text-primary")} aria-hidden />
            {hasSaved && (
              <Badge
                aria-hidden
                className="tabular absolute -right-1 -top-1 min-w-[18px] justify-center border-2 border-card px-1 py-0 text-[10px] leading-none"
              >
                {savedCount}
              </Badge>
            )}
          </a>

          {/* Primary CTA — desktop only */}
          <Button
            className="hidden lg:inline-flex"
            size="sm"
            elevated
            onClick={onCtaClick}
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden />}
          >
            {ctaLabel}
          </Button>

          {/* Hamburger → drawer */}
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              aria-label="Open menu"
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-foreground transition-colors lg:hidden",
                "hover:border-primary hover:bg-accent hover:text-primary",
                "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              )}
            >
              <Menu className="h-5 w-5" aria-hidden />
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay
                className={cn(
                  "fixed inset-0 z-50 bg-foreground/45 backdrop-blur-sm",
                  "data-[state=open]:animate-in data-[state=open]:fade-in-0",
                  "data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
                )}
              />
              <Dialog.Content
                className={cn(
                  "fixed inset-y-0 right-0 z-50 flex w-[min(420px,100%)] flex-col bg-card shadow-ds-lg",
                  "focus-visible:outline-none",
                  "data-[state=open]:animate-in data-[state=open]:slide-in-from-right",
                  "data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right"
                )}
              >
                <div className="flex flex-shrink-0 items-center justify-between border-b border-line px-5 py-3.5">
                  <Dialog.Title asChild>
                    <Brand name={brandName} href={brandHref} className="text-xl" />
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label="Close menu"
                    className={cn(
                      "grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-foreground transition-colors",
                      "hover:border-primary hover:bg-primary hover:text-primary-foreground",
                      "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    )}
                  >
                    <X className="h-[18px] w-[18px]" aria-hidden />
                  </Dialog.Close>
                </div>

                <nav aria-label="Site navigation" className="flex-1 overflow-y-auto px-4 py-4">
                  <p className="px-2 pb-1 text-xs font-bold uppercase tracking-[0.1em] text-ink-3">Discover</p>
                  <ul className="flex flex-col">
                    {navLinks.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          aria-current={link.active ? "page" : undefined}
                          className={cn(
                            "flex items-center gap-3 rounded-md px-3 py-2.5 text-base font-semibold transition-colors outline-none",
                            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                            link.active ? "bg-accent text-primary" : "text-foreground hover:bg-accent hover:text-primary"
                          )}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>

                  <p className="px-2 pb-1 pt-5 text-xs font-bold uppercase tracking-[0.1em] text-ink-3">Your account</p>
                  <ul className="flex flex-col">
                    <li>
                      <a
                        href={savedHref}
                        onClick={onSavedClick}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2.5 text-base font-semibold text-foreground transition-colors outline-none",
                          "hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        )}
                      >
                        <Heart className="h-[18px] w-[18px]" aria-hidden />
                        <span className="flex-1">Saved schools</span>
                        {hasSaved && <Badge className="tabular">{savedCount}</Badge>}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/compare"
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2.5 text-base font-semibold text-foreground transition-colors outline-none",
                          "hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        )}
                      >
                        <span className="flex-1">Compare schools</span>
                      </a>
                    </li>
                  </ul>
                </nav>

                <div className="grid flex-shrink-0 grid-cols-2 gap-2.5 border-t border-line px-5 py-4">
                  <Button variant="secondary" onClick={onSignInClick}>
                    Sign in
                  </Button>
                  <Button elevated onClick={onCtaClick}>
                    {ctaLabel}
                  </Button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
