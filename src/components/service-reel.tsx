import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Images } from "lucide-react";
import { services, toneClass, type Service } from "@/lib/site";
import { Rise } from "@/components/rise";
import { ItemCover } from "@/components/work-gallery";
import { openWork } from "@/lib/gallery";

const steps = Math.max(1, services.length - 1);

function ServiceFace({ item }: { item: Service }) {
  return (
    <article className="reel-face w-full min-w-0 overflow-hidden rounded-3xl border border-line bg-surface">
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
        <Link
          to="/servicii/$slug"
          params={{ slug: item.slug }}
          className="mt-auto inline-flex min-h-9 items-center gap-1 pt-1 text-sm font-medium text-magenta"
        >
          Detalii
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}

export function ServiceReel() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const [offset, setOffset] = useState(108);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(services.length - 1, Math.round(value * steps));
    setActive((current) => (current === next ? current : next));
  });

  useLayoutEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const apply = () => setOffset(Math.round(header.getBoundingClientRect().height));
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (reduce) return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const measure = () => {
      setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <>
      <section aria-label="Servicii" className="overflow-x-clip bg-paper px-5 pt-10 pb-16 lg:hidden">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6">
            <p className="text-xs tracking-widest text-magenta uppercase">Servicii</p>
            <h2 className="mt-1 font-display text-3xl leading-none text-ink">Ce iese din atelier</h2>
          </div>
          <ul className="grid grid-cols-1 gap-6">
            {services.map((item, index) => (
              <li key={item.slug}>
                <Rise delay={index * 0.05}>
                  <ServiceFace item={item} />
                </Rise>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        ref={sectionRef}
        aria-label="Servicii"
        className="relative hidden bg-paper lg:block"
        style={reduce ? undefined : { height: `calc(100dvh + ${steps * 52}vh)` }}
      >
        <div
          className={reduce ? "" : "reel-stage sticky top-0 h-dvh overflow-hidden"}
        >
          <div
            className={`bg-paper ${reduce ? "" : "flex h-full min-h-0 flex-col"}`}
            style={reduce ? undefined : { paddingTop: offset }}
          >
            <div className="flex shrink-0 items-end justify-between gap-4 px-5 pt-4 pb-3">
              <div className="min-w-0">
                <p className="text-xs tracking-widest text-magenta uppercase">
                  Servicii
                  <span className="text-muted">
                    {" "}
                    · {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </span>
                </p>
                <h2 className="mt-1 font-display text-2xl leading-none text-balance text-ink sm:text-3xl">
                  Ce iese din atelier
                </h2>
                <p className="sr-only" aria-live="polite">
                  {services[active]?.title}
                </p>
              </div>
            </div>

            <div
              ref={viewportRef}
              className={
                reduce
                  ? "reel-viewport reel-scroll overflow-x-auto"
                  : "reel-viewport flex min-h-0 flex-1 items-stretch overflow-hidden pb-5"
              }
            >
              <motion.ul
                ref={trackRef}
                style={reduce ? undefined : { x }}
                className={`reel-track flex w-max items-stretch gap-4 ${reduce ? "snap-x snap-mandatory" : "h-full"}`}
              >
                {services.map((item) => (
                  <li key={item.slug} className={`reel-card flex shrink-0 ${reduce ? "is-static snap-start" : "h-full min-h-0"}`}>
                    <ServiceFace item={item} />
                  </li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
