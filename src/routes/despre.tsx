import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Clock, MapPin, Phone, Sparkles, Printer, Package } from "lucide-react";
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
          "Atelier de tipar și copycenter pe Str. Roman Mușat 21, Roman. De la idee la ridicare, cu atenție la detalii și prețuri corecte.",
      },
    ],
  }),
  component: About,
});

const pillars = [
  {
    icon: MapPin,
    title: "Aici, în Roman",
    body: "Magazinul stă pe Roman Mușat, lângă bibliotecă. Știi unde vii, știi pe cine găsești.",
    tone: "bg-cyan text-ink",
  },
  {
    icon: Printer,
    title: "De la fișier la coală",
    body: "Digital sau offset, print mare, personalizări. Design dacă îl ai nevoie, finisare când e gata.",
    tone: "bg-magenta text-surface",
  },
  {
    icon: Sparkles,
    title: "Calitate fără surprize",
    body: "Materiale alese, culori fidele, tăiere curată. Prețuri care se țin de promisiune.",
    tone: "bg-yellow text-ink",
  },
  {
    icon: Package,
    title: "Ridici de la noi",
    body: "Lucrarea iese din atelier. Vii, suni sau scrii — o găsești pregătită.",
    tone: "bg-ink text-paper",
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
  const heroY = useTransform(heroProgress, [0, 1], [0, 24]);
  const heroScale = useTransform(heroProgress, [0, 1], [1.03, 1.08]);
  const visitY = useTransform(visitProgress, [0, 1], [12, -12]);

  return (
    <main>
      <section ref={heroRef} className="overflow-hidden bg-cyan text-ink">
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 pt-10 pb-12 sm:px-5 sm:pt-12 sm:pb-14 lg:grid-cols-12 lg:gap-10 lg:pt-16 lg:pb-20">
          <div className="lg:col-span-6">
            <Rise direction="left" y={0} x={28}>
              <p className="text-xs tracking-widest uppercase">Despre noi</p>
            </Rise>
            <TextReveal
              tag="h1"
              className="mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl lg:text-6xl"
              stagger={0.03}
            >
              Tipografie de cartier. Lucrări care se țin.
            </TextReveal>
            <Rise direction="up" y={20} delay={0.15}>
              <p className="mt-5 max-w-md text-base sm:text-lg">
                Copycenter pe Roman Mușat. Aduci ideea sau fișierul, noi ne ocupăm de restul — de la schiță la ridicare din magazin.
              </p>
            </Rise>
            <Rise direction="up" y={16} delay={0.25}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="cta tap inline-flex min-h-11 items-center rounded-full bg-magenta px-5 py-2.5 text-sm font-medium text-surface sm:px-6 sm:py-3"
                >
                  Cere o ofertă
                </Link>
                <a
                  href={`tel:${shop.phoneTel}`}
                  className="cta tap inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper sm:px-6 sm:py-3"
                >
                  <Phone className="size-4" aria-hidden />
                  {shop.phoneDisplay}
                </a>
              </div>
            </Rise>
          </div>
          <Rise direction="right" x={32} className="lg:col-span-6">
            <figure>
              <div className="overflow-hidden rounded-2xl bg-ink p-1.5 sm:rounded-3xl sm:p-2">
                <motion.img
                  src="/media/storefront.jpeg"
                  alt="Vitrina Color Print Roman, pe Str. Roman Mușat"
                  className="aspect-[16/10] w-full rounded-xl object-cover object-[center_40%] sm:rounded-2xl"
                  style={reduce ? undefined : { y: heroY, scale: heroScale }}
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs tracking-widest uppercase">
                <span>{shop.street}</span>
                <span>{shop.city}</span>
              </figcaption>
            </figure>
          </Rise>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-14 lg:py-16">
        <div className="mb-8 max-w-xl sm:mb-10">
          <Rise direction="left" x={24}>
            <p className="text-xs tracking-widest text-magenta uppercase">De ce aici</p>
          </Rise>
          <TextReveal tag="h2" className="mt-2 font-display text-3xl leading-none sm:text-4xl">
            Un atelier care știe orașul.
          </TextReveal>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.title}>
                <Rise
                  delay={index * 0.07}
                  direction={index % 2 === 0 ? "left" : "right"}
                  x={32}
                  spring={index === 1 || index === 2}
                >
                  <article className={`flex h-full flex-col rounded-3xl p-5 sm:p-6 ${item.tone}`}>
                    <Icon className="size-6 shrink-0" aria-hidden />
                    <h2 className="mt-4 font-display text-2xl leading-none sm:text-3xl">{item.title}</h2>
                    <p className="mt-3 text-sm leading-snug opacity-90">{item.body}</p>
                  </article>
                </Rise>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-line bg-surface/60">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-5 sm:py-14 lg:py-16">
          <Rise direction="up" y={24}>
            <p className="text-xs tracking-widest text-muted uppercase">Cum lucrăm</p>
          </Rise>
          <TextReveal tag="h2" className="mt-2 font-display text-3xl leading-none sm:text-4xl">
            Simplu, pe față, fără ocolișuri.
          </TextReveal>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft">
            <Rise direction="up" y={16} delay={0.08}>
              <p>
                Nu încercăm să părem mai mari decât suntem. Suntem un atelier local care face tipar digital și offset, print de format mare, obiecte personalizate și gravură. Cunoaștem mașinile, știm materialele și știm ce înseamnă un termen real în Roman.
              </p>
            </Rise>
            <Rise direction="up" y={16} delay={0.14}>
              <p>
                Dacă ai deja designul, îl printăm. Dacă ai doar ideea, o punem pe hârtie. Dacă ai nevoie de o soluție pentru fațadă, stand sau cadou, îți spunem ce merge și ce nu — înainte să pierzi timp.
              </p>
            </Rise>
            <Rise direction="up" y={16} delay={0.2}>
              <p>
                Prețul se face pe lucrare, nu pe promisiuni. Calitatea se vede la ridicare. Și pentru că suntem pe stradă, poți trece oricând să vezi cum arată o coală înainte să o comanzi.
              </p>
            </Rise>
          </div>
        </div>
      </section>

      <StepsTrack />

      <section ref={visitRef} className="border-t border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-5 sm:py-14 lg:grid-cols-2 lg:py-20">
          <Rise direction="left" x={36}>
            <div className="overflow-hidden rounded-2xl sm:rounded-3xl">
              <motion.img
                src="/media/still-life.jpg"
                alt="Masa de lucru cu coli și cerneluri"
                className="aspect-[4/3] w-full object-cover"
                style={reduce ? undefined : { y: visitY, scale: 1.06 }}
              />
            </div>
          </Rise>
          <Rise direction="right" x={36}>
            <p className="text-xs tracking-widest text-magenta uppercase">Vino la atelier</p>
            <h2 className="mt-3 font-display text-3xl leading-none sm:text-4xl">Vii, suni sau scrii.</h2>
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
                className="cta tap inline-flex min-h-11 items-center rounded-full bg-magenta px-5 py-2.5 text-sm font-medium text-surface sm:px-6 sm:py-3"
              >
                Vorbește cu atelierul
              </Link>
              <a
                href={shop.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="cta tap inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-5 py-2.5 text-sm sm:px-6 sm:py-3"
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
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-14 lg:py-16">
        <Rise direction="left" x={20}>
          <p className="text-xs tracking-widest text-muted uppercase">Cum merge</p>
        </Rise>
        <TextReveal tag="h2" className="mt-3 max-w-xl font-display text-3xl leading-none sm:text-4xl">
          Patru pași, de la mesaj la coală.
        </TextReveal>
        <ol ref={ref} className="relative mt-10 grid gap-8 lg:grid-cols-4 lg:gap-6">
          <span className="absolute top-3 bottom-3 left-3 w-px bg-line lg:hidden" aria-hidden />
          <motion.span
            className="absolute top-3 bottom-3 left-3 w-px origin-top bg-magenta lg:hidden"
            style={reduce ? undefined : { scaleY: fillY }}
            aria-hidden
          />
          {steps.map((step, index) => (
            <li key={step.n} className="relative grid grid-cols-[1.5rem_1fr] gap-4 lg:block">
              <span className={`relative z-10 mt-0.5 size-6 rounded-full lg:mt-0 ${stepTones[index]}`} aria-hidden />
              <Rise
                delay={index * 0.07}
                direction={index % 2 === 0 ? "left" : "right"}
                x={28}
              >
                <p className="font-display text-sm tracking-widest text-muted lg:mt-4">{step.n}</p>
                <h3 className="mt-2 font-display text-xl leading-tight sm:text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{step.body}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
