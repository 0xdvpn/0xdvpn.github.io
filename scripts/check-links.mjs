// check-links.mjs — link check for the 0xdvpn.github.io static site.
// No dependencies, no build step, no network calls.
// Checks that every local (relative) link in index.html and README.md
// points at a file that exists in this repo. External links are listed
// but not fetched. Exit code 1 if a local link is broken.
import { readFileSync, existsSync } from "node:fs";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const files = ["index.html", "README.md"];
const linkRe = /(?:href|src)="([^"]+)"/g;

let broken = 0;
let local = 0;
const external = new Set();

for (const file of files) {
  const path = join(root, file);
  if (!existsSync(path)) {
    console.log(`MISSING FILE: ${file}`);
    broken++;
    continue;
  }
  const text = readFileSync(path, "utf8");
  for (const m of text.matchAll(linkRe)) {
    const href = m[1];
    if (href.startsWith("#") || href.startsWith("mailto:")) continue;
    if (/^https?:\/\//.test(href)) {
      external.add(href);
      continue;
    }
    local++;
    const target = resolve(root, href.split("#")[0]);
    if (!existsSync(target)) {
      console.log(`BROKEN: ${file} -> ${href}`);
      broken++;
    }
  }
}

console.log(`Checked ${files.join(", ")}: ${local} local links, ${external.size} external links.`);
for (const url of [...external].sort()) console.log(`  external: ${url}`);
if (broken > 0) {
  console.log(`FAIL: ${broken} broken link(s)/file(s).`);
  process.exit(1);
}
console.log("OK: no broken local links.");
