// The World in One Page — 27 November 2026 (make.fun news-image-20261127)
// The entry image (entry.png, a high-contrast broadsheet front page summing up
// Friday 27 November 2026) is rendered ahead of time from poster.html and
// bundled next to this file. At run time we simply copy it to the output
// directory the harness designates, byte for byte.
import { copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

copyFileSync(src, dst);
console.log(`entry.png copied to ${dst}`);
