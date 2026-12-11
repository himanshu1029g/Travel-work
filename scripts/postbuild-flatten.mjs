// Runs automatically after `npm run build` (npm "postbuild" hook).
//
// Next.js 16 static export writes client-navigation prefetch payloads as nested folders,
// e.g. out/book/__next.book/__PAGE__.txt, but the browser requests the dotted name
// /book/__next.book.__PAGE__.txt. On a plain static host (Hostinger/Apache) that is a 404.
// This script writes a dotted copy next to every nested payload so both names work.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = join(process.cwd(), "out");
let count = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name === "_next") continue;
    if (name.startsWith("__next.")) flatten(dir, full);
    else walk(full);
  }
}

function flatten(pageDir, segDir) {
  for (const name of readdirSync(segDir)) {
    const full = join(segDir, name);
    if (statSync(full).isDirectory()) flatten(pageDir, full);
    else if (name.endsWith(".txt")) {
      const dotted = relative(pageDir, full).split(sep).join(".");
      copyFileSync(full, join(pageDir, dotted));
      count++;
    }
  }
}

walk(out);
console.log(`postbuild: wrote ${count} flattened prefetch payload(s)`);
