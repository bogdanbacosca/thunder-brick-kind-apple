import { useLayoutEffect, useRef, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services, toneClass } from "@/lib/site";
import { Rise } from "@/components/rise";

const steps = Math.max(1, services.length - 1);

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile;
}

export function ServiceReel() {
  const reduce = useReducedMotion();
  const isMobile = useIsMobile();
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
    if (isMobile) return;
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
    if (isMobile || reduce) return;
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
  }, [reduce, isMobile]);

  // Mobile: vertical stack, one-by-one scroll reveal
  if (isMobile) {
    return (
      <section aria-label="Servicii" className="bg-paper px-5 pt-10 pb-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6">
            <p className="text-xs tracking-widest text-magenta uppercase">Servicii</p>
            <h2 className="mt-1 font-display text-3xl leading-none text-ink">Ce iese din atelier</h2>
          </div>
          <ul className="grid gap-6">
            {services.map((item, index) => (
              <li key={item.slug}>
                <Rise delay={index * 0.05}>
                  <Link
                    to="/servicii/$slug"
                    params={{ slug: item.slug }}
                    className="group block overflow-hidden rounded-3xl border border-line bg-surface"
                  >
                    <div className={`reel-photo ${toneClass(item.slug)}`}>
                      <img src={item.image} alt={item.imageAlt} />
                    </div>
                    <div className="reel-copy px-4 py-3">
                      <p
                        className={`${toneClass(item.slug)} w-fit rounded-full px-3 py-1 text-xs tracking-widest uppercase`}
                      >
                        {item.kicker}
                      </p>
                      <h3 className="mt-2 font-display text-2xl leading-none text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-snug text-ink-soft">{item.summary}</p>
                      <span className="mt-3 inline-flex min-h-9 items-center gap-1 text-sm font-medium text-magenta">
                        Detalii
                        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Rise>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  const stage = (
    <div className={`bg-paper ${reduce ? "" : "flex h-full min-h-0 flex-col"}`}>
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
            ? "reel-viewport overflow-x-auto reel-scroll"
            : "reel-viewport flex min-h-0 flex-1 items-start overflow-hidden"
        }
      >
        <motion.ul
          ref={trackRef}
          style={reduce ? undefined : { x }}
          className={`reel-track flex w-max items-stretch gap-4 ${reduce ? "snap-x snap-mandatory" : ""}`}
        >
          {services.map((item) => (
            <li key={item.slug} className={`reel-card shrink-0 ${reduce ? "is-static snap-start" : ""}`}>
              <Link
                to="/servicii/$slug"
                params={{ slug: item.slug }}
                className="reel-face group overflow-hidden rounded-3xl border border-line bg-surface"
              >
                <div className={`reel-photo ${toneClass(item.slug)}`}>
                  <img src={item.image} alt={item.imageAlt} />
                </div>
                <div className="reel-copy">
                  <p
                    className={`${toneClass(item.slug)} w-fit rounded-full px-3 py-1 text-xs tracking-widest uppercase`}
                  >
                    {item.kicker}
                  </p>
                  <h3 className="mt-2 font-display text-xl leading-none text-balance text-ink sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-snug text-ink-soft">{item.summary}</p>
                  {item.items.length > 0 && (
                    <ul className="mt-2 hidden space-y-1 text-xs leading-snug text-ink-soft xl:block">
                      {item.items.slice(0, 3).map((sub) => (
                        <li key={sub.name} className="flex items-start gap-1.5">
                          <span className="mt-[0.35rem] size-1 shrink-0 rounded-full bg-current opacity-50" />
                          <span>{sub.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="mt-auto inline-flex min-h-9 items-center gap-1 pt-1 text-sm font-medium text-magenta">
                    Detalii
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
    </div>
  );

  if (reduce) {
    return (
      <section aria-label="Servicii" className="bg-paper pt-10 pb-16">
        {stage}
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Servicii"
      className="relative bg-paper pt-8 lg:pt-12"
      style={{ height: `calc(100dvh + ${steps * 52}vh)` }}
    >
      <div className="sticky overflow-hidden" style={{ top: offset, height: `calc(100dvh - ${offset}px)` }}>
        {stage}
      </div>
    </section>
  );
}
