import { Monitor } from "node-screenshots";
import sharp from "sharp";
import { CONFIG } from "./config.js";

/**
 * Capture the primary monitor and return a resized JPEG buffer.
 */
export async function captureScreen(): Promise<Buffer> {
  const monitors = Monitor.all();
  const primary = monitors.find((m) => m.isPrimary()) ?? monitors[0];

  if (!primary) {
    throw new Error("No monitors found");
  }

  const image = await primary.captureImage();
  const rawBuffer = await image.toPng();

  const jpegBuffer = await sharp(rawBuffer)
    .resize(CONFIG.resizeWidth, CONFIG.resizeHeight, {
      fit: "inside",
      withoutEnlargement: true,
    })
    .jpeg({ quality: CONFIG.jpegQuality, mozjpeg: true })
    .toBuffer();

  return jpegBuffer;
}
