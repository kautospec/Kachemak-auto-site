import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imagesDir = path.join(root, "public/images");

const WIDTHS_BY_FILE = {
  "f150-snow-led.jpg": [480, 800, 1200, 1500],
  "f150-beam-comparison.jpg": [480, 800, 1200],
  "lucas-bulb-housing.jpg": [480, 800, 1200],
  "lucas-bulb-workbench.jpg": [480, 800, 1200],
  "arctic-start-lineup.png": [480, 800, 1200],
  "aftermarket-lighting-lineup.png": [480, 800, 1200],
  "led-headlight-lineup-card.png": [480, 800, 1200],
  "car-audio-lineup-card.png": [480, 800, 1200],
  "truck-accessories-lineup-card.png": [480, 800, 1200],
  "rust-prevention-lineup-card.png": [480, 800, 1200],
  "morimoto-4banger-pod.jpg": [480, 800, 1200, 1500],
};

const QUALITY_BY_FILE = {
  "f150-snow-led.jpg": 76,
  "f150-beam-comparison.jpg": 58,
  "lucas-bulb-housing.jpg": 62,
  "lucas-bulb-workbench.jpg": 55,
  "arctic-start-lineup.png": 82,
  "aftermarket-lighting-lineup.png": 82,
  "led-headlight-lineup-card.png": 82,
  "car-audio-lineup-card.png": 82,
  "truck-accessories-lineup-card.png": 82,
  "rust-prevention-lineup-card.png": 82,
  "morimoto-4banger-pod.jpg": 72,
};

const files = (await readdir(imagesDir)).filter((name) => /\.(jpe?g|png)$/i.test(name));

for (const file of files) {
  const input = path.join(imagesDir, file);
  const stem = file.replace(/\.(jpe?g|png)$/i, "");
  const image = sharp(input);
  const meta = await image.metadata();
  const widths = WIDTHS_BY_FILE[file] ?? defaultWidths(meta.width ?? 1200);
  const quality = QUALITY_BY_FILE[file] ?? (file.endsWith(".png") ? 82 : 58);
  const isGraphic = file.endsWith(".png");

  for (const width of widths) {
    const output = path.join(imagesDir, `${stem}-${width}.webp`);
    await sharp(input)
      .rotate()
      .resize({
        width,
        withoutEnlargement: true,
        kernel: isGraphic ? sharp.kernel.lanczos3 : sharp.kernel.lanczos3,
      })
      .webp({
        quality,
        effort: 6,
        smartSubsample: !isGraphic,
      })
      .toFile(output);

    const { size } = await sharp(output).metadata().then(async () => {
      const { stat } = await import("node:fs/promises");
      return stat(output);
    });
    console.log(`${path.basename(output)}  ${(size / 1024).toFixed(1)} KB  q=${quality}`);
  }
}

function defaultWidths(intrinsicWidth) {
  return [480, 800, 1200, 1500].filter((width) => width <= intrinsicWidth || width === 480);
}
