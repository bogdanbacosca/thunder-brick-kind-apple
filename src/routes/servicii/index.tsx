import { createFileRoute } from "@tanstack/react-router";
import { Images } from "lucide-react";
import { Rise } from "@/components/rise";
import { TextReveal } from "@/components/text-reveal";
import { ItemCover } from "@/components/work-gallery";
import { openWork } from "@/lib/gallery";
import { inkTones, services, toneClass } from "@/lib/site";

export const Route = createFileRoute("/servicii/")({
  head: () => ({
    meta: [
      { title: "Servicii — Color Print Roman" },
      {
        name: "description",
        content:
          "Tipar digital și offset, print de mari dimensiuni, produse promoționale, cadouri, sisteme de afișare și gravură laser.",
      },
    ],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <main>
      <section className="bg-magenta text-surface">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-14">
          <p className="text-xs tracking-widest text-yellow uppercase">Servicii</p>
          <TextReveal tag="h1" className="mt-2 max-w-2xl font-display text-4xl leading-none sm:mt-3 sm:text-5xl md:text-6xl" stagger={0.04}>
            De la o carte de vizită la fațada clădirii.
          </TextReveal>
          <p className="mt-4 max-w-xl text-base text-surface/90 sm:mt-5 sm:text-lg">
            Alege piesa. Miniatura deschide galeria de lucrări.
          </p>
        </div>
      </section>
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-8 sm:gap-5 sm:px-5 sm:py-12">
        {services.map((item, index) => (
          <li key={item.slug}>
            <Rise delay={index * 0.04}>
              <article className="grid min-w-0 grid-cols-1 items-center gap-4 rounded-2xl bg-surface p-2.5 sm:grid-cols-[minmax(0,160px)_minmax(0,1fr)] sm:gap-5 sm:rounded-3xl sm:p-3 md:grid-cols-[minmax(0,180px)_minmax(0,1fr)] md:p-4">
                <button
                  type="button"
                  onClick={() => openWork(item.slug)}
                  className={`${toneClass(item.slug)} tap rounded-xl p-1 text-left sm:rounded-2xl`}
                  aria-label={`Deschide galeria ${item.title}`}
                >
                  <span className="relative block">
                    <img src={item.image} alt="" className="aspect-[2/1] w-full rounded-lg object-cover sm:rounded-xl" />
                    <span className="absolute right-1.5 bottom-1.5 inline-flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-xs text-surface sm:right-2 sm:bottom-2 sm:px-2.5 sm:py-1">
                      <Images className="size-3 sm:size-3.5" />
                      Galerie
                    </span>
                  </span>
                </button>
                <div className="min-w-0">
                  <p className={`${inkTones[index % inkTones.length]} inline-block rounded-full px-2.5 py-1 text-xs tracking-widest uppercase sm:px-3`}>
                    {String(index + 1).padStart(2, "0")} · {item.kicker}
                  </p>
                  <button type="button" onClick={() => openWork(item.slug)} className="mt-1.5 block text-left sm:mt-2">
                    <h2 className="font-display text-2xl text-ink sm:text-3xl">{item.title}</h2>
                  </button>
                  <p className="mt-1.5 max-w-xl text-sm text-ink-soft sm:mt-2">{item.summary}</p>
                  <ul className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1 sm:mt-3 sm:gap-2">
                    {item.items.map((sub) => (
                      <li key={sub.slug} className="shrink-0">
                        <button
                          type="button"
                          title={sub.name}
                          aria-label={`Galeria ${sub.name}`}
                          onClick={() => openWork(item.slug, sub.slug)}
                          className="tap relative size-10 overflow-hidden rounded-xl border border-line sm:size-12"
                        >
                          <ItemCover
                            serviceSlug={item.slug}
                            itemSlug={sub.slug}
                            fallback={item.image}
                            alt=""
                            className="size-full object-cover"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Rise>
          </li>
        ))}
      </ul>
    </main>
  );
}
