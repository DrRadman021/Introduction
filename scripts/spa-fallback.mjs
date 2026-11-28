/**
 * GitHub Pages (and any static host without rewrite rules) needs a 404.html
 * that boots the SPA, otherwise deep links like /works/nightshift 404.
 */
import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(here, "../dist");
const index = resolve(dist, "index.html");
const fallback = resolve(dist, "404.html");

if (!existsSync(index)) {
  console.error("dist/index.html is missing; run vite build first.");
  process.exit(1);
}

copyFileSync(index, fallback);
writeFileSync(resolve(dist, ".nojekyll"), "");

console.log("copied dist/index.html -> dist/404.html and wrote .nojekyll");
