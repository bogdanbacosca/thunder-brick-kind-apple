import { createFileRoute, Link } from "@tanstack/react-router";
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
        <div className="mx-auto max-w-6xl px-5 py-14">
          <p className="text-xs tracking-widest text-yellow uppercase">Servicii</p>
          <TextReveal tag="h1" className="mt-3 max-w-2xl font-display text-5xl leading-none sm:text-6xl" stagger={0.04}>
            De la o carte de vizită la fațada clădirii.
          </TextReveal>
          <p className="mt-5 max-w-xl text-lg text-surface/90">
            Alege piesa. Miniatura deschide galeria de lucrări.
          </p>
        </div>
      </section>
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-5 py-12">
        {services.map((item, index) => (
          <li key={item.slug}>
            <Rise delay={index * 0.04}>
              <article className="grid min-w-0 grid-cols-1 items-center gap-5 rounded-3xl bg-surface p-3 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)] sm:p-4">
                <button
                  type="button"
                  onClick={() => openWork(item.slug)}
                  className={`${toneClass(item.slug)} tap rounded-2xl p-1 text-left`}
                  aria-label={`Deschide galeria ${item.title}`}
                >
                  <span className="relative block">
                    <img src={item.image} alt="" className="aspect-[2/1] w-full rounded-xl object-cover" />
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-xs text-surface">
                      <Images className="size-3.5" />
                      Galerie
                    </span>
                  </span>
                </button>
                <div className="min-w-0">
                  <p className={`${inkTones[index % inkTones.length]} inline-block rounded-full px-3 py-1 text-xs tracking-widest uppercase`}>
                    {String(index + 1).padStart(2, "0")} · {item.kicker}
                  </p>
                  <button type="button" onClick={() => openWork(item.slug)} className="mt-2 block text-left">
                    <h2 className="font-display text-3xl text-ink">{item.title}</h2>
                  </button>
                  <p className="mt-2 max-w-xl text-sm text-ink-soft">{item.summary}</p>
                  <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {item.items.map((sub) => (
                      <li key={sub.slug} className="shrink-0">
                        <button
                          type="button"
                          title={sub.name}
                          aria-label={`Galeria ${sub.name}`}
                          onClick={() => openWork(item.slug, sub.slug)}
                          className="tap relative size-12 overflow-hidden rounded-xl border border-line"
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
                  <Link
                    to="/servicii/$slug"
                    params={{ slug: item.slug }}
                    className="mt-2 inline-flex text-sm font-medium text-magenta"
                  >
                    Detalii serviciu
                  </Link>
                </div>
              </article>
            </Rise>
          </li>
        ))}
      </ul>
    </main>
  );
}
