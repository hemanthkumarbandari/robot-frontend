const SECTION_TYPE_BY_ID = {
  banner: "banner",
  howWework: "process",
  whyUs: "whyUs",
  ques_ans: "faq",
  popular_services: "services",
  reviews: "reviews",
};

function inferSectionType(id = "", className = "") {
  if (id && SECTION_TYPE_BY_ID[id]) return SECTION_TYPE_BY_ID[id];
  const haystack = `${id} ${className}`.toLowerCase();
  if (haystack.includes("banner")) return "banner";
  if (haystack.includes("howwework") || haystack.includes("process")) return "process";
  if (haystack.includes("whyus") || haystack.includes("why us")) return "whyUs";
  if (haystack.includes("faq") || haystack.includes("ques_ans")) return "faq";
  if (haystack.includes("associated")) return "associated";
  if (haystack.includes("founder") || haystack.includes("md_section")) return "founder";
  if (haystack.includes("srvc-space") || haystack.includes("services-grid")) return "services";
  return "content";
}

/** Ensure every section has a stable unique id for React keys */
export function ensureUniqueSectionIds(sections = []) {
  const used = new Set();

  return sections.map((section, index) => {
    const base = (section.id && String(section.id).trim()) || `section-${index}`;
    let id = base;
    let suffix = 0;

    while (used.has(id)) {
      suffix += 1;
      id = `${base}--${suffix}`;
    }

    used.add(id);
    return { ...section, id, order: section.order ?? index };
  });
}

function extractSectionsFromHtml(bodyHtml = "") {
  if (!bodyHtml) return [];

  const sections = [];
  const regex = /<section\b([^>]*)>([\s\S]*?)<\/section>/gi;
  let match;
  let index = 0;

  while ((match = regex.exec(bodyHtml)) !== null) {
    const attrs = match[1] || "";
    const rawId = attrs.match(/\bid=["']([^"']+)["']/i)?.[1]?.trim() || "";
    const className = attrs.match(/\bclass=["']([^"']+)["']/i)?.[1] || "";

    sections.push({
      id: rawId ? `${rawId}--${index}` : `section-${index}`,
      type: inferSectionType(rawId, className),
      className,
      html: match[0],
      enabled: true,
      order: index,
    });
    index += 1;
  }

  return ensureUniqueSectionIds(sections);
}

export function resolvePageSections(content) {
  if (!content) return [];

  if (Array.isArray(content.sections) && content.sections.length > 0) {
    return ensureUniqueSectionIds(content.sections.filter((s) => s.enabled !== false));
  }

  return extractSectionsFromHtml(content.bodyHtml || "");
}
