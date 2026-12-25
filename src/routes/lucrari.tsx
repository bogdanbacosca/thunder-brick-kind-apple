import { createFileRoute } from "@tanstack/react-router";
import { Images } from "lucide-react";
import { ItemCover } from "@/components/work-gallery";
import { openWork } from "@/lib/gallery";
import { services, toneClass } from "@/lib/site";
import { TextReveal } from "@/components/text-reveal";

export const Route = createFileRoute("/lucrari")({
  head: () => ({
    meta: [
      { title: "Lucrări — Color Print Roman" },
      {
        name: "description",
        content:
          "Poze și filmări din atelierul Color Print Roman: tipar, print de mari dimensiuni, promoționale, cadouri, sisteme de afișare și gravură.",
      },
    ],
  }),
  component: WorksPage,
});

function WorksPage() {
  return (
    <main>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-14">
          <p className="text-xs tracking-widest text-yellow uppercase">Portofoliu</p>
          <TextReveal tag="h1" className="mt-2 max-w-2xl font-display text-4xl leading-none sm:mt-3 sm:text-5xl md:text-6xl">
            Lucrări din atelier
          </TextReveal>
          <p className="mt-4 max-w-xl text-base text-paper/80 sm:mt-5 sm:text-lg">
            Apasă categoria pentru tot ce iese din atelier, sau o piesă dacă vrei un singur fel de lucrare.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-12">
        {services.map((service) => (
          <section key={service.slug} className="mb-10 sm:mb-14">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className={`${toneClass(service.slug)} inline-block rounded-full px-2.5 py-1 text-xs tracking-widest uppercase sm:px-3`}>
                  {service.kicker}
                </p>
                <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">{service.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => openWork(service.slug)}
                className="cta tap inline-flex min-h-10 items-center gap-2 rounded-full bg-magenta px-3.5 py-2 text-sm font-medium text-surface sm:min-h-11 sm:px-4"
              >
                <Images className="size-4" />
                Toată galeria
              </button>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-3 xs:grid-cols-2 sm:mt-6 sm:grid-cols-3 lg:grid-cols-4">
              {service.items.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => openWork(service.slug, item.slug)}
                    className="tap group block w-full overflow-hidden rounded-2xl border border-line bg-surface text-left"
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden">
                      <ItemCover
                        serviceSlug={service.slug}
                        itemSlug={item.slug}
                        fallback={service.image}
                        alt=""
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-full bg-ink/85 text-surface sm:size-8">
                        <Images className="size-3.5 sm:size-4" />
                      </span>
                    </span>
                    <span className="block px-2.5 py-2.5 text-sm font-medium text-ink sm:px-3 sm:py-3">{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
