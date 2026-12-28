export const MAX_QUOTE_PHOTOS = 3;
export const QUOTE_PHOTO_MAX_EDGE = 1400;
export const QUOTE_PHOTO_JPEG_QUALITY = 0.78;

export type QuotePhoto = {
  id: string;
  filename: string;
  previewUrl: string;
  data: string;
  type: "image/jpeg";
};

export async function compressQuotePhoto(file: File): Promise<QuotePhoto> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose image files only.");
  }

  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, QUOTE_PHOTO_MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Could not prepare that photo.");
    }
    context.drawImage(bitmap, 0, 0, width, height);
    const blob = await canvasToJpeg(canvas);
    const data = await blobToBase64(blob);
    return {
      id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`,
      filename: jpegFilename(file.name),
      previewUrl: URL.createObjectURL(blob),
      data,
      type: "image/jpeg",
    };
  } finally {
    bitmap.close();
  }
}

function canvasToJpeg(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Could not compress that photo."));
          return;
        }
        resolve(blob);
      },
      "image/jpeg",
      QUOTE_PHOTO_JPEG_QUALITY,
    );
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(new Error("Could not read that photo."));
    reader.readAsDataURL(blob);
  });
}

function jpegFilename(name: string): string {
  const base = name.replace(/\.[^.]+$/, "").replace(/[^\w.-]+/g, "-").replace(/^-+|-+$/g, "");
  return `${base || "photo"}.jpg`;
}
