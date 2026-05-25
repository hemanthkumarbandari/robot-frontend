export default function RichContentSection({ section }) {
  const html = section?.data?.html || section?.html || "";

  if (!html) return null;

  return (
    <section className="oli-rich-content">
      <div className="container" dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}
