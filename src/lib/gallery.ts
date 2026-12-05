import { create } from "zustand";
import raw from "@/generated/gallery-manifest.json";

export type MediaKind = "image" | "video";

export type GalleryAsset = {
  src: string;
  file: string;
  kind: MediaKind;
  placeholder: boolean;
};

export type GalleryTarget = {
  serviceSlug: string;
  itemSlug: string | null;
};

type GalleryState = {
  target: GalleryTarget | null;
  open: (serviceSlug: string, itemSlug?: string | null) => void;
  close: () => void;
};

const manifest = raw as Record<string, GalleryAsset[]>;

export function assetsOf(serviceSlug: string, itemSlug: string): GalleryAsset[] {
  return manifest[`${serviceSlug}/${itemSlug}`] ?? [];
}

/** Real files win. Samples (names starting with _) show only while the folder is empty. */
export function presentable(assets: GalleryAsset[]): GalleryAsset[] {
  const real = assets.filter((asset) => !asset.placeholder);
  return real.length > 0 ? real : assets;
}

export function coverFor(
  serviceSlug: string,
  itemSlug: string,
  fallback: string,
): { src: string; kind: MediaKind } {
  const visible = presentable(assetsOf(serviceSlug, itemSlug));
  const images = visible.filter((asset) => asset.kind === "image");
  const cover = images.find((asset) => /^coperta\./i.test(asset.file)) ?? images[0];
  if (cover) return { src: cover.src, kind: "image" };
  const video = visible.find((asset) => asset.kind === "video");
  if (video) return { src: video.src, kind: "video" };
  return { src: fallback, kind: "image" };
}

export const useGalleryStore = create<GalleryState>((set) => ({
  target: null,
  open: (serviceSlug, itemSlug = null) => set({ target: { serviceSlug, itemSlug } }),
  close: () => set({ target: null }),
}));

export function openWork(serviceSlug: string, itemSlug?: string | null) {
  useGalleryStore.getState().open(serviceSlug, itemSlug ?? null);
}
