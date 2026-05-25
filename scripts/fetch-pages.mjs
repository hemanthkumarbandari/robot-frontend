import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const pathsFile = path.join(root, "data", "sitePaths.json");
const outDir = path.join(root, "content", "pages");
const BASE = "https://www.onlinelegalindia.com";

function slugFromPath(p) {
  if (p === "/") return "home";
  return p.replace(/^\/|\/$/g, "").replace(/\//g, "__");
}

function extractMeta(html, name) {
  const re = new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']+)`, "i");
  const m = html.match(re);
  return m?.[1] ?? "";
}

function extractTitle(html) {
  const m = html.match(/<title>([^<]*)<\/title>/i);
  return m?.[1]?.trim() ?? "";
}

function extractBody(html) {
  const startMarkers = [
    '<div class="from_order_change">',
    '<section class="from_order_change',
    '<section id="contact"',
    '<main',
  ];
  const endMarkers = [
    '<section class="footer_change">',
    '<footer class="footer footer_bg_black"',
    "</body>",
  ];

  let start = -1;
  for (const marker of startMarkers) {
    const idx = html.indexOf(marker);
    if (idx !== -1 && (start === -1 || idx < start)) start = idx;
  }
  if (start === -1) {
    const hIdx = html.indexOf("</section>", html.indexOf('id="myHeader"'));
    start = hIdx !== -1 ? hIdx + 10 : 0;
  }

  let end = html.length;
  for (const marker of endMarkers) {
    const idx = html.indexOf(marker, start);
    if (idx !== -1 && idx < end) end = idx;
  }

  let body = html.slice(start, end);
  body = body
    .replace(/https:\/\/www\.onlinelegalindia\.com/g, "")
    .replace(/src="\.\.\/\.\.\/images\//g, 'src="/images/')
    .replace(/src="\.\.\/images\//g, 'src="/images/')
    .replace(/src="image\//g, 'src="/images/placeholders/')
    .replace(/href="\.\.\/\.\.\//g, 'href="/')
    .replace(/href="\.\.\//g, 'href="/');

  return body.trim();
}

async function fetchPage(routePath) {
  const url = `${BASE}${routePath}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "OnlineLegalNextJS/1.0" },
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function main() {
  const paths = JSON.parse(await fs.readFile(pathsFile, "utf8"));
  await fs.mkdir(outDir, { recursive: true });

  const manifest = [];
  let ok = 0;
  let fail = 0;

  for (const routePath of paths) {
    if (routePath === "/") continue;
    const slug = slugFromPath(routePath);
    try {
      const html = await fetchPage(routePath);
      const data = {
        path: routePath,
        slug,
        title: extractTitle(html),
        description: extractMeta(html, "description"),
        bodyHtml: extractBody(html),
        fetchedAt: new Date().toISOString(),
      };
      await fs.writeFile(path.join(outDir, `${slug}.json`), JSON.stringify(data, null, 2));
      manifest.push({ path: routePath, slug, title: data.title });
      ok++;
      process.stdout.write(`✓ ${routePath}\n`);
    } catch (err) {
      fail++;
      process.stderr.write(`✗ ${routePath}: ${err.message}\n`);
    }
  }

  await fs.writeFile(
    path.join(outDir, "_manifest.json"),
    JSON.stringify({ total: paths.length - 1, ok, fail, pages: manifest }, null, 2)
  );
  console.log(`\nDone: ${ok} ok, ${fail} failed`);
}

main();
