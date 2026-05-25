import fs from "fs";
import path from "path";

const ROOT = path.resolve(import.meta.dirname, "..");

const REPLACEMENTS = [
  ["Online Legal India™", "Robo Online"],
  ["Online Legal India's", "Robo Online's"],
  ["Online Legal India", "Robo Online"],
  ["ONLINE LEGAL INDIA", "ROBO ONLINE"],
  ["online legal india", "Robo Online"],
];

/** Only replace OnlineLegalIndia in visible text, not inside URLs/paths */
function rebrand(content) {
  let out = content;
  for (const [from, to] of REPLACEMENTS) {
    out = out.split(from).join(to);
  }
  out = out.replace(/OnlineLegalIndia\.com/gi, "Robo Online");
  return out;
}

const SKIP_DIRS = new Set(["node_modules", ".next", ".git"]);
const EXT = new Set([".json", ".js", ".jsx", ".md", ".css"]);

function walk(dir, files = []) {
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(name.name)) continue;
    const full = path.join(dir, name.name);
    if (name.isDirectory()) walk(full, files);
    else if (EXT.has(path.extname(name.name))) files.push(full);
  }
  return files;
}

let updated = 0;
for (const file of walk(ROOT)) {
  if (file.includes("rebrand-to-robo.mjs")) continue;
  const original = fs.readFileSync(file, "utf8");
  const next = rebrand(original);
  if (next !== original) {
    fs.writeFileSync(file, next, "utf8");
    updated++;
  }
}
console.log(`Updated ${updated} files`);
