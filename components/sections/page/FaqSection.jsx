export default function FaqSection({ section }) {
  const items = section?.data?.items || [];

  if (!items.length && section?.html) {
    return <div dangerouslySetInnerHTML={{ __html: section.html }} />;
  }

  return (
    <section className="oli-faq-section" id="ques_ans">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {items.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
