import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ArticleCard — the parent-guide / background-reading molecule of the Super Schools
 * user-side design system.
 *
 * It grounds two production patterns into one component:
 *  1. The preschool **detail page** `.article-card` — a gradient *icon art* header
 *     above a category + read-time meta row, title and excerpt ("Background reading").
 *  2. The **homepage** parent-decision-guide card — a 16:10 cover image, a small
 *     blue icon chip, title, description and a "Read guide" call-to-action.
 *
 * Supply an `image` for the homepage look; omit it and the card falls back to a
 * gradient `tone` art panel (detail-page look). Renders a single hover-lifting
 * anchor so the whole card is one click target.
 */
const articleCardVariants = cva(
  "group flex flex-col overflow-hidden rounded-xl border border-line bg-card text-left no-underline outline-none transition-[transform,box-shadow,border-color] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:duration-200 hover:border-ink-3 hover:shadow-ds hover:-translate-y-0.5",
  {
    variants: {
      /** Gradient used for the fallback icon-art header (image-less cards). */
      tone: {
        blue: "",
        green: "",
        amber: "",
        red: ""
      }
    },
    defaultVariants: { tone: "blue" }
  }
);

const artToneVariants = cva("grid h-[120px] place-items-center text-white", {
  variants: {
    tone: {
      blue: "bg-gradient-to-br from-primary to-blue-700",
      green: "bg-gradient-to-br from-success to-teal",
      amber: "bg-gradient-to-br from-amber to-rating",
      red: "bg-gradient-to-br from-destructive to-red"
    }
  },
  defaultVariants: { tone: "blue" }
});

export interface ArticleCardProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "title">,
    VariantProps<typeof articleCardVariants> {
  /** Headline of the guide, e.g. "How to choose the right preschool in India". */
  title: ReactNode;
  /** One-line supporting summary shown under the title. */
  excerpt: ReactNode;
  /** Small uppercase category label, e.g. "Decision guide" / "Checklist". */
  category: string;
  /** Estimated reading time, e.g. "8 min read". */
  readTime: string;
  /** Cover image source. When set, renders the 16:10 homepage look. */
  image?: string;
  /** Alt text for the cover image (defaults to empty — decorative). */
  imageAlt?: string;
  /** Glyph for the icon art / image icon chip. Defaults to a book icon. */
  icon?: ReactNode;
  /** Call-to-action label. Defaults to "Read guide". */
  cta?: string;
}

export const ArticleCard = forwardRef<HTMLAnchorElement, ArticleCardProps>(function ArticleCard(
  {
    className,
    tone,
    title,
    excerpt,
    category,
    readTime,
    image,
    imageAlt = "",
    icon,
    cta = "Read guide",
    ...props
  },
  ref
) {
  const glyph = icon ?? <BookOpen className="h-[42px] w-[42px]" strokeWidth={2} aria-hidden />;

  return (
    <a ref={ref} className={cn(articleCardVariants({ tone }), className)} {...props}>
      {image ? (
        <div className="aspect-[16/10] w-full overflow-hidden bg-surface-2">
          <img
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
        </div>
      ) : (
        <div className={artToneVariants({ tone })} aria-hidden>
          {glyph}
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2 p-[18px]">
        {image && (
          <span className="grid h-[38px] w-[38px] place-items-center rounded-[10px] bg-blue-50 text-primary">
            {icon ?? <BookOpen className="h-5 w-5" strokeWidth={2} aria-hidden />}
          </span>
        )}

        <div className="flex items-center gap-2 text-[11px] text-ink-3">
          <span className="font-bold uppercase tracking-[0.05em]">{category}</span>
          <span className="relative pl-3 before:absolute before:left-1 before:top-1/2 before:h-[3px] before:w-[3px] before:-translate-y-1/2 before:rounded-full before:bg-ink-4">
            {readTime}
          </span>
        </div>

        <h3 className="text-[15px] font-bold leading-tight tracking-[-0.01em] text-foreground">
          {title}
        </h3>
        <p className="m-0 text-[13px] leading-relaxed text-ink-2">{excerpt}</p>

        <span className="mt-1 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-blue-700">
          {cta}
          <ArrowRight
            className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </a>
  );
});

export { articleCardVariants };
export default ArticleCard;
