"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Play } from "lucide-react";

export type GalleryItem = {
  src: string;
  alt: string;
  type: "image" | "video";
  poster?: string;
  caption?: string;
};

export function Gallery({ items, heading = "Din atelier" }: { items: GalleryItem[]; heading?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenIndex(null);
        return;
      }
      if (e.key === "ArrowRight") setOpenIndex((i) => (i == null ? 0 : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i == null ? items.length - 1 : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, items.length]);

  const item = openIndex == null ? null : items[openIndex];

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="mb-8">
        <p className="text-xs tracking-widest text-cyan uppercase">{heading}</p>
        <h2 className="mt-2 font-display text-3xl text-ink">Vede ce facem</h2>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item, index) => (
          <li key={item.src} onClick={() => setOpenIndex(index)} className="tap">
            <figure className="relative rounded-2xl overflow-hidden border border-line bg-paper group cursor-pointer">
              {item.type === "video" ? (
                <>
                  <video
                    poster={item.poster ?? item.src}
                    className="aspect-[4/3] w-full block object-cover"
                    muted
                    playsInline
                    preload="none"
                    onMouseEnter={(e) => (e.currentTarget as HTMLVideoElement).play().catch(() => {})}
                    onMouseLeave={(e) => {
                      const video = e.currentTarget as HTMLVideoElement;
                      video.pause();
                      video.currentTime = 0;
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/10 group-hover:bg-ink/25 transition-colors">
                    <div className="p-2.5 rounded-full bg-magenta/90">
                      <Play className="size-5 text-surface" />
                    </div>
                  </div>
                </>
              ) : (
                <img src={item.src} alt={item.alt} className="aspect-[4/3] w-full block object-cover" />
              )}
              <figcaption className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-ink/85 to-transparent text-sm text-surface leading-none">
                {item.caption ?? item.alt}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galerie"
          className="fixed inset-0 z-50 bg-ink/95 p-6 sm:p-12 flex flex-col items-center"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpenIndex(null);
          }}
        >
          <button
            type="button"
            className="absolute top-6 right-6 tap rounded-full bg-ink/60 p-2 text-surface"
            aria-label="Închide galerie"
            onClick={() => setOpenIndex(null)}
          >
            <X className="size-5" />
          </button>
          <AnimatePresence mode="wait">
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative w-full max-w-3xl max-h-[75vh] flex flex-col items-center"
            >
              {item.type === "video" ? (
                <video
                  src={item.src}
                  poster={item.poster ?? item.src}
                  className="w-full h-full block object-contain bg-ink rounded-xl"
                  controls
                  autoPlay
                  muted
                  playsInline
                />
              ) : (
                <img src={item.src} alt={item.alt} className="w-full h-full block object-contain bg-ink rounded-xl" />
              )}
              {item.caption && (
                <p className="mt-5 text-sm text-muted text-center">{item.caption}</p>
              )}
            </motion.figure>
          </AnimatePresence>
          <p className="mt-4 text-xs text-muted text-center">
            {openIndex != null ? String(openIndex + 1).padStart(2, "0") : "00"} / {String(items.length).padStart(2, "0")} · Apasă ESC pentru a închide
          </p>
        </div>
      )}
    </section>
  );
}