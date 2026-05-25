import fs from "node:fs";
import path from "node:path";
import { getCategoryPageBySlug } from "@/lib/pages/categoryPages";
import { resolvePageSections } from "@/lib/pages/extractSections";

const pagesDir = path.join(process.cwd(), "content", "pages");
const API_URL = process.env.CMS_API_URL || process.env.NEXT_PUBLIC_CMS_API_URL || "http://localhost:4000";
const REVALIDATE_SECONDS = Number(process.env.CMS_REVALIDATE_SECONDS || 30);

export function slugFromSegments(segments = []) {
  if (!segments?.length) return null;
  return segments.join("__");
}

function readPageJson(slug) {
  const filePath = path.join(pagesDir, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;

  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

async function fetchPageFromApi(slug) {
  try {
    const res = await fetch(`${API_URL}/api/cms/public/pages/${slug}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const page = json.data || json;
    if (!page?.slug) return null;
    return {
      path: page.path,
      slug: page.slug,
      title: page.title,
      description: page.description,
      pageType: page.pageType,
      bodyHtml: page.bodyHtml || "",
      sections: page.sections || [],
    };
  } catch {
    return null;
  }
}

function extractBodyPreamble(bodyHtml = "") {
  const firstSectionIdx = bodyHtml.search(/<section\b/i);
  if (firstSectionIdx <= 0) return "";
  return bodyHtml.slice(0, firstSectionIdx);
}

function enrichPageContent(content) {
  if (!content) return null;

  const sections = resolvePageSections(content);
  const bodyPreamble = content.pageType === "category" ? "" : extractBodyPreamble(content.bodyHtml || "");

  return {
    ...content,
    sections,
    bodyPreamble,
  };
}

export async function getPageContent(segments) {
  const slug = slugFromSegments(segments);
  if (!slug) return null;

  const fromApi = await fetchPageFromApi(slug);
  const fromFile = readPageJson(slug);
  const categoryPage = getCategoryPageBySlug(slug);

  const content = fromApi || fromFile || categoryPage;
  if (!content) return null;

  return enrichPageContent(content);
}

export function getAllPageSlugs() {
  const fromFiles = fs.existsSync(pagesDir)
    ? fs
        .readdirSync(pagesDir)
        .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
        .map((f) => f.replace(/\.json$/, ""))
    : [];

  const categorySlugs = [
    "services__category__trademark",
    "services__category__licenses",
    "services__category__tax-compliance",
  ];
  return [...new Set([...fromFiles, ...categorySlugs])];
}
