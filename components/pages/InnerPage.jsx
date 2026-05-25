import { sanitizeBodyHtml } from "@/lib/pages/sanitizeBodyHtml";
import ChatWidget from "@/components/ui/ChatWidget";
import LegacyPageEnhancements from "@/components/scripts/LegacyPageEnhancements";
import PageSections from "@/components/pages/PageSections";

export default function InnerPage({ content }) {
  const sections = content?.sections || [];
  const hasSections = sections.length > 0;
  const bodyHtml = sanitizeBodyHtml(content?.bodyHtml || "");
  const preamble = sanitizeBodyHtml(content?.bodyPreamble || "");

  return (
    <div className="oli-service-page oli-inner-page">
      <LegacyPageEnhancements />
      {hasSections ? (
        <>
          {content?.title ? (
            <div className="container oli-inner-page-title">
              <h1 className="benifts-heading oli-heading-dark oli-section-heading">
                {content.title}
              </h1>
            </div>
          ) : null}
          {preamble ? (
            <div className="oli-service-preamble oli-cms-content" dangerouslySetInnerHTML={{ __html: preamble }} />
          ) : null}
          <PageSections sections={sections} />
        </>
      ) : (
        <div className="container">
          {content?.title ? <h1 className="oli-section-heading">{content.title}</h1> : null}
          <div className="oli-service-body oli-cms-content" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
        </div>
      )}
      <ChatWidget />
    </div>
  );
}
