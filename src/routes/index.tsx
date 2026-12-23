import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ServiceReel } from "@/components/service-reel";
import { ServicesMarquee } from "@/components/services-marquee";
import { TextReveal } from "@/components/text-reveal";
import { Rise } from "@/components/rise";
import { shop, steps } from "@/lib/site";

export const Route = createFileRoute("/")({
  component: Home,
});

const ease = [0.22, 1, 0.36, 1] as const;
const heroWords = ["Aducem", "culoare", "în", "viața", "ta."] as const;
const stepMarks = ["bg-cyan", "bg-magenta", "bg-yellow", "bg-ink"] as const;

function Home() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroBg = useTransform(scrollYProgress, [0, 0.14, 0.3], ["#ffd000", "#ffe7c2", "#d7f4f8"]);
  const photoScale = useTransform(scrollYProgress, [0, 0.22], [1.08, 1]);
  const accent = useTransform(
    scrollYProgress,
    [0, 0.12, 0.24, 0.36],
    ["#e1066b", "#0a5c6e", "#141210", "#e1066b"],
  );

  return (
    <main>
      <motion.section className="text-ink" style={{ background: reduce ? "#ffd000" : heroBg }}>
        <div className="mx-auto grid max-w-6xl items-end gap-6 px-4 pt-8 pb-12 sm:gap-8 sm:px-5 sm:pt-10 sm:pb-16 lg:grid-cols-12 lg:pt-14 lg:pb-24">
          <div className="lg:col-span-6">
            <motion.p
              initial={reduce ? false : { x: -24, opacity: 0 }}
              animate={reduce ? undefined : { x: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease }}
              className="text-xs tracking-widest uppercase"
            >
              Roman, Neamț
            </motion.p>
            <h1 className="mt-3 font-display text-4xl leading-[0.92] font-medium text-balance sm:mt-4 sm:text-5xl md:text-6xl lg:text-7xl">
              {heroWords.map((word, index) => (
                <span key={word}>
                  <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
                    <motion.span
                      className={`inline-block ${word === "culoare" && reduce ? "text-magenta" : ""}`}
                      style={word === "culoare" && !reduce ? { color: accent } : undefined}
                      initial={reduce ? false : { y: "115%" }}
                      animate={reduce ? undefined : { y: "0%" }}
                      transition={{ duration: 0.7, delay: 0.06 + index * 0.05, ease }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {index < heroWords.length - 1 ? " " : null}
                </span>
              ))}
            </h1>
            <motion.p
              initial={reduce ? false : { y: 16, opacity: 0 }}
              animate={reduce ? undefined : { y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32, ease }}
              className="mt-4 max-w-md text-base sm:mt-6 sm:text-lg"
            >
              Copycenter, tipar digital și offset, print mare și obiecte personalizate. În Roman, pe
              Roman Mușat, lângă bibliotecă.
            </motion.p>
            <motion.div
              initial={reduce ? false : { y: 16, opacity: 0 }}
              animate={reduce ? undefined : { y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.42, ease }}
              className="mt-6 flex flex-wrap gap-3 sm:mt-8"
            >
              <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="tap inline-flex rounded-full bg-magenta px-5 py-2.5 text-sm font-medium text-surface sm:px-6 sm:py-3"
                >
                  Cere o ofertă
                </Link>
              </motion.div>
              <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                <Link
                  to="/servicii"
                  className="tap inline-flex rounded-full bg-cyan px-5 py-2.5 text-sm font-medium text-ink sm:px-6 sm:py-3"
                >
                  Vezi serviciile
                </Link>
              </motion.div>
            </motion.div>
          </div>
          <motion.figure
            initial={reduce ? false : { x: 32, opacity: 0 }}
            animate={reduce ? undefined : { x: 0, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl bg-magenta p-1.5 sm:rounded-3xl sm:p-2">
              <motion.img
                style={{ scale: reduce ? 1 : photoScale }}
                src="/media/storefront.jpeg"
                alt="Vitrina Color Print Roman — tipografie și copycenter pe Str. Roman Mușat"
                className="aspect-[16/10] w-full rounded-xl object-cover sm:rounded-2xl"
              />
            </div>
            <motion.figcaption
              initial={reduce ? false : { y: 10, opacity: 0 }}
              animate={reduce ? undefined : { y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.55, ease }}
              className="mt-2 flex items-center justify-between text-xs tracking-widest uppercase sm:mt-3"
            >
              <span className="truncate pr-2">Str. Roman Mușat nr. 21 Roman, jud. Neamț</span>
              <span className="flex shrink-0 gap-2">
                <i className="size-2.5 rounded-full bg-cyan sm:size-3" />
                <i className="size-2.5 rounded-full bg-magenta sm:size-3" />
                <i className="size-2.5 rounded-full bg-ink sm:size-3" />
              </span>
            </motion.figcaption>
          </motion.figure>
        </div>
      </motion.section>

      <ServicesMarquee />

      <ServiceReel />

      <section className="px-4 pt-12 pb-16 sm:px-5 sm:pt-16 sm:pb-20 lg:pt-24" aria-label="De la comandă până la ridicare">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-line bg-surface sm:rounded-3xl">
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 px-4 py-6 sm:gap-10 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:col-span-7">
              <div>
                <Rise direction="left" y={16} delay={0.05}>
                  <p className="text-xs tracking-widest text-magenta uppercase">În patru pași</p>
                </Rise>
                <TextReveal
                  tag="h2"
                  className="mt-2 max-w-lg font-display text-3xl leading-none text-ink sm:mt-3 sm:text-4xl md:text-5xl"
                >
                  De la ce spui, până la ce ridici.
                </TextReveal>
              </div>
              <ol className="grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7">
                {steps.map((step, index) => (
                  <li key={step.n}>
                    <Rise
                      delay={index * 0.08}
                      direction={index % 2 === 0 ? "left" : "right"}
                      x={36}
                      y={0}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`${stepMarks[index]} size-2.5 rounded-full`}
                          aria-hidden="true"
                        />
                        <span className="font-display text-sm tracking-widest text-muted">
                          {step.n}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl leading-tight text-ink sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm text-ink-soft">{step.body}</p>
                    </Rise>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="relative min-h-64 sm:min-h-80 lg:col-span-5">
              <motion.img
                src="/media/colaborare.jpg"
                alt="Batem palma pentru colaborare"
                className="absolute inset-0 h-full w-full object-cover"
                initial={reduce ? false : { scale: 1.06, opacity: 0 }}
                whileInView={reduce ? undefined : { scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 0.8, ease }}
              />
              <motion.figcaption
                initial={reduce ? false : { y: 20, opacity: 0, scale: 0.94 }}
                whileInView={reduce ? undefined : { y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.6, delay: 0.2, ease }}
                className="absolute top-3 left-3 max-w-48 rounded-2xl bg-yellow px-3 py-2 text-ink sm:top-4 sm:left-4 sm:max-w-56 sm:px-4 sm:py-3"
              >
                <p className="text-xs tracking-widest uppercase">În magazin</p>
                <p className="mt-1 font-display text-xl leading-tight sm:text-2xl">Hai să colaborăm.</p>
              </motion.figcaption>
            </figure>
          </div>
          <div className="grid gap-5 border-t border-line bg-paper px-4 py-5 sm:gap-6 sm:px-6 sm:py-6 md:px-8 lg:grid-cols-12 lg:items-end">
            <Rise className="lg:col-span-5" direction="up" y={24}>
              <p className="text-xs tracking-widest text-muted uppercase">Atelierul</p>
              <p className="mt-2 font-display text-xl text-ink sm:text-2xl">{shop.street}</p>
              <p className="mt-1 max-w-sm text-sm text-ink-soft">
                {shop.city}. {shop.landmark}.
              </p>
              <a
                href={shop.maps}
                className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-magenta"
              >
                Deschide harta
              </a>
            </Rise>
            <Rise delay={0.1} className="lg:col-span-3" direction="up" y={24}>
              <ul className="grid content-start gap-1 text-sm text-ink-soft">
                {shop.hours.map((row) => (
                  <li key={row.days} className="flex justify-between gap-4">
                    <span>{row.days}</span>
                    <span>{row.time}</span>
                  </li>
                ))}
              </ul>
            </Rise>
            <Rise delay={0.18} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end" direction="up" y={24}>
              <motion.a
                href={`tel:${shop.phoneTel}`}
                whileHover={reduce ? undefined : { scale: 1.04 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className="tap inline-flex min-h-11 items-center rounded-full bg-yellow px-5 py-2.5 text-sm font-medium text-ink sm:px-6 sm:py-3"
              >
                {shop.phoneDisplay}
              </motion.a>
              <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="tap inline-flex min-h-11 items-center rounded-full bg-magenta px-5 py-2.5 text-sm font-medium text-surface sm:px-6 sm:py-3"
                >
                  Scrie-ne
                </Link>
              </motion.div>
            </Rise>
          </div>
        </div>
      </section>
    </main>
  );
}
