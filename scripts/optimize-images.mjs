import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imagesDir = path.join(root, "public/images");
const manifestPath = path.join(root, "scripts/optimize-images.manifest.json");
const force = process.argv.includes("--force");

const WIDTHS_BY_FILE = {
  "f150-snow-led.jpg": [480, 800, 1200, 1500],
  "f150-beam-comparison.jpg": [480, 800, 1200],
  "bay-headlight-alignment.jpg": [480, 800, 1200],
  "kyler-mahoney-owner.jpg": [480, 800, 1200],
  "silverado-remote-start-install.jpg": [480, 800, 1200],
  "lucas-bulb-housing.jpg": [480, 800, 1200],
  "lucas-bulb-workbench.jpg": [480, 800, 1200],
  "arctic-start-lineup.png": [480, 800, 1200],
  "aftermarket-lighting-lineup.png": [480, 800, 1200],
  "led-headlight-lineup-card.png": [480, 800, 1200],
  "car-audio-lineup-card.png": [480, 800, 1200],
  "truck-accessories-lineup-card.png": [480, 800, 1200],
  "rust-prevention-lineup-card.png": [480, 800, 1200],
  "morimoto-4banger-pod.jpg": [480, 800, 1200, 1500],
  "harness-bench-1.jpg": [480, 800, 1200],
  "harness-bench-2.jpg": [480, 800, 1200],
  "harness-bench-3.jpg": [480, 800, 1200],
  "harness-bench-4.jpg": [480, 800, 1200],
  "harness-bench-5.jpg": [480, 800, 1200],
  "harness-in-cab.jpg": [480, 800, 1200],
  "cmx-blade-al-mounted.jpg": [480, 800, 1200],
  "arctic-start-hood-decal.jpg": [480, 800, 1200],
  "rollup-tonneau.jpg": [480, 800, 1200, 1600],
  "trifold-tonneau.jpg": [480, 800, 1200, 1600],
  "hard-folding-tonneau.jpg": [480, 800, 1200],
  "bed-liner.jpg": [480, 800, 1200, 1600],
  "step-bars.jpg": [480, 800, 1200, 1600],
  "mud-flaps.jpg": [480, 800, 1200],
  "truck-rack.jpg": [480, 800, 1200],
  "running-boards.jpg": [480, 800, 1200, 1600],
};

const QUALITY_BY_FILE = {
  "f150-snow-led.jpg": 76,
  "f150-beam-comparison.jpg": 58,
  "bay-headlight-alignment.jpg": 72,
  "kyler-mahoney-owner.jpg": 74,
  "silverado-remote-start-install.jpg": 74,
  "lucas-bulb-housing.jpg": 62,
  "lucas-bulb-workbench.jpg": 55,
  "arctic-start-lineup.png": 82,
  "aftermarket-lighting-lineup.png": 82,
  "led-headlight-lineup-card.png": 82,
  "car-audio-lineup-card.png": 82,
  "truck-accessories-lineup-card.png": 82,
  "rust-prevention-lineup-card.png": 82,
  "morimoto-4banger-pod.jpg": 72,
  "harness-bench-1.jpg": 72,
  "harness-bench-2.jpg": 72,
  "harness-bench-3.jpg": 72,
  "harness-bench-4.jpg": 72,
  "harness-bench-5.jpg": 72,
  "harness-in-cab.jpg": 72,
  "cmx-blade-al-mounted.jpg": 72,
  "arctic-start-hood-decal.jpg": 72,
  "rollup-tonneau.jpg": 74,
  "trifold-tonneau.jpg": 74,
  "hard-folding-tonneau.jpg": 74,
  "bed-liner.jpg": 74,
  "step-bars.jpg": 74,
  "mud-flaps.jpg": 74,
  "truck-rack.jpg": 74,
  "running-boards.jpg": 74,
};

const ENCODER = {
  effort: 6,
};

const files = (await readdir(imagesDir))
  .filter((name) => /\.(jpe?g|png)$/i.test(name))
  .sort();

const previousManifest = await readManifest();
const nextManifest = {
  version: 1,
  encoder: ENCODER,
  sources: {},
};

let generated = 0;
let skipped = 0;

for (const file of files) {
  const input = path.join(imagesDir, file);
  const stem = file.replace(/\.(jpe?g|png)$/i, "");
  const sourceBytes = await readFile(input);
  const sourceHash = sha256(sourceBytes);
  const meta = await sharp(sourceBytes).metadata();
  const widths = WIDTHS_BY_FILE[file] ?? defaultWidths(meta.width ?? 1200);
  const quality = QUALITY_BY_FILE[file] ?? (file.toLowerCase().endsWith(".png") ? 82 : 58);
  const isGraphic = file.toLowerCase().endsWith(".png");
  const outputs = widths.map((width) => `${stem}-${width}.webp`);
  const previous = previousManifest.sources?.[file];
  const outputsPresent = await allExist(outputs);
  const settingsMatch =
    Boolean(previous) &&
    previous.sha256 === sourceHash &&
    previous.quality === quality &&
    sameWidths(previous.widths, widths) &&
    sameEncoder(previousManifest.encoder, ENCODER);
  const canAdoptExisting = !previous && outputsPresent;

  nextManifest.sources[file] = {
    sha256: sourceHash,
    quality,
    widths,
    outputs,
  };

  if (!force && outputsPresent && (settingsMatch || canAdoptExisting)) {
    skipped += 1;
    if (canAdoptExisting) {
      console.log(`adopted existing WebP variants for ${file}`);
    }
    continue;
  }

  for (const width of widths) {
    const outputName = `${stem}-${width}.webp`;
    const output = path.join(imagesDir, outputName);
    const buffer = await sharp(sourceBytes)
      .rotate()
      .resize({
        width,
        withoutEnlargement: true,
        kernel: sharp.kernel.lanczos3,
      })
      .webp({
        quality,
        effort: ENCODER.effort,
        smartSubsample: !isGraphic,
      })
      .toBuffer();

    const wrote = await writeIfChanged(output, buffer);
    generated += 1;
    console.log(
      `${outputName}  ${(buffer.length / 1024).toFixed(1)} KB  q=${quality}  ${wrote ? "wrote" : "unchanged"}`,
    );
  }
}

if (skipped > 0 && generated === 0) {
  console.log(`optimize-images: ${skipped} source image(s) already up to date`);
} else {
  console.log(
    `optimize-images: generated ${generated} WebP file(s), skipped ${skipped} source image(s)`,
  );
}

if (await writeManifestIfChanged(nextManifest)) {
  console.log(`updated ${path.relative(root, manifestPath)}`);
}

function defaultWidths(intrinsicWidth) {
  return [480, 800, 1200, 1500].filter((width) => width <= intrinsicWidth || width === 480);
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function sameWidths(left, right) {
  return Array.isArray(left) && left.length === right.length && left.every((width, i) => width === right[i]);
}

function sameEncoder(left, right) {
  return Boolean(left) && left.effort === right.effort;
}

async function allExist(names) {
  for (const name of names) {
    try {
      await readFile(path.join(imagesDir, name));
    } catch {
      return false;
    }
  }
  return true;
}

async function writeIfChanged(filePath, buffer) {
  try {
    const existing = await readFile(filePath);
    if (existing.equals(buffer)) {
      return false;
    }
  } catch {
    // Missing output; write a new file.
  }
  await writeFile(filePath, buffer);
  return true;
}

async function readManifest() {
  try {
    return JSON.parse(await readFile(manifestPath, "utf8"));
  } catch {
    return { version: 1, encoder: ENCODER, sources: {} };
  }
}

async function writeManifestIfChanged(manifest) {
  const serialized = `${JSON.stringify(manifest, null, 2)}\n`;
  try {
    const existing = await readFile(manifestPath, "utf8");
    if (existing === serialized) {
      return false;
    }
  } catch {
    // Manifest does not exist yet.
  }
  await writeFile(manifestPath, serialized);
  return true;
}
