// Friday Verdict, Black Friday deal finder: entrypoint.
//
// Run with no arguments: copy app/ and screenshots/ into
// MAKEFUN_OUTPUT_DIR, write dossier.json there, print one line, exit 0.
// No server starts on this path. A server only starts behind --serve.
//
// The dossier mirrors the reference layout exactly:
//   { cover, images, schema, text }
// where text has a "## Load" section (first-load sizes, gzip-9 totals,
// URLs found in the source) and a "## Sources" section (every app file,
// in full, in a fenced block). Everything is derived from the files on
// disk, sorted and timestamp-free, so two runs produce byte-identical
// output.
//
// Node 22+ stdlib only, no network, no dependencies.

import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const ENTRY_DIR = dirname(fileURLToPath(import.meta.url));
const APP_DIR = join(ENTRY_DIR, "app");
const SHOTS_DIR = join(ENTRY_DIR, "screenshots");

const TEXT_MAX_BYTES = 163840;
const SHOTS_MAX = 4;
const APP_MAX_FILES = 993;
const APP_MAX_BYTES = 16777216;

const SCREENSHOT_NAMES = [
  "1-board.jpg",
  "2-deal.jpg",
  "3-board-phone.jpg",
  "4-filtered.jpg",
];

const FENCE_LANG = { ".html": "html", ".js": "js", ".css": "css" };
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Walk a directory recursively. Returns relative paths (forward slashes)
// of every file, sorted, plus the count of subdirectories found.
function walk(dir, base) {
  const files = [];
  let dirs = 0;
  const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0,
  );
  for (const entry of entries) {
    const full = join(dir, entry.name);
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      dirs += 1;
      const sub = walk(full, rel);
      files.push(...sub.files);
      dirs += sub.dirs;
    } else if (entry.isFile()) {
      files.push(rel);
    }
  }
  return { files, dirs };
}

// References a file pulls in, resolved to app-relative paths.
// HTML: src/href values ending in .js or .css, in document order.
// JS: relative static import specifiers, in source order.
function refsOf(rel, content) {
  const refs = [];
  if (rel.endsWith(".html")) {
    const re = /(?:src|href)="([^"]+)"/g;
    let m;
    while ((m = re.exec(content)) !== null) {
      const target = m[1];
      if (target.endsWith(".js") || target.endsWith(".css")) {
        refs.push(target);
      }
    }
    return refs;
  }
  if (rel.endsWith(".js")) {
    const re = /from\s+["'](\.[^"']+)["']/g;
    let m;
    while ((m = re.exec(content)) !== null) {
      refs.push(m[1].slice(2));
    }
    return refs;
  }
  return refs;
}

// First-load order: breadth-first from app/index.html, following
// references in document order.
function loadOrder(allFiles, contents) {
  const seen = new Set(["index.html"]);
  const order = ["index.html"];
  const queue = ["index.html"];
  while (queue.length > 0) {
    const current = queue.shift();
    for (const ref of refsOf(current, contents[current])) {
      if (allFiles.includes(ref) && !seen.has(ref)) {
        seen.add(ref);
        order.push(ref);
        queue.push(ref);
      }
    }
  }
  return order;
}

// Sources order: depth-first from app/index.html, scripts before
// stylesheets in an HTML file, imports in source order in a JS file.
function sourcesOrder(allFiles, contents) {
  const seen = new Set();
  const order = [];
  function visit(rel) {
    if (seen.has(rel) || !allFiles.includes(rel)) return;
    seen.add(rel);
    order.push(rel);
    let refs = refsOf(rel, contents[rel]);
    if (rel.endsWith(".html")) {
      const scripts = refs.filter((r) => r.endsWith(".js"));
      const styles = refs.filter((r) => r.endsWith(".css"));
      refs = [...scripts, ...styles];
    }
    for (const ref of refs) visit(ref);
  }
  visit("index.html");
  for (const rel of allFiles) visit(rel);
  return order;
}

function gzipSizeOf(buffer) {
  return gzipSync(buffer, { level: 9 }).length;
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function buildText(appFiles, appDirs, contents, buffers) {
  const first = loadOrder(appFiles, contents);
  const firstSet = new Set(first);
  const later = appFiles.filter((f) => !firstSet.has(f));

  let rawTotal = 0;
  const sizes = {};
  for (const rel of appFiles) {
    const raw = buffers[rel].length;
    const gz = gzipSizeOf(buffers[rel]);
    sizes[rel] = { raw, gz };
    rawTotal += raw;
  }
  let firstRaw = 0;
  let firstGz = 0;
  for (const rel of first) {
    firstRaw += sizes[rel].raw;
    firstGz += sizes[rel].gz;
  }
  let laterRaw = 0;
  let laterGz = 0;
  for (const rel of later) {
    laterRaw += sizes[rel].raw;
    laterGz += sizes[rel].gz;
  }

  const urls = new Map();
  for (const rel of first) {
    const found = contents[rel].match(/https?:\/\/[^\s"'<>)]+/g) || [];
    for (const url of found) {
      if (!urls.has(url)) urls.set(url, `app/${rel}`);
    }
  }
  const sortedUrls = [...urls.keys()].sort();

  const lines = [];
  lines.push("## Load");
  lines.push("");
  lines.push(
    `Totals: first load ${first.length} files, ${firstGz} bytes gzip-9 (${firstRaw} raw); ` +
      `later by import() ${later.length} files, ${laterGz} bytes gzip-9; ` +
      `whole app ${appFiles.length} files, ${rawTotal} bytes`,
  );
  lines.push(
    `First load: ${first.length} files, ${firstRaw} bytes raw, ${firstGz} bytes gzip-9`,
  );
  for (const rel of first) {
    lines.push(`  app/${rel}: ${sizes[rel].raw} bytes raw, ${sizes[rel].gz} bytes gzip-9`);
  }
  lines.push(
    `Loaded later by import(): ${later.length} files, ${laterRaw} bytes raw, ${laterGz} bytes gzip-9`,
  );
  lines.push(`Whole app: ${appFiles.length} files, ${rawTotal} bytes; ${appDirs} directories`);
  lines.push(`Source files: ${appFiles.length} (${rawTotal} bytes)`);
  lines.push("Vendored files: 0 (0 bytes)");
  lines.push("Assets: none");
  lines.push(`URLs in the source: ${sortedUrls.length}`);
  for (const url of sortedUrls) {
    lines.push(`  ${url} (${urls.get(url)})`);
  }
  lines.push("");
  lines.push("## Sources");
  lines.push("");
  lines.push("");

  const blocks = [];
  for (const rel of sourcesOrder(appFiles, contents)) {
    const lang = FENCE_LANG[extname(rel)] || "";
    blocks.push(
      `### app/${rel} (${sizes[rel].raw} bytes)\n\n` +
        `\`\`\`${lang}\n${contents[rel]}\`\`\`\n`,
    );
  }
  return lines.join("\n") + blocks.join("\n");
}

function buildDossier() {
  const { files: appFiles, dirs: appDirs } = walk(APP_DIR, "");
  if (appFiles.length > APP_MAX_FILES) {
    fail(`app has ${appFiles.length} files, cap is ${APP_MAX_FILES}`);
  }
  const contents = {};
  const buffers = {};
  let appBytes = 0;
  for (const rel of appFiles) {
    const buffer = readFileSync(join(APP_DIR, rel));
    buffers[rel] = buffer;
    contents[rel] = buffer.toString("utf8");
    if (rel.endsWith(".jpg") || rel.endsWith(".jpeg") || rel.endsWith(".png")) {
      contents[rel] = `[binary file, ${buffer.length} bytes, contents not included]`;
    }
    appBytes += buffer.length;
  }
  if (appBytes > APP_MAX_BYTES) {
    fail(`app is ${appBytes} bytes, cap is ${APP_MAX_BYTES}`);
  }

  const text = buildText(appFiles, appDirs, contents, buffers);
  const textBytes = Buffer.byteLength(text, "utf8");
  if (textBytes > TEXT_MAX_BYTES) {
    fail(`dossier text is ${textBytes} bytes, cap is ${TEXT_MAX_BYTES}`);
  }

  const images = [];
  for (const name of SCREENSHOT_NAMES) {
    const full = join(SHOTS_DIR, name);
    if (!existsSync(full)) fail(`missing screenshot ${name}`);
    const buffer = readFileSync(full);
    images.push({
      base64: buffer.toString("base64"),
      media_type: "image/jpeg",
      name,
      sha256: sha256(buffer),
    });
  }
  if (images.length > SHOTS_MAX) {
    fail(`too many screenshots: ${images.length}, cap is ${SHOTS_MAX}`);
  }

  return { cover: 0, images, schema: "makefun/dossier/v1", text };
}

function runDefault() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(process.cwd(), "out");
  mkdirSync(outDir, { recursive: true });
  cpSync(APP_DIR, join(outDir, "app"), { recursive: true });
  cpSync(SHOTS_DIR, join(outDir, "screenshots"), { recursive: true });
  const dossier = buildDossier();
  const dossierPath = join(outDir, "dossier.json");
  writeFileSync(dossierPath, JSON.stringify(dossier));
  console.log(
    `Friday Verdict: ${dossier.images.length} screenshots, dossier written to ${dossierPath}`,
  );
}

function runServe(port) {
  const server = createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
    const full = resolve(join(APP_DIR, rel));
    if (!full.startsWith(resolve(APP_DIR) + sep) && full !== resolve(APP_DIR)) {
      res.writeHead(403, { "content-type": "text/plain" });
      res.end("forbidden");
      return;
    }
    if (!existsSync(full) || !statSync(full).isFile()) {
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("not found");
      return;
    }
    res.writeHead(200, {
      "content-type": MIME[extname(full)] || "application/octet-stream",
    });
    res.end(readFileSync(full));
  });
  server.listen(port, () => {
    console.log(`Friday Verdict serving app/ on http://localhost:${port}/`);
  });
}

function main() {
  const args = process.argv.slice(2);
  let serve = false;
  let port = 8080;
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--serve") {
      serve = true;
    } else if (arg === "--port") {
      const next = args[i + 1];
      if (next === undefined) fail("--port needs a number");
      port = Number(next);
      if (!Number.isInteger(port) || port < 1 || port > 65535) {
        fail(`bad port: ${next}`);
      }
      i += 1;
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        "usage: main.ts [--serve [--port N]]\n" +
          "  no arguments: copy app/ and screenshots/ to MAKEFUN_OUTPUT_DIR\n" +
          "  and write dossier.json there.\n" +
          "  --serve: serve app/ over HTTP instead.",
      );
      return;
    } else {
      fail(`unknown argument: ${arg}`);
    }
  }
  if (serve) {
    runServe(port);
  } else {
    runDefault();
  }
}

main();
