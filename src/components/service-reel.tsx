import { motion, useReducedMotion } from "motion/react";
import { Images } from "lucide-react";
import { services, toneClass, type Service } from "@/lib/site";
import { Rise } from "@/components/rise";
import { TextReveal } from "@/components/text-reveal";
import { ItemCover } from "@/components/work-gallery";
import { openWork } from "@/lib/gallery";

function ServiceFace({ item }: { item: Service }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="reel-face group h-full w-full min-w-0 overflow-hidden rounded-3xl border border-line bg-surface"
      whileHover={reduce ? undefined : { y: -8, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <button
        type="button"
        onClick={() => openWork(item.slug)}
        className={`reel-photo tap block w-full p-0 text-left ${toneClass(item.slug)}`}
        aria-label={`Deschide galeria ${item.title}`}
      >
        <img src={item.image} alt={item.imageAlt} />
        <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-xs font-medium text-surface sm:right-3 sm:bottom-3 sm:gap-1.5 sm:px-3 sm:py-1.5">
          <Images className="size-3 sm:size-3.5" />
          Galerie
        </span>
      </button>
      <div className="reel-copy min-w-0">
        <p className={`${toneClass(item.slug)} w-fit rounded-full px-2.5 py-1 text-xs tracking-widest uppercase sm:px-3`}>
          {item.kicker}
        </p>
        <button type="button" onClick={() => openWork(item.slug)} className="mt-2 text-left">
          <h3 className="font-display text-xl leading-none text-balance text-ink sm:text-2xl">{item.title}</h3>
        </button>
        <p className="mt-1.5 text-sm leading-snug text-ink-soft">{item.summary}</p>
        <ul className="mt-3 flex w-full min-w-0 gap-1.5 overflow-x-auto pb-1 sm:gap-2">
          {item.items.map((sub) => (
            <li key={sub.slug} className="shrink-0">
              <button
                type="button"
                title={sub.name}
                aria-label={`Galeria ${sub.name}`}
                onClick={() => openWork(item.slug, sub.slug)}
                className="tap relative size-10 overflow-hidden rounded-xl border border-line bg-paper sm:size-12"
              >
                <ItemCover
                  serviceSlug={item.slug}
                  itemSlug={sub.slug}
                  fallback={item.image}
                  alt=""
                  className="size-full object-cover"
                />
                <span className="pointer-events-none absolute right-0.5 bottom-0.5 grid size-4 place-items-center rounded-full bg-ink/85 text-surface sm:size-5">
                  <Images className="size-2.5 sm:size-3" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

const directions = ["left", "right", "up", "left", "right", "up"] as const;

export function ServiceReel() {
  return (
    <section aria-label="Servicii" className="bg-paper px-4 py-12 sm:px-5 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-xl sm:mb-10">
          <Rise direction="left" y={20} delay={0.05}>
            <p className="text-xs tracking-widest text-magenta uppercase">Servicii</p>
          </Rise>
          <TextReveal
            tag="h2"
            className="mt-2 font-display text-3xl leading-none text-balance text-ink sm:text-4xl md:text-5xl"
          >
            Ce iese din atelier
          </TextReveal>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((item, index) => {
            const dir = directions[index % directions.length];
            const useSpring = index % 3 === 0;
            return (
              <li key={item.slug} className="min-w-0">
                <Rise
                  delay={index * 0.06}
                  direction={dir}
                  x={dir === "left" || dir === "right" ? 48 : 0}
                  y={dir === "up" ? 40 : 0}
                  scale={0.92}
                  spring={useSpring}
                >
                  <ServiceFace item={item} />
                </Rise>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
