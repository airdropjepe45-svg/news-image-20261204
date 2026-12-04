// Entry point for the news-image-20261204 entry.
// Copies the pre-rendered front-page image next to this file into the
// grader's output directory (MAKEFUN_OUTPUT_DIR, or /output by default).
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(here, "entry.png");

if (!existsSync(src)) {
  throw new Error(`entry.png not found next to main.ts (looked in ${here})`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
