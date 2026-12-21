import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { Rise } from "@/components/rise";
import { TextReveal } from "@/components/text-reveal";
import { shop, steps } from "@/lib/site";

export const Route = createFileRoute("/despre")({
  head: () => ({
    meta: [
      { title: "Despre noi — Color Print Roman" },
      {
        name: "description",
        content:
          "Copycenter și tipografie pe Str. Roman Mușat 21, Roman. Design, tipar, finisare și ridicare din magazin.",
      },
    ],
  }),
  component: About,
});

const facts = [
  {
    n: "01",
    title: "Magazin în Roman",
    body: "Str. Roman Mușat 21, lângă bibliotecă.",
    tone: "bg-cyan text-ink",
  },
  {
    n: "02",
    title: "Totul într-un loc",
    body: "Design, tipar și finisare.",
    tone: "bg-magenta text-surface",
  },
  {
    n: "03",
    title: "Ridici de aici",
    body: "Lucrarea iese din atelier. Vii, suni sau scrii.",
    tone: "bg-yellow text-ink",
  },
] as const;

const stepTones = ["bg-cyan", "bg-magenta", "bg-yellow", "bg-ink"] as const;

function About() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const visitRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const { scrollYProgress: visitProgress } = useScroll({
    target: visitRef,
    offset: ["start end", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, 28]);
  const heroScale = useTransform(heroProgress, [0, 1], [1.02, 1.08]);
  const visitY = useTransform(visitProgress, [0, 1], [16, -16]);

  return (
    <main>
      <section ref={heroRef} className="overflow-hidden bg-cyan text-ink">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 pt-12 pb-14 lg:grid-cols-12 lg:pt-16 lg:pb-20">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-widest uppercase">Despre noi</p>
            <TextReveal
              tag="h1"
              className="mt-3 max-w-xl font-display text-5xl leading-none sm:text-6xl"
              stagger={0.035}
            >
              Tipografie în Roman. Vii, tipărim, ridici.
            </TextReveal>
            <p className="mt-5 max-w-md text-lg">
              Copycenter pe Roman Mușat, lângă bibliotecă. Aduci ideea sau fișierul. Noi facem
              restul.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="tap inline-flex min-h-11 items-center rounded-full bg-magenta px-6 py-3 text-sm font-medium text-surface"
              >
                Cere o ofertă
              </Link>
              <a
                href={`tel:${shop.phoneTel}`}
                className="tap inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper"
              >
                <Phone className="size-4" aria-hidden />
                {shop.phoneDisplay}
              </a>
            </div>
          </div>
          <figure className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-ink p-2">
              <motion.img
                src="/media/storefront.jpeg"
                alt="Vitrina Color Print Roman, pe Str. Roman Mușat"
                className="aspect-[16/10] w-full rounded-2xl object-cover object-[center_40%]"
                style={reduce ? undefined : { y: heroY, scale: heroScale }}
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs tracking-widest uppercase">
              <span>{shop.street}</span>
              <span>{shop.city}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 lg:py-16">
        <ul className="grid gap-4 md:grid-cols-3">
          {facts.map((fact, index) => (
            <li key={fact.n}>
              <Rise delay={index * 0.08}>
                <article className={`h-full rounded-3xl p-6 ${fact.tone}`}>
                  <p className="font-display text-sm tracking-widest">{fact.n}</p>
                  <h2 className="mt-4 font-display text-3xl leading-none">{fact.title}</h2>
                  <p className="mt-3 text-sm opacity-90">{fact.body}</p>
                </article>
              </Rise>
            </li>
          ))}
        </ul>
      </section>

      <StepsTrack />

      <section ref={visitRef} className="border-t border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 lg:grid-cols-2 lg:py-20">
          <div className="overflow-hidden rounded-3xl">
            <motion.img
              src="/media/still-life.jpg"
              alt="Masa de lucru cu coli și cerneluri"
              className="aspect-[4/3] w-full object-cover"
              style={reduce ? undefined : { y: visitY, scale: 1.08 }}
            />
          </div>
          <Rise>
            <p className="text-xs tracking-widest text-magenta uppercase">Vino la atelier</p>
            <h2 className="mt-3 font-display text-4xl leading-none">Vii, suni sau scrii.</h2>
            <ul className="mt-6 grid gap-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-magenta" aria-hidden />
                <span>
                  {shop.street}, {shop.city}
                  <span className="mt-1 block text-ink-soft">{shop.landmark}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-magenta" aria-hidden />
                <span>
                  Luni–Vineri 08:00–18:00
                  <span className="mt-1 block text-ink-soft">Sâmbătă 09:00–13:00</span>
                </span>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="tap inline-flex min-h-11 items-center rounded-full bg-magenta px-6 py-3 text-sm font-medium text-surface"
              >
                Vorbește cu atelierul
              </Link>
              <a
                href={shop.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="tap inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-6 py-3 text-sm"
              >
                Deschide harta
              </a>
            </div>
          </Rise>
        </div>
      </section>
    </main>
  );
}

function StepsTrack() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.45"],
  });
  const fillY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="border-y border-line bg-surface/80">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:py-16">
        <p className="text-xs tracking-widest text-muted uppercase">Cum merge</p>
        <TextReveal tag="h2" className="mt-3 max-w-xl font-display text-4xl leading-none">
          Patru pași, de la mesaj la coală.
        </TextReveal>
        <ol ref={ref} className="relative mt-10 grid gap-8 lg:grid-cols-4 lg:gap-6">
          <span
            className="absolute top-3 bottom-3 left-3 w-px bg-line lg:hidden"
            aria-hidden
          />
          <motion.span
            className="absolute top-3 bottom-3 left-3 w-px origin-top bg-magenta lg:hidden"
            style={reduce ? undefined : { scaleY: fillY }}
            aria-hidden
          />
          {steps.map((step, index) => (
            <li key={step.n} className="relative grid grid-cols-[1.5rem_1fr] gap-4 lg:block">
              <span
                className={`relative z-10 mt-0.5 size-6 rounded-full lg:mt-0 ${stepTones[index]}`}
                aria-hidden
              />
              <Rise delay={index * 0.06}>
                <p className="font-display text-sm tracking-widest text-muted lg:mt-4">{step.n}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{step.body}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
