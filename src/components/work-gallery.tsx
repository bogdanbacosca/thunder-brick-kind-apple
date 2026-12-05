import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Images, Play, X } from "lucide-react";
import { CmykBar } from "@/components/shell";
import {
  assetsOf,
  coverFor,
  presentable,
  useGalleryStore,
  type GalleryAsset,
  type GalleryTarget,
} from "@/lib/gallery";
import { serviceBySlug, type CatalogItem, type Service } from "@/lib/site";

type Tile = GalleryAsset & {
  key: string;
  itemSlug: string;
  itemName: string;
};

function tilesFor(service: Service, itemSlug: string | null): Tile[] {
  const items = itemSlug ? service.items.filter((item) => item.slug === itemSlug) : service.items;
  const tiles: Tile[] = [];
  for (const item of items) {
    const visible = presentable(assetsOf(service.slug, item.slug));
    if (visible.length === 0) {
      tiles.push({
        key: `${item.slug}/fallback`,
        src: service.image,
        file: "fallback",
        kind: "image",
        placeholder: true,
        itemSlug: item.slug,
        itemName: item.name,
      });
      continue;
    }
    for (const asset of visible) {
      tiles.push({
        ...asset,
        key: `${item.slug}/${asset.file}`,
        itemSlug: item.slug,
        itemName: item.name,
      });
    }
  }
  return tiles;
}

export function ItemCover({
  serviceSlug,
  itemSlug,
  fallback,
  alt,
  className,
}: {
  serviceSlug: string;
  itemSlug: string;
  fallback: string;
  alt: string;
  className?: string;
}) {
  const cover = coverFor(serviceSlug, itemSlug, fallback);
  const fitted = ["absolute inset-0 h-full w-full object-cover", className].filter(Boolean).join(" ");
  if (cover.kind === "video") {
    return (
      <video
        src={cover.src}
        muted
        playsInline
        preload="metadata"
        aria-label={alt}
        className={fitted}
      />
    );
  }
  return <img src={cover.src} alt={alt} className={fitted} />;
}

export function GalleryHost() {
  const target = useGalleryStore((state) => state.target);
  return (
    <AnimatePresence>
      {target ? <GalleryDialog key={`${target.serviceSlug}:${target.itemSlug ?? "all"}`} target={target} /> : null}
    </AnimatePresence>
  );
}

function GalleryDialog({ target }: { target: GalleryTarget }) {
  const close = useGalleryStore((state) => state.close);
  const service = serviceBySlug(target.serviceSlug);
  const [filter, setFilter] = useState<string | null>(target.itemSlug);
  const [viewer, setViewer] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const tiles = service ? tilesFor(service, filter) : [];
  const active = viewer != null ? tiles[viewer] : null;
  const samplesOnly = tiles.length > 0 && tiles.every((tile) => tile.placeholder);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const node = dialogRef.current;
    if (!node) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (viewer != null) setViewer(null);
        else close();
        return;
      }
      if (viewer == null || tiles.length === 0) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setViewer((index) => ((index ?? 0) + 1) % tiles.length);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setViewer((index) => ((index ?? 0) - 1 + tiles.length) % tiles.length);
      }
      if (event.key !== "Tab") return;
      const focusable = [...node.querySelectorAll<HTMLElement>("button, a[href], video")].filter(
        (element) => !element.hasAttribute("disabled"),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close, tiles.length, viewer]);

  if (!service) return null;

  const titleId = "work-gallery-title";

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-stretch justify-center sm:items-center sm:p-5"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <button type="button" tabIndex={-1} className="absolute inset-0 bg-ink/75" aria-label="Închide galeria" onClick={close} />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 12, opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex h-dvh w-full flex-col overflow-hidden bg-paper sm:h-[min(92dvh,52rem)] sm:max-w-5xl sm:rounded-3xl"
      >
        <CmykBar />
        <header className="flex shrink-0 items-start justify-between gap-3 px-4 pt-4 pb-3 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs tracking-widest text-magenta uppercase">{service.kicker}</p>
            <h2 id={titleId} className="mt-1 font-display text-3xl leading-none text-ink sm:text-4xl">
              {active ? active.itemName : service.title}
            </h2>
            <p className="mt-2 text-sm text-ink-soft">
              {active
                ? `${(viewer ?? 0) + 1} / ${tiles.length}`
                : `${tiles.length} ${tiles.length === 1 ? "lucrare" : "lucrări"}`}
              {samplesOnly ? " · selecție de prezentare" : ""}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="tap grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink"
            aria-label="Închide"
          >
            <X className="size-5" />
          </button>
        </header>

        <div className="shrink-0 px-4 pb-3 sm:px-6" role="tablist" aria-label="Subcategorii">
          <div className="flex gap-2 overflow-x-auto pb-1">
            <FilterChip selected={filter == null} onClick={() => { setFilter(null); setViewer(null); }}>
              Toate
            </FilterChip>
            {service.items.map((item) => (
              <FilterChip
                key={item.slug}
                selected={filter === item.slug}
                onClick={() => { setFilter(item.slug); setViewer(null); }}
              >
                {item.name}
              </FilterChip>
            ))}
          </div>
        </div>

        <div
          className={
            active
              ? "flex min-h-0 flex-1 flex-col overflow-hidden px-4 pb-4 sm:px-6 sm:pb-6"
              : "min-h-0 flex-1 overflow-y-auto px-4 pb-6 sm:px-6"
          }
        >
          <AnimatePresence mode="wait">
            {active ? (
              <Viewer
                key={active.key}
                tile={active}
                onPrev={() => setViewer((index) => ((index ?? 0) - 1 + tiles.length) % tiles.length)}
                onNext={() => setViewer((index) => ((index ?? 0) + 1) % tiles.length)}
                onBack={() => setViewer(null)}
              />
            ) : (
              <motion.ul
                key={filter ?? "all"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3"
              >
                {tiles.map((tile, index) => (
                  <li key={tile.key}>
                    <button
                      type="button"
                      onClick={() => setViewer(index)}
                      className="tap group block w-full overflow-hidden rounded-2xl border border-line bg-surface text-left"
                    >
                      <span className="relative block aspect-[4/3] overflow-hidden bg-paper-deep">
                        <MediaFrame tile={tile} className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                        {tile.kind === "video" ? (
                          <span className="absolute inset-0 grid place-items-center">
                            <span className="grid size-11 place-items-center rounded-full bg-ink/80 text-surface">
                              <Play className="ml-0.5 size-5" />
                            </span>
                          </span>
                        ) : null}
                        {tile.placeholder ? (
                          <span className="absolute top-2 left-2 rounded-full bg-paper/90 px-2 py-1 text-xs tracking-widest text-ink uppercase">
                            Mostră
                          </span>
                        ) : null}
                      </span>
                      {filter == null ? (
                        <span className="block truncate px-3 py-2 text-sm text-ink">{tile.itemName}</span>
                      ) : (
                        <span className="block px-3 py-2 text-sm text-ink-soft">
                          {tile.kind === "video" ? "Film" : "Poză"} {index + 1}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

function FilterChip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onClick}
      className={`tap shrink-0 rounded-full px-3 py-2 text-sm whitespace-nowrap ${
        selected ? "bg-ink text-paper" : "border border-line bg-surface text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Viewer({
  tile,
  onPrev,
  onNext,
  onBack,
}: {
  tile: Tile;
  onPrev: () => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const startX = useRef<number | null>(null);
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="flex h-full min-h-0 flex-1 flex-col"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="tap text-sm font-medium text-magenta">
          Înapoi la grilă
        </button>
        <div className="flex gap-2">
          <button type="button" onClick={onPrev} className="tap rounded-full border border-line bg-surface px-3 py-2 text-sm text-ink">
            Înapoi
          </button>
          <button type="button" onClick={onNext} className="tap rounded-full bg-ink px-3 py-2 text-sm text-paper">
            Înainte
          </button>
        </div>
      </div>
      <div
        className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-ink"
        onPointerDown={(event) => {
          if (tile.kind === "video") return;
          startX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (startX.current == null || tile.kind === "video") return;
          const delta = event.clientX - startX.current;
          if (delta > 48) onPrev();
          else if (delta < -48) onNext();
          startX.current = null;
        }}
      >
        <MediaFrame tile={tile} framed />
      </div>
    </motion.div>
  );
}

function MediaFrame({
  tile,
  className,
  framed,
}: {
  tile: Pick<Tile, "src" | "kind" | "itemName">;
  className?: string;
  framed?: boolean;
}) {
  const frameClass = framed
    ? "absolute inset-0 h-full w-full object-contain"
    : ["absolute inset-0 h-full w-full object-cover", className].filter(Boolean).join(" ");

  if (tile.kind === "video") {
    return (
      <video
        key={tile.src}
        src={tile.src}
        controls={framed}
        autoPlay={framed}
        muted={!framed}
        playsInline
        preload="metadata"
        className={frameClass}
      />
    );
  }
  return (
    <img
      src={tile.src}
      alt={framed ? tile.itemName : ""}
      draggable={false}
      className={frameClass}
    />
  );
}

export function SubcategoryButton({
  service,
  item,
}: {
  service: Service;
  item: CatalogItem;
}) {
  return (
    <button
      type="button"
      onClick={() => useGalleryStore.getState().open(service.slug, item.slug)}
      className="tap flex w-full gap-4 rounded-3xl border border-line bg-paper p-3 text-left"
    >
      <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-paper-deep sm:size-28">
        <ItemCover
          serviceSlug={service.slug}
          itemSlug={item.slug}
          fallback={service.image}
          alt=""
          className="size-full object-cover"
        />
        <span className="absolute right-1.5 bottom-1.5 grid size-8 place-items-center rounded-full bg-ink text-surface">
          <Images className="size-4" />
        </span>
      </span>
      <span className="min-w-0 py-1">
        <span className="block font-display text-2xl leading-none text-ink">{item.name}</span>
        <span className="mt-2 block text-sm text-ink-soft">{item.body}</span>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-magenta">
          Deschide galeria
        </span>
      </span>
    </button>
  );
}
