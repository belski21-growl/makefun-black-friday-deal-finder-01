// Friday Verdict entry point (Node 22, standard library only).
// Copies app/ and screenshots/ into the output directory, then builds
// dossier.json from the copied tree with the frontend dossier library.
// Run with no arguments: `node main.ts`. The output directory defaults to
// /output and can be overridden with MAKEFUN_OUTPUT_DIR.
import { cpSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ROOT = new URL(".", import.meta.url).pathname;

function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    total += statSync(full).isDirectory() ? countFiles(full) : 1;
  }
  return total;
}

mkdirSync(OUT_DIR, { recursive: true });
cpSync(join(ROOT, "app"), join(OUT_DIR, "app"), { recursive: true });
cpSync(join(ROOT, "screenshots"), join(OUT_DIR, "screenshots"), { recursive: true });

const appFiles = countFiles(join(OUT_DIR, "app"));
const shots = readdirSync(join(OUT_DIR, "screenshots")).filter((f) => /\.(png|jpe?g)$/i.test(f));
const dossier = buildDossier(OUT_DIR, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(OUT_DIR, "dossier.json"), dossier);

console.log(
  `friday-verdict: copied ${appFiles} app files + ${shots.length} screenshots to ${OUT_DIR}, dossier.json written (${Buffer.byteLength(dossier, "utf8")} bytes)`
);
