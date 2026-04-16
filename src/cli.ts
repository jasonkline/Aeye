import { CONFIG } from "./config.js";
import { captureScreen } from "./capture.js";
import { initDirs, writeLatest, writeHistory, pruneHistory } from "./buffer.js";

let frameCount = 0;
let running = true;

function log(msg: string): void {
  const ts = new Date().toLocaleTimeString();
  console.log(`[AEye ${ts}] ${msg}`);
}

async function tick(): Promise<void> {
  try {
    const buffer = await captureScreen();
    frameCount++;

    await writeLatest(buffer);
    await writeHistory(buffer);
    await pruneHistory();

    log(`Frame ${frameCount} captured (${(buffer.length / 1024).toFixed(0)}KB)`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    log(`Error: ${message}`);
  }
}

async function loop(): Promise<void> {
  while (running) {
    const start = Date.now();
    await tick();
    const elapsed = Date.now() - start;
    const wait = Math.max(0, CONFIG.intervalMs - elapsed);
    await new Promise((r) => setTimeout(r, wait));
  }
}

async function main(): Promise<void> {
  log("Starting AEye screen capture daemon");
  log(`  Interval: ${CONFIG.intervalMs}ms`);
  log(`  History TTL: ${CONFIG.historyTtlMs / 1000}s`);
  log(`  Output: ${CONFIG.outputDir}`);
  log(`  Resolution: ${CONFIG.resizeWidth}x${CONFIG.resizeHeight} @ JPEG q${CONFIG.jpegQuality}`);
  log("");

  await initDirs();

  const shutdown = () => {
    if (!running) return;
    running = false;
    log(`Shutting down — captured ${frameCount} frames`);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);

  log("Daemon running. Press Ctrl+C to stop.\n");

  await loop();
}

main();
