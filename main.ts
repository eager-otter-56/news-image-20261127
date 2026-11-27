// main.ts — entrypoint for "The World in One Page — 27 November 2026".
//
// The poster is pre-rendered and shipped beside this file as entry.png.
// At grade time the harness gives us an output directory (MAKEFUN_OUTPUT_DIR,
// or /output by default); our whole job is to place the image there,
// byte for byte, every run.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The output directory normally exists, but create it if it does not,
// so a bare environment cannot fail the copy.
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
