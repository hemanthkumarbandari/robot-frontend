import { toLocalPath } from "@/lib/links";
import { mainNavItems } from "@/data/navigation";

/** Category hub paths for each top-level navbar item. */
export const categoryPageMap = {
  Trademark: {
    path: "/services/category/trademark/",
    slug: "services__category__trademark",
    title: "Trademark & Copyright Services",
    description:
      "Trademark registration, renewal, opposition, copyright and related IP services in India.",
  },
  "Company Registration": {
    path: "/services/company-registration/",
    slug: "services__company-registration",
    title: "Company Registration & Compliance",
    description:
      "Private limited, LLP, OPC, public limited, Section 8, and company compliance services.",
  },
  ISO: {
    path: "/services/iso-certification/",
    slug: "services__iso-certification",
    title: "ISO Certification",
    description: "ISO certification and registration services for businesses across India.",
  },
  Licenses: {
    path: "/services/category/licenses/",
    slug: "services__category__licenses",
    title: "Business Licenses",
    description: "FSSAI, IEC, BIS and other business license services.",
  },
  "Tax & Compliance": {
    path: "/services/category/tax-compliance/",
    slug: "services__category__tax-compliance",
    title: "Tax & Compliance Services",
    description: "GST, annual compliance, bookkeeping, PF-ESIC and tax consultancy services.",
  },
  "Legal Dispute (ODR)": {
    path: "/services/legal-dispute-odr/",
    slug: "services__legal-dispute-odr",
    title: "Legal Dispute (ODR)",
    description: "Online dispute resolution for consumer, labour, insurance and business disputes.",
  },
  "HR & Payroll": {
    path: "/services/hr-compliance/",
    slug: "services__hr-compliance",
    title: "HR & Payroll Compliance",
    description: "HR compliance, payroll and workforce management solutions.",
  },
  "All Services": {
    path: "/services/",
    slug: "services",
    title: "All Services",
    description: "Explore all business registration, compliance and legal services.",
  },
};

function collectLinksFromNavItem(navItem) {
  if (!navItem?.columns) return [];

  return navItem.columns.flatMap((column) =>
    (column.links || []).map((link) => ({
      label: link.label,
      href: toLocalPath(link.href),
      group: column.title || navItem.label,
    })),
  );
}

function buildCategorySections(navLabel) {
  const navItem = mainNavItems.find((item) => item.label === navLabel);
  if (!navItem) return [];

  const meta = categoryPageMap[navLabel];
  const sections = [
    {
      id: "category-hero",
      type: "categoryHero",
      enabled: true,
      title: meta?.title || navLabel,
      description: meta?.description || "",
    },
  ];

  if (navItem.href) {
    sections.push({
      id: "category-cta",
      type: "cta",
      enabled: true,
      title: navItem.label,
      description: "View full service details and get started online.",
      buttonLabel: "View Service",
      buttonHref: toLocalPath(navItem.href),
    });
    return sections;
  }

  const links = collectLinksFromNavItem(navItem);
  const groups = {};

  for (const link of links) {
    const key = link.group || navLabel;
    if (!groups[key]) groups[key] = [];
    groups[key].push({ label: link.label, href: link.href });
  }

  sections.push({
    id: "category-services",
    type: "serviceGrid",
    enabled: true,
    title: `${navLabel} Services`,
    groups: Object.entries(groups).map(([title, groupLinks]) => ({
      title,
      links: groupLinks,
    })),
  });

  return sections;
}

/** Slugs that use the category layout (no legacy bodyHtml file). */
const DEDICATED_CATEGORY_SLUGS = new Set([
  "services__category__trademark",
  "services__category__licenses",
  "services__category__tax-compliance",
]);

export function getCategoryPageBySlug(slug) {
  if (!DEDICATED_CATEGORY_SLUGS.has(slug)) return null;

  const entry = Object.entries(categoryPageMap).find(([, meta]) => meta.slug === slug);
  if (!entry) return null;

  const [navLabel, meta] = entry;
  return {
    path: meta.path,
    slug: meta.slug,
    title: meta.title,
    description: meta.description,
    pageType: "category",
    sections: buildCategorySections(navLabel),
  };
}
