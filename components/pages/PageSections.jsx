import HtmlSection from "@/components/sections/page/HtmlSection";
import CategoryHeroSection from "@/components/sections/page/CategoryHeroSection";
import ServiceGridSection from "@/components/sections/page/ServiceGridSection";
import CtaSection from "@/components/sections/page/CtaSection";
import BannerSection from "@/components/sections/page/BannerSection";
import FaqSection from "@/components/sections/page/FaqSection";
import ReviewsSection from "@/components/sections/page/ReviewsSection";
import ProcessSection from "@/components/sections/page/ProcessSection";
import RichContentSection from "@/components/sections/page/RichContentSection";

const SECTION_COMPONENTS = {
  categoryHero: CategoryHeroSection,
  serviceGrid: ServiceGridSection,
  cta: CtaSection,
  banner: BannerSection,
  faq: FaqSection,
  reviews: ReviewsSection,
  process: ProcessSection,
  richContent: RichContentSection,
};

function renderSection(section, index) {
  const Component = SECTION_COMPONENTS[section.type];
  const key = `${section.id}-${index}`;
  if (Component) return <Component section={section} key={key} />;
  return <HtmlSection section={section} key={key} />;
}

export default function PageSections({ sections = [] }) {
  if (!sections.length) return null;

  return (
    <div className="oli-page-sections">
      {sections.map((section, index) => renderSection(section, index))}
    </div>
  );
}
