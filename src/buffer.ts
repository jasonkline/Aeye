import fs from "node:fs/promises";
import path from "node:path";
import { CONFIG } from "./config.js";

const historyDir = path.join(CONFIG.outputDir, "history");
const latestPath = path.join(CONFIG.outputDir, "latest.jpg");

/**
 * Ensure the output directories exist.
 */
export async function initDirs(): Promise<void> {
  await fs.mkdir(historyDir, { recursive: true });
}

/**
 * Write the latest frame. Always overwrites.
 */
export async function writeLatest(buffer: Buffer): Promise<void> {
  await fs.writeFile(latestPath, buffer);
}

/**
 * Write a frame to the history directory with a timestamp filename.
 */
export async function writeHistory(buffer: Buffer): Promise<string> {
  const filename = `${Date.now()}.jpg`;
  const filepath = path.join(historyDir, filename);
  await fs.writeFile(filepath, buffer);
  return filepath;
}

/**
 * Remove history files older than the configured TTL.
 */
export async function pruneHistory(): Promise<number> {
  const cutoff = Date.now() - CONFIG.historyTtlMs;
  const files = await fs.readdir(historyDir);
  let pruned = 0;

  for (const file of files) {
    if (!file.endsWith(".jpg")) continue;
    const timestamp = parseInt(file.slice(0, -4), 10);
    if (!isNaN(timestamp) && timestamp < cutoff) {
      await fs.unlink(path.join(historyDir, file));
      pruned++;
    }
  }

  return pruned;
}
