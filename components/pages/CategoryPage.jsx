import PageSections from "@/components/pages/PageSections";
import ChatWidget from "@/components/ui/ChatWidget";

export default function CategoryPage({ content }) {
  return (
    <div className="oli-service-page oli-category-page">
      <PageSections sections={content.sections || []} />
      <ChatWidget />
    </div>
  );
}
