// Friday Verdict — the hand-in program (Node 22, standard library only).
//
// This is the program the grader runs: it takes the site in this
// repository (app/ plus screenshots/) and hands it over as the entry,
// writing /output/dossier.json with the make.fun library so the judge
// can read the site from the dossier alone. It runs twice in the
// grader and must write the same bytes both times, so it does nothing
// time- or order-dependent: plain copies, then one dossier build.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// vendor/makefun-frontend.ts is the kit's own library, left exactly as
// the kit shipped it: the scorer rebuilds the dossier with its own
// copy and compares the two byte for byte.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const shotsDir = join(repoRoot, "screenshots");

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function checkShots() {
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((n) => !n.startsWith(".")).sort()
    : [];
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`screenshots/ must hold 3 or 4 images, found ${shots.length}`);
  }
  return shots;
}

const shotNames = checkShots();
copyTree(join(repoRoot, "app"), join(outDir, "app"));
copyTree(shotsDir, join(outDir, "screenshots"));

// The scorer's own caps from the competition's gate: only
// text_max_bytes shapes the bytes, the rest are the gate's refusals.
// Passing the same caps keeps this dossier byte for byte what the
// scorer rebuilds from the same files.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`Friday Verdict: ${shotNames.length} screenshots, dossier written to ${join(outDir, "dossier.json")}`);
