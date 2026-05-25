import { sanitizeBodyHtml } from "@/lib/pages/sanitizeBodyHtml";
import ChatWidget from "@/components/ui/ChatWidget";
import LegacyPageEnhancements from "@/components/scripts/LegacyPageEnhancements";
import PageSections from "@/components/pages/PageSections";

export default function ServicePage({ content }) {
  const sections = content?.sections || [];
  const hasSections = sections.length > 0;
  const bodyHtml = sanitizeBodyHtml(content?.bodyHtml || "");
  const preamble = sanitizeBodyHtml(content?.bodyPreamble || "");

  return (
    <div className="oli-service-page">
      <LegacyPageEnhancements />
      {hasSections ? (
        <>
          {preamble ? (
            <div className="oli-service-preamble oli-cms-content" dangerouslySetInnerHTML={{ __html: preamble }} />
          ) : null}
          <PageSections sections={sections} />
        </>
      ) : (
        <div className="oli-service-body oli-cms-content" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      )}
      <ChatWidget />
    </div>
  );
}
