import { motion, useReducedMotion } from "motion/react";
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
  const reduce = useReducedMotion();
  // Duplicate for seamless infinite loop (animation translates -50%)
  const loop = [...marqueeItems, ...marqueeItems];
  const half = marqueeItems.length;

  return (
    <div
      className="pointer-events-none select-none overflow-hidden bg-paper"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee py-3">
        {loop.map((label, index) => {
          // Stagger only the first copy so the loop stays seamless
          const isFirstCopy = index < half;
          const staggerIndex = isFirstCopy ? index : index - half;

          return (
            <motion.span
              key={`${label}-${index}`}
              className={`mx-2 inline-flex shrink-0 items-center rounded-full px-4 py-1.5 text-sm font-medium tracking-wide whitespace-nowrap ${tones[index % tones.length]}`}
              initial={reduce ? false : { opacity: 0, y: 8, scale: 0.92 }}
              animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.45,
                delay: isFirstCopy ? staggerIndex * 0.035 : 0.15 + staggerIndex * 0.02,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {label}
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}
