import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ServiceReel } from "@/components/service-reel";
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
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-5 pt-10 pb-16 lg:grid-cols-12 lg:pt-14 lg:pb-24">
          <div className="lg:col-span-6">
            <motion.p
              initial={reduce ? false : { y: "110%", filter: "blur(4px)" }}
              animate={reduce ? undefined : { y: "0%", filter: "blur(0px)" }}
              transition={{ duration: 0.55, ease }}
              className="overflow-hidden text-xs tracking-widest uppercase"
            >
              Roman, Neamț
            </motion.p>
            <h1 className="mt-4 font-display text-5xl leading-[0.92] font-medium text-balance sm:text-7xl">
              {heroWords.map((word, index) => (
                <span key={word}>
                  <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
                    <motion.span
                      className={`inline-block ${word === "culoare" && reduce ? "text-magenta" : ""}`}
                      style={word === "culoare" && !reduce ? { color: accent } : undefined}
                      initial={reduce ? false : { y: "115%", filter: "blur(4px)" }}
                      animate={reduce ? undefined : { y: "0%", filter: "blur(0px)" }}
                      transition={{ duration: 0.72, delay: 0.05 + index * 0.055, ease }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {index < heroWords.length - 1 ? " " : null}
                </span>
              ))}
            </h1>
            <motion.p
              initial={reduce ? false : { y: 18, filter: "blur(4px)", opacity: 0 }}
              animate={reduce ? undefined : { y: 0, filter: "blur(0px)", opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34, ease }}
              className="mt-6 max-w-md text-lg"
            >
              Copycenter, tipar digital și offset, print mare și obiecte personalizate. În Roman, pe
              Roman Mușat, lângă bibliotecă.
            </motion.p>
            <motion.div
              initial={reduce ? false : { y: 18, filter: "blur(4px)", opacity: 0 }}
              animate={reduce ? undefined : { y: 0, filter: "blur(0px)", opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.44, ease }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <motion.div whileHover={reduce ? undefined : { scale: 1.05 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="tap inline-flex rounded-full bg-magenta px-6 py-3 text-sm font-medium text-surface"
                >
                  Cere o ofertă
                </Link>
              </motion.div>
              <motion.div whileHover={reduce ? undefined : { scale: 1.05 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                <Link
                  to="/servicii"
                  className="tap inline-flex rounded-full bg-cyan px-6 py-3 text-sm font-medium text-ink"
                >
                  Vezi serviciile
                </Link>
              </motion.div>
            </motion.div>
          </div>
          <motion.figure
            initial={reduce ? false : { y: 28, filter: "blur(6px)", opacity: 0 }}
            animate={reduce ? undefined : { y: 0, filter: "blur(0px)", opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl bg-magenta p-2">
              <motion.img
                style={{ scale: reduce ? 1 : photoScale }}
                src="/media/storefront.jpeg"
                alt="Vitrina Color Print Roman — tipografie și copycenter pe Str. Roman Mușat"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            </div>
            <motion.figcaption
              initial={reduce ? false : { y: 12, opacity: 0 }}
              animate={reduce ? undefined : { y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6, ease }}
              className="mt-3 flex items-center justify-between text-xs tracking-widest uppercase"
            >
              <span>Str. Roman Mușat nr. 21 Roman, jud. Neamț</span>
              <span className="flex gap-2">
                <i className="size-3 rounded-full bg-cyan" />
                <i className="size-3 rounded-full bg-magenta" />
                <i className="size-3 rounded-full bg-ink" />
              </span>
            </motion.figcaption>
          </motion.figure>
        </div>
      </motion.section>

      <ServiceReel />

      <section className="px-5 pt-16 pb-24 lg:pt-24" aria-label="De la comandă până la ridicare">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-line bg-surface">
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-10 px-6 py-8 sm:px-8 sm:py-10 lg:col-span-7">
              <div>
                <Rise>
                  <p className="text-xs tracking-widest text-magenta uppercase">În patru pași</p>
                </Rise>
                <TextReveal
                  tag="h2"
                  className="mt-3 max-w-lg font-display text-4xl leading-none text-ink sm:text-5xl"
                >
                  De la ce spui, până la ce ridici.
                </TextReveal>
              </div>
              <ol className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {steps.map((step, index) => (
                  <li key={step.n}>
                    <Rise delay={index * 0.1}>
                      <motion.div
                        initial={reduce ? false : { scale: 0.96 }}
                        whileInView={reduce ? undefined : { scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 280, damping: 22, delay: index * 0.06 }}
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
                        <h3 className="mt-2 font-display text-2xl leading-tight text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm text-ink-soft">{step.body}</p>
                      </motion.div>
                    </Rise>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="relative min-h-80 lg:col-span-5">
              <img
                src="/media/colaborare.jpg"
                alt="Batem palma pentru colaborare"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <motion.figcaption
                initial={reduce ? false : { y: 20, opacity: 0, scale: 0.95 }}
                whileInView={reduce ? undefined : { y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.65, ease }}
                className="absolute top-4 left-4 max-w-56 rounded-2xl bg-yellow px-4 py-3 text-ink"
              >
                <p className="text-xs tracking-widest uppercase">În magazin</p>
                <p className="mt-1 font-display text-2xl leading-tight">Hai să colaborăm.</p>
              </motion.figcaption>
            </figure>
          </div>
          <div className="grid gap-6 border-t border-line bg-paper px-6 py-6 sm:px-8 lg:grid-cols-12 lg:items-end">
            <Rise className="lg:col-span-5">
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
            </Rise>
            <Rise delay={0.1} className="lg:col-span-3">
              <ul className="grid content-start gap-1 text-sm text-ink-soft">
                {shop.hours.map((row) => (
                  <li key={row.days} className="flex justify-between gap-4">
                    <span>{row.days}</span>
                    <span>{row.time}</span>
                  </li>
                ))}
              </ul>
            </Rise>
            <Rise delay={0.15} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <motion.a
                href={`tel:${shop.phoneTel}`}
                whileHover={reduce ? undefined : { scale: 1.05 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className="tap inline-flex min-h-11 items-center rounded-full bg-yellow px-6 py-3 text-sm font-medium text-ink"
              >
                {shop.phoneDisplay}
              </motion.a>
              <motion.div whileHover={reduce ? undefined : { scale: 1.05 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="tap inline-flex min-h-11 items-center rounded-full bg-magenta px-6 py-3 text-sm font-medium text-surface"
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
