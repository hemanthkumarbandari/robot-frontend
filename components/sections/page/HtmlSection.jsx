import { sanitizeBodyHtml } from "@/lib/pages/sanitizeBodyHtml";

export default function HtmlSection({ section }) {
  const html = sanitizeBodyHtml(section.html || "");
  if (!html) return null;

  return (
    <div
      className="oli-page-section oli-page-section-html oli-cms-content"
      data-section-id={section.id}
      data-section-type={section.type}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
