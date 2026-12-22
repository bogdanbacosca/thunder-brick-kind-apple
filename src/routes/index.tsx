import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ServiceReel } from "@/components/service-reel";
import { StepsScroll } from "@/components/steps-scroll";

export const Route = createFileRoute("/")({
  component: Home,
});

const ease = [0.22, 1, 0.36, 1] as const;
const heroWords = ["Aducem", "culoare", "în", "viața", "ta."] as const;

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
              <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.96 }}>
                <Link
                  to="/contact"
                  className="tap inline-flex rounded-full bg-magenta px-6 py-3 text-sm font-medium text-surface"
                >
                  Cere o ofertă
                </Link>
              </motion.div>
              <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.96 }}>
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
            initial={reduce ? false : { y: 24, filter: "blur(4px)", opacity: 0 }}
            animate={reduce ? undefined : { y: 0, filter: "blur(0px)", opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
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
              transition={{ duration: 0.5, delay: 0.55, ease }}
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

      <StepsScroll />
    </main>
  );
}
