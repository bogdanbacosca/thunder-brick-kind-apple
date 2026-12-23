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

export function ServicesMarquee() {
  // Duplicate for seamless infinite loop (animation translates -50%)
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <div
      className="pointer-events-none select-none overflow-hidden border-y border-line bg-paper"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee py-3">
        {loop.map((label, index) => (
          <span
            key={`${label}-${index}`}
            className={`mx-2 inline-flex shrink-0 items-center rounded-full px-4 py-1.5 text-sm font-medium tracking-wide whitespace-nowrap ${tones[index % tones.length]}`}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
