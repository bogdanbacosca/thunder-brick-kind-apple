import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { shop, steps } from "@/lib/site";
import { Link } from "@tanstack/react-router";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stepMarks = ["bg-cyan", "bg-magenta", "bg-yellow", "bg-ink"] as const;

export function StepsScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const items = gsap.utils.toArray<HTMLElement>(".step-item", listRef.current);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 20%",
          end: "+=180%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      items.forEach((item, i) => {
        tl.fromTo(
          item,
          { autoAlpha: 0.35, y: 24, scale: 0.98 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power2.out",
          },
          i * 0.55,
        );
        if (i < items.length - 1) {
          tl.to(
            item,
            { autoAlpha: 0.4, y: -12, duration: 0.35, ease: "power2.in" },
            i * 0.55 + 0.45,
          );
        }
      });

      // Subtle progress bar
      tl.fromTo(
        ".progress-fill",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", duration: tl.duration() },
        0,
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative px-5 py-16 lg:py-24"
      aria-label="De la comandă până la ridicare"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-line bg-surface">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-10 px-6 py-8 sm:px-8 sm:py-10 lg:col-span-7">
            <div>
              <p className="text-xs tracking-widest text-magenta uppercase">În patru pași</p>
              <h2 className="mt-3 max-w-lg font-display text-4xl leading-none text-ink sm:text-5xl">
                De la ce spui, până la ce ridici.
              </h2>
            </div>

            <div className="relative">
              <div className="absolute top-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-magenta progress-fill" />
              <ol ref={listRef} className="mt-6 grid gap-y-6">
                {steps.map((step, index) => (
                  <li key={step.n} className="step-item">
                    <div className="flex items-center gap-3">
                      <span
                        className={`${stepMarks[index]} size-2.5 rounded-full`}
                        aria-hidden="true"
                      />
                      <span className="font-display text-sm tracking-widest text-muted">{step.n}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl leading-tight text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm text-ink-soft">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <figure className="relative min-h-80 lg:col-span-5">
            <img
              src="/media/colaborare.jpg"
              alt="Batem palma pentru colaborare"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <figcaption className="absolute top-4 left-4 max-w-56 rounded-2xl bg-yellow px-4 py-3 text-ink">
              <p className="text-xs tracking-widest uppercase">În magazin</p>
              <p className="mt-1 font-display text-2xl leading-tight">Hai să colaborăm.</p>
            </figcaption>
          </figure>
        </div>

        <div className="grid gap-6 border-t border-line bg-paper px-6 py-6 sm:px-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-widest text-muted uppercase">Atelierul</p>
            <p className="mt-2 font-display text-2xl text-ink">{shop.street}</p>
            <p className="mt-1 max-w-sm text-sm text-ink-soft">
              {shop.city}. {shop.landmark}.
            </p>
            <a
              href={shop.maps}
              className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-magenta"
            >
              Deschide harta
            </a>
          </div>
          <ul className="grid content-start gap-1 text-sm text-ink-soft lg:col-span-3">
            {shop.hours.map((row) => (
              <li key={row.days} className="flex justify-between gap-4">
                <span>{row.days}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a
              href={`tel:${shop.phoneTel}`}
              className="tap inline-flex min-h-11 items-center rounded-full bg-yellow px-6 py-3 text-sm font-medium text-ink"
            >
              {shop.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="tap inline-flex min-h-11 items-center rounded-full bg-magenta px-6 py-3 text-sm font-medium text-surface"
            >
              Scrie-ne
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
