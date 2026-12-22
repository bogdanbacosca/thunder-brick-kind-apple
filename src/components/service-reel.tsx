import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import { Images } from "lucide-react";
import { services, toneClass, type Service } from "@/lib/site";
import { TextReveal } from "@/components/text-reveal";
import { ItemCover } from "@/components/work-gallery";
import { openWork } from "@/lib/gallery";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function ServiceFace({ item }: { item: Service }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="reel-face group h-full w-full min-w-0 overflow-hidden rounded-3xl border border-line bg-surface"
      whileHover={reduce ? undefined : { y: -8 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <button
        type="button"
        onClick={() => openWork(item.slug)}
        className={`reel-photo tap block w-full p-0 text-left ${toneClass(item.slug)}`}
        aria-label={`Deschide galeria ${item.title}`}
      >
        <img src={item.image} alt={item.imageAlt} />
        <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-surface">
          <Images className="size-3.5" />
          Galerie
        </span>
      </button>
      <div className="reel-copy min-w-0">
        <p className={`${toneClass(item.slug)} w-fit rounded-full px-3 py-1 text-xs tracking-widest uppercase`}>
          {item.kicker}
        </p>
        <button type="button" onClick={() => openWork(item.slug)} className="mt-2 text-left">
          <h3 className="font-display text-2xl leading-none text-balance text-ink">{item.title}</h3>
        </button>
        <p className="mt-1.5 text-sm leading-snug text-ink-soft">{item.summary}</p>
        <ul className="mt-3 flex w-full min-w-0 gap-2 overflow-x-auto pb-1">
          {item.items.map((sub) => (
            <li key={sub.slug} className="shrink-0">
              <button
                type="button"
                title={sub.name}
                aria-label={`Galeria ${sub.name}`}
                onClick={() => openWork(item.slug, sub.slug)}
                className="tap relative size-12 overflow-hidden rounded-xl border border-line bg-paper"
              >
                <ItemCover
                  serviceSlug={item.slug}
                  itemSlug={sub.slug}
                  fallback={item.image}
                  alt=""
                  className="size-full object-cover"
                />
                <span className="pointer-events-none absolute right-0.5 bottom-0.5 grid size-5 place-items-center rounded-full bg-ink/85 text-surface">
                  <Images className="size-3" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function ServiceReel() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      ScrollTrigger.batch(".service-card", {
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { autoAlpha: 0, y: 48, filter: "blur(4px)" },
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.75,
              ease: "power3.out",
              stagger: 0.08,
              overwrite: true,
            },
          );
        },
        start: "top 85%",
        once: true,
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} aria-label="Servicii" className="bg-paper px-5 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-xl">
          <p className="text-xs tracking-widest text-magenta uppercase">Servicii</p>
          <TextReveal
            tag="h2"
            className="mt-2 font-display text-4xl leading-none text-balance text-ink sm:text-5xl"
          >
            Ce iese din atelier
          </TextReveal>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((item) => (
            <li key={item.slug} className="service-card">
              <ServiceFace item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
