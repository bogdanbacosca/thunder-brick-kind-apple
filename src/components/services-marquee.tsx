import { useEffect, useRef } from "react";
import { services } from "@/lib/site";

const marqueeItems = services.flatMap((service) => [
  service.title,
  ...service.items.map((item) => item.name),
]);

const tones = [
  "bg-cyan text-ink",
  "bg-magenta text-surface",
  "bg-yellow text-ink",
  "bg-ink text-surface",
] as const;

/** Only the pills that can be on screen at first paint get an entrance. */
const ENTRANCE = 14;

export function ServicesMarquee() {
  const rootRef = useRef<HTMLDivElement>(null);
  const loop = [...marqueeItems, ...marqueeItems];

  useEffect(() => {
    const root = rootRef.current;
    const track = root?.querySelector<HTMLElement>(".services-marquee-track");
    if (!root || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        track.style.animationPlayState = entry?.isIntersecting ? "running" : "paused";
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className="services-marquee pointer-events-none select-none overflow-hidden bg-paper"
      aria-hidden="true"
    >
      <div className="services-marquee-track flex w-max py-3">
        {loop.map((label, index) => (
          <span
            key={`${label}-${index}`}
            className={`pill mx-2 inline-flex shrink-0 items-center rounded-full px-4 py-1.5 text-sm font-medium tracking-wide whitespace-nowrap ${tones[index % tones.length]} ${index < ENTRANCE ? "pill-in" : ""}`}
            style={index < ENTRANCE ? { animationDelay: `${index * 40}ms` } : undefined}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
