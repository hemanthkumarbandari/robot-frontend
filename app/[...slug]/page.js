import { notFound } from "next/navigation";
import { getSiteContent } from "@/lib/cms/fetchSiteContent";
import { getPageContent } from "@/lib/pages/getPageContent";
import ServicePageShell from "@/components/layout/ServicePageShell";
import ServicePage from "@/components/pages/ServicePage";
import CategoryPage from "@/components/pages/CategoryPage";
import InnerPage from "@/components/pages/InnerPage";

function isServicePath(segments) {
  return segments[0] === "services";
}

export async function generateStaticParams() {
  const { getAllPageSlugs } = await import("@/lib/pages/getPageContent");
  return getAllPageSlugs().map((slug) => ({
    slug: slug.split("__"),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const content = await getPageContent(slug);
  if (!content) return { title: "Page Not Found" };
  return {
    title: content.title,
    description: content.description,
    alternates: {
      canonical: `https://www.onlinelegalindia.com${content.path}`,
    },
  };
}

export default async function DynamicPage({ params }) {
  const { slug } = await params;
  const content = await getPageContent(slug);
  if (!content) notFound();

  const initialContent = await getSiteContent();
  const segments = slug;
  const isCategory = content.pageType === "category";
  const PageBody = isCategory
    ? CategoryPage
    : isServicePath(segments) || content.path?.startsWith("/services/")
      ? ServicePage
      : InnerPage;

  return (
    <ServicePageShell initialContent={initialContent}>
      <PageBody content={content} />
    </ServicePageShell>
  );
}
