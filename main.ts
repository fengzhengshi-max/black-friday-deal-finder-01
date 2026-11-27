// Deal or Dud? — Black Friday 2026 Truth Check.
// Entry program (Node 22, standard library only). The site is the static
// files in app/ beside this file: index.html opens in a browser, its deals
// live in app/deals.js, and nothing it runs, styles or shows loads over the
// network. This program hands the entry in: it copies app/ and screenshots/
// into the output directory and writes /output/dossier.json, the summary the
// judge reads (screenshots, first-load files and bytes, and the source),
// built with the vendored make.fun library. Leave
// vendor/makefun-frontend.ts exactly as the kit shipped it: the scorer
// rebuilds the dossier with its own copy and compares the two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally for a look: `node serve.ts`, then open
// http://localhost:8080.
//
// Before anything is copied, the program checks the entry against the caps
// the scorer enforces, so a bad hand-in fails here with a plain message
// instead of at the gate: 3 or 4 screenshots, each a PNG or JPEG under
// 256 KiB, the first by name the cover; app/ at most 993 files and
// directories and 16 MiB in all; app/index.html present and under 1 MiB.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const MAX_SHOTS = 4;
const MAX_SHOT_BYTES = 262144;
const MAX_APP_FILES = 993;
const MAX_APP_BYTES = 16777216;
const MAX_INDEX_BYTES = 1048576;

function fail(message) {
  throw new Error(`hand-in refused: ${message}`);
}

function walk(dir) {
  // Returns every entry under dir as { path, size, isDir }.
  const found = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    found.push({ path: p, size: st.size, isDir: st.isDirectory() });
    if (st.isDirectory()) found.push(...walk(p));
  }
  return found;
}

function checkEntry(appDir, shotsDir) {
  const index = join(appDir, "index.html");
  if (!existsSync(index)) fail("app/index.html is missing");
  if (statSync(index).size > MAX_INDEX_BYTES) fail("app/index.html is over 1 MiB");

  const appEntries = walk(appDir);
  const appFiles = appEntries.filter((e) => !e.isDir);
  if (appEntries.length > MAX_APP_FILES) fail(`app/ has ${appEntries.length} entries, over the 993 cap`);
  const appBytes = appFiles.reduce((sum, f) => sum + f.size, 0);
  if (appBytes > MAX_APP_BYTES) fail(`app/ is ${appBytes} bytes, over the 16 MiB cap`);

  if (!existsSync(shotsDir)) fail("screenshots/ is missing — the entry needs 3 or 4");
  const shots = readdirSync(shotsDir)
    .filter((n) => !statSync(join(shotsDir, n)).isDirectory())
    .sort();
  if (shots.length < 3 || shots.length > MAX_SHOTS) {
    fail(`screenshots/ holds ${shots.length} files, need 3 or 4`);
  }
  for (const name of shots) {
    const ext = extname(name).toLowerCase();
    if (ext !== ".png" && ext !== ".jpg" && ext !== ".jpeg") {
      fail(`screenshots/${name} is not a PNG or JPEG`);
    }
    const size = statSync(join(shotsDir, name)).size;
    if (size > MAX_SHOT_BYTES) fail(`screenshots/${name} is ${size} bytes, over 256 KiB`);
  }
  return { appFiles: appFiles.length, appBytes, shots };
}

function main() {
  const appDir = join(here, "app");
  const shotsDir = join(here, "screenshots");
  const checked = checkEntry(appDir, shotsDir);

  mkdirSync(outDir, { recursive: true });
  cpSync(appDir, join(outDir, "app"), { recursive: true });
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

  // The scorer's own caps (reference/gate.json): only text_max_bytes shapes
  // the bytes; the others refuse an entry the scorer would refuse. The
  // checks above already enforce the same limits, so buildDossier here
  // should never be the first thing to complain.
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: MAX_SHOTS, max_bytes: MAX_SHOT_BYTES },
    app_max_files: MAX_APP_FILES,
    app_max_bytes: MAX_APP_BYTES,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);

  const shotBytes = checked.shots.reduce((sum, n) => sum + statSync(join(outDir, "screenshots", n)).size, 0);
  console.log(
    `handed in ${checked.appFiles} app files (${checked.appBytes} bytes) and ` +
    `${checked.shots.length} screenshots (${shotBytes} bytes) to ${outDir}; ` +
    `cover: ${checked.shots[0]}`,
  );
}

main();
