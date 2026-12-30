import { useMemo, useState } from "react";
import { Lightbox } from "../components/Lightbox";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { PhotoSlot } from "../components/PhotoSlot";
import { PageHero } from "../components/SectionHeading";
import { galleryFilters, galleryItems, type GalleryCategory } from "../data/site";

export function GalleryPage() {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [activeId, setActiveId] = useState<string | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  );

  const lightboxItems = visible.filter((item) => item.src);
  const lightboxIndex = lightboxItems.findIndex((item) => item.id === activeId);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 lg:px-8 lg:pt-24">
      <PageHero
        kicker="Field work"
        title="Built in"
        accent="Homer"
        body="Lighting, audio, remote starts and accessories from the bay in Homer. Stock photos show the truck accessories we install."
      />

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Gallery filters">
        {galleryFilters.map((entry) => {
          const selected = filter === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(entry.id)}
              className={`rounded-sm border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] whitespace-nowrap transition-colors sm:px-4 sm:tracking-[0.16em] ${
                selected
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {entry.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => {
          const canOpen = Boolean(item.src);
          const content = (
            <>
              {item.src ? (
                <ResponsiveImage
                  src={item.src}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  pictureClassName="absolute inset-0 block h-full w-full"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                />
              ) : (
                <div className="absolute inset-0">
                  <PhotoSlot label={item.caption.replace(" · photo slot ready", "")} />
                </div>
              )}
              <div className="aspect-[16/10] w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
              <figcaption className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/80">
                {item.caption}
              </figcaption>
            </>
          );

          return canOpen ? (
            <button
              key={item.id}
              type="button"
              className={`group relative min-h-[220px] overflow-hidden rounded-sm border border-border text-left ${
                item.span ? "lg:col-span-2" : ""
              }`}
              onClick={() => setActiveId(item.id)}
            >
              {content}
            </button>
          ) : (
            <figure
              key={item.id}
              className={`group relative min-h-[220px] overflow-hidden rounded-sm border border-border ${
                item.span ? "lg:col-span-2" : ""
              }`}
            >
              {content}
            </figure>
          );
        })}
      </div>

      {lightboxIndex >= 0 ? (
        <Lightbox
          items={lightboxItems}
          index={lightboxIndex}
          onClose={() => setActiveId(null)}
          onPrev={() => {
            const next = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
            setActiveId(lightboxItems[next].id);
          }}
          onNext={() => {
            const next = (lightboxIndex + 1) % lightboxItems.length;
            setActiveId(lightboxItems[next].id);
          }}
        />
      ) : null}
    </div>
  );
}
