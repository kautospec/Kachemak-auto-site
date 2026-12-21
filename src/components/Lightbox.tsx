import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "../data/site";
import { ResponsiveImage } from "./ResponsiveImage";

export function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = items[index];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, onPrev, onNext]);

  if (!item?.src) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col bg-background/95"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {item.caption}
        </p>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-card text-foreground"
          aria-label="Close photo"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4" onClick={onClose}>
        <ResponsiveImage
          src={item.src}
          alt={item.alt}
          sizes="100vw"
          pictureClassName="block"
          className="max-h-full max-w-full rounded-sm border border-border object-contain"
          onClick={(event) => event.stopPropagation()}
        />
      </div>
      {items.length > 1 ? (
        <div className="flex items-center justify-center gap-3 border-t border-border px-4 py-3">
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 rounded-sm border border-border bg-card px-4 font-mono text-[11px] uppercase tracking-[0.16em]"
            aria-label="Previous photo"
            onClick={onPrev}
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 rounded-sm border border-border bg-card px-4 font-mono text-[11px] uppercase tracking-[0.16em]"
            aria-label="Next photo"
            onClick={onNext}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
