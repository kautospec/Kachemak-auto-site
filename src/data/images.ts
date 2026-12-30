export type ImageAsset = {
  src: string;
  stem: string;
  width: number;
  height: number;
  widths: number[];
};

export const TILE_IMAGE_VERSION = "20261227";

const TILE_IMAGE_VERSIONS: Record<string, string> = {
  "/images/arctic-start-lineup.png": "20261227b",
  "/images/aftermarket-lighting-lineup.png": TILE_IMAGE_VERSION,
  "/images/led-headlight-lineup-card.png": "20261228",
  "/images/car-audio-lineup-card.png": "20261227b",
  "/images/truck-accessories-lineup-card.png": TILE_IMAGE_VERSION,
  "/images/rust-prevention-lineup-card.png": "20261228e",
};

export function versionedImageUrl(url: string, assetSrc: string): string {
  const version = TILE_IMAGE_VERSIONS[assetSrc];
  if (!version) return url;
  return `${url}?v=${version}`;
}

export const imageAssets: Record<string, ImageAsset> = {
  "/images/f150-snow-led.jpg": {
    src: "/images/f150-snow-led.jpg",
    stem: "/images/f150-snow-led",
    width: 1500,
    height: 2000,
    widths: [480, 800, 1200, 1500],
  },
  "/images/f150-beam-comparison.jpg": {
    src: "/images/f150-beam-comparison.jpg",
    stem: "/images/f150-beam-comparison",
    width: 1500,
    height: 2000,
    widths: [480, 800, 1200],
  },
  "/images/bay-headlight-alignment.jpg": {
    src: "/images/bay-headlight-alignment.jpg",
    stem: "/images/bay-headlight-alignment",
    width: 1500,
    height: 2000,
    widths: [480, 800, 1200],
  },
  "/images/kyler-mahoney-owner.jpg": {
    src: "/images/kyler-mahoney-owner.jpg",
    stem: "/images/kyler-mahoney-owner",
    width: 1500,
    height: 960,
    widths: [480, 800, 1200],
  },
  "/images/silverado-remote-start-install.jpg": {
    src: "/images/silverado-remote-start-install.jpg",
    stem: "/images/silverado-remote-start-install",
    width: 1500,
    height: 2000,
    widths: [480, 800, 1200],
  },
  "/images/renegade-light-bar.jpg": {
    src: "/images/renegade-light-bar.jpg",
    stem: "/images/renegade-light-bar",
    width: 1500,
    height: 2000,
    widths: [480, 800, 1200],
  },
  "/images/f150-snow-night.jpg": {
    src: "/images/f150-snow-night.jpg",
    stem: "/images/f150-snow-night",
    width: 1500,
    height: 975,
    widths: [480, 800, 1200],
  },
  "/images/lucas-bulb-housing.jpg": {
    src: "/images/lucas-bulb-housing.jpg",
    stem: "/images/lucas-bulb-housing",
    width: 1500,
    height: 2000,
    widths: [480, 800, 1200],
  },
  "/images/lucas-bulb-workbench.jpg": {
    src: "/images/lucas-bulb-workbench.jpg",
    stem: "/images/lucas-bulb-workbench",
    width: 1500,
    height: 2000,
    widths: [480, 800, 1200],
  },
  "/images/arctic-start-lineup.png": {
    src: "/images/arctic-start-lineup.png",
    stem: "/images/arctic-start-lineup",
    width: 1200,
    height: 900,
    widths: [480, 800, 1200],
  },
  "/images/aftermarket-lighting-lineup.png": {
    src: "/images/aftermarket-lighting-lineup.png",
    stem: "/images/aftermarket-lighting-lineup",
    width: 1200,
    height: 900,
    widths: [480, 800, 1200],
  },
  "/images/led-headlight-lineup-card.png": {
    src: "/images/led-headlight-lineup-card.png",
    stem: "/images/led-headlight-lineup-card",
    width: 1200,
    height: 900,
    widths: [480, 800, 1200],
  },
  "/images/car-audio-lineup-card.png": {
    src: "/images/car-audio-lineup-card.png",
    stem: "/images/car-audio-lineup-card",
    width: 1200,
    height: 900,
    widths: [480, 800, 1200],
  },
  "/images/truck-accessories-lineup-card.png": {
    src: "/images/truck-accessories-lineup-card.png",
    stem: "/images/truck-accessories-lineup-card",
    width: 1200,
    height: 900,
    widths: [480, 800, 1200],
  },
  "/images/rust-prevention-lineup-card.png": {
    src: "/images/rust-prevention-lineup-card.png",
    stem: "/images/rust-prevention-lineup-card",
    width: 1200,
    height: 900,
    widths: [480, 800, 1200],
  },
  "/images/morimoto-4banger-pod.jpg": {
    src: "/images/morimoto-4banger-pod.jpg",
    stem: "/images/morimoto-4banger-pod",
    width: 1500,
    height: 1000,
    widths: [480, 800, 1200, 1500],
  },
};

export function imageAssetFor(src: string): ImageAsset {
  const asset = imageAssets[src];
  if (!asset) {
    throw new Error(`No responsive image asset registered for ${src}`);
  }
  return asset;
}

export function webpSrcSet(asset: ImageAsset): string {
  return asset.widths
    .map((width) => `${versionedImageUrl(`${asset.stem}-${width}.webp`, asset.src)} ${width}w`)
    .join(", ");
}

export const heroImage = imageAssets["/images/f150-snow-led.jpg"];
export const heroWebpSrcSet = webpSrcSet(heroImage);
