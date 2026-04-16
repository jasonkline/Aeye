import path from "node:path";

export const CONFIG = {
  /** Capture interval in milliseconds */
  intervalMs: 2000,

  /** How long to keep history frames (milliseconds) */
  historyTtlMs: 30_000,

  /** Output JPEG quality (1-100) */
  jpegQuality: 75,

  /** Resize target — max dimensions (fits inside, preserves aspect ratio) */
  resizeWidth: 1280,
  resizeHeight: 800,

  /** Output directory */
  outputDir: path.resolve(process.cwd(), ".aeye"),
} as const;
