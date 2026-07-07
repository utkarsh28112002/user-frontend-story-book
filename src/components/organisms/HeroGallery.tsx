import {
  useCallback,
  useEffect,
  useState,
  type ReactNode
} from "react";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Grid3x3,
  Heart,
  Share2,
  X
} from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";

/**
 * HeroGallery — the photo hero at the top of a Super Schools preschool detail
 * page. It reproduces the Airbnb-style media header from the detail templates:
 *
 * - **Desktop** → a fixed-height mosaic (1 large tile + 4 small tiles) with a
 *   category chip on each tile and a floating **"Show all N photos"** button.
 * - **Mobile** → a full-bleed, scroll-snap **embla** carousel with a live
 *   `current / total` photo counter and floating save / share controls.
 * - Any tile (or the show-all button) opens a **lightbox** {@link DialogPrimitive}
 *   with keyboard-operable prev / next navigation and a thumbnail strip.
 *
 * All navigation is real: the carousel tracks the selected slide, the counter
 * updates live, and the lightbox index is controlled state wired to ←/→ keys.
 */

export interface GalleryPhoto {
  /** Image URL. */
  src: string;
  /** Required alt text for the image. */
  alt: string;
  /** Optional category chip shown on the tile (e.g. "Classroom", "Outdoor Play"). */
  category?: string;
}

export interface HeroGalleryProps {
  /** Ordered list of photos. The first 5 fill the desktop mosaic. */
  photos: GalleryPhoto[];
  /**
   * Total photo count for the "Show all N photos" label and the counter. Defaults
   * to `photos.length` — set higher when only a preview subset is passed.
   */
  totalCount?: number;
  /** School name — used for accessible labels on the save / share controls. */
  schoolName?: string;
  /** Controlled saved state for the mobile save (heart) button. */
  saved?: boolean;
  /** Fires when the mobile save button is toggled. */
  onToggleSave?: (saved: boolean) => void;
  /** Fires when the mobile share button is pressed. */
  onShare?: () => void;
  className?: string;
}

/** Rounded pill category chip that floats over a mosaic tile. */
function CategoryChip({ children }: { children: ReactNode }) {
  return (
    <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full bg-foreground/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
      {children}
    </span>
  );
}

/** A single mosaic image tile with hover zoom. */
function MosaicTile({
  photo,
  index,
  large,
  onOpen
}: {
  photo: GalleryPhoto;
  index: number;
  large?: boolean;
  onOpen: (index: number) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={cn(
        "group relative overflow-hidden bg-surface-2 outline-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        large && "row-span-2"
      )}
      aria-label={`Open photo ${index + 1}: ${photo.alt}`}
    >
      {photo.category && <CategoryChip>{photo.category}</CategoryChip>}
      <img
        src={photo.src}
        alt={photo.alt}
        loading={index === 0 ? "eager" : "lazy"}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </button>
  );
}

export function HeroGallery({
  photos,
  totalCount,
  schoolName = "this preschool",
  saved,
  onToggleSave,
  onShare,
  className
}: HeroGalleryProps) {
  const total = totalCount ?? photos.length;
  const mosaic = photos.slice(0, 5);

  // Uncontrolled fallback for the save button when no `saved` prop is supplied.
  const [internalSaved, setInternalSaved] = useState(false);
  const isSaved = saved ?? internalSaved;
  const toggleSave = useCallback(() => {
    const next = !isSaved;
    setInternalSaved(next);
    onToggleSave?.(next);
  }, [isSaved, onToggleSave]);

  // Lightbox state.
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const openLightbox = useCallback((index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  }, []);
  const showPrev = useCallback(
    () => setActiveIndex((i) => (i - 1 + photos.length) % photos.length),
    [photos.length]
  );
  const showNext = useCallback(
    () => setActiveIndex((i) => (i + 1) % photos.length),
    [photos.length]
  );

  // Mobile embla carousel + live counter.
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start" });
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setCurrent(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  if (photos.length === 0) return null;

  return (
    <section className={cn("w-full", className)} aria-label="School photos">
      {/* ---------- DESKTOP MOSAIC (1 large + 4 small) ---------- */}
      <div className="relative hidden h-[460px] gap-2 overflow-hidden rounded-xl sm:grid sm:grid-cols-[2fr_1fr_1fr] sm:grid-rows-2">
        {mosaic.map((photo, i) => (
          <MosaicTile
            key={i}
            photo={photo}
            index={i}
            large={i === 0}
            onOpen={openLightbox}
          />
        ))}

        <button
          type="button"
          onClick={() => openLightbox(0)}
          className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 rounded-md border border-line bg-card px-3.5 py-2.5 text-[13px] font-semibold text-foreground shadow-ds-sm outline-none transition-colors hover:border-ink-3 hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Grid3x3 className="h-3.5 w-3.5" aria-hidden />
          Show all {total} photos
        </button>
      </div>

      {/* ---------- MOBILE SCROLL-SNAP CAROUSEL (embla) ---------- */}
      <div className="relative h-[340px] overflow-hidden sm:hidden">
        <div className="h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {photos.map((photo, i) => (
              <button
                key={i}
                type="button"
                onClick={() => openLightbox(i)}
                className="relative h-full min-w-0 flex-[0_0_100%] outline-none"
                aria-label={`Open photo ${i + 1}: ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Floating save / share controls */}
        <div className="pointer-events-none absolute right-3.5 top-3.5 z-10 flex gap-2">
          <button
            type="button"
            onClick={toggleSave}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Remove ${schoolName} from saved` : `Save ${schoolName}`}
            className="pointer-events-auto grid h-[38px] w-[38px] place-items-center rounded-full bg-white text-foreground shadow-ds transition-transform active:scale-95"
          >
            <Heart
              className={cn("h-[17px] w-[17px]", isSaved && "fill-primary text-primary")}
              aria-hidden
            />
          </button>
          <button
            type="button"
            onClick={onShare}
            aria-label={`Share ${schoolName}`}
            className="pointer-events-auto grid h-[38px] w-[38px] place-items-center rounded-full bg-white text-foreground shadow-ds transition-transform active:scale-95"
          >
            <Share2 className="h-[17px] w-[17px]" aria-hidden />
          </button>
        </div>

        {/* Live photo counter */}
        <div
          className="tabular absolute bottom-3.5 right-3.5 z-10 rounded-full bg-foreground/60 px-3 py-1 text-xs font-semibold leading-tight text-white backdrop-blur-md"
          aria-live="polite"
        >
          {current + 1} / {total}
        </div>
      </div>

      {/* ---------- LIGHTBOX ---------- */}
      <DialogPrimitive.Root open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
          <DialogPrimitive.Content
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") showPrev();
              if (e.key === "ArrowRight") showNext();
            }}
            className="fixed inset-0 z-50 flex flex-col outline-none focus-visible:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
          >
            <DialogPrimitive.Title className="sr-only">
              Photo gallery for {schoolName}
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="sr-only">
              Use the previous and next buttons, or the left and right arrow keys, to
              move between photos.
            </DialogPrimitive.Description>

            {/* Top bar: counter + close */}
            <div className="flex items-center justify-between px-4 py-4 text-white sm:px-6">
              <span className="tabular text-sm font-semibold" aria-live="polite">
                {activeIndex + 1} / {photos.length}
              </span>
              <DialogPrimitive.Close
                aria-label="Close gallery"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white outline-none transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <X className="h-5 w-5" aria-hidden />
              </DialogPrimitive.Close>
            </div>

            {/* Main stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-foreground shadow-ds-lg outline-none transition-transform hover:bg-white active:scale-95 focus-visible:ring-2 focus-visible:ring-white sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden />
              </button>

              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={activeIndex}
                  src={photos[activeIndex].src}
                  alt={photos[activeIndex].alt}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="max-h-full max-w-full rounded-lg object-contain"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-foreground shadow-ds-lg outline-none transition-transform hover:bg-white active:scale-95 focus-visible:ring-2 focus-visible:ring-white sm:right-6"
              >
                <ChevronRight className="h-6 w-6" aria-hidden />
              </button>
            </div>

            {/* Caption + thumbnail strip */}
            <div className="shrink-0 px-4 pb-5 pt-3 sm:px-6">
              {(photos[activeIndex].category || photos[activeIndex].alt) && (
                <p className="mb-3 text-center text-[13px] text-white/80">
                  {photos[activeIndex].category
                    ? `${photos[activeIndex].category} — ${photos[activeIndex].alt}`
                    : photos[activeIndex].alt}
                </p>
              )}
              <div className="mx-auto flex max-w-3xl gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {photos.map((photo, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Go to photo ${i + 1}`}
                    aria-current={i === activeIndex}
                    className={cn(
                      "h-14 w-20 shrink-0 overflow-hidden rounded-md outline-none transition-all focus-visible:ring-2 focus-visible:ring-white",
                      i === activeIndex
                        ? "opacity-100 ring-2 ring-white"
                        : "opacity-55 hover:opacity-90"
                    )}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}

export default HeroGallery;
