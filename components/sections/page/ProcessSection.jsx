export default function ProcessSection({ section }) {
  const steps = section?.data?.steps || section?.data?.items || [];

  if (!steps.length && section?.html) {
    return <div dangerouslySetInnerHTML={{ __html: section.html }} />;
  }

  return (
    <section className="oli-process-section" id="howWework">
      <div className="container">
        <h2 className="section-title">How We Work</h2>
        <ol className="process-steps">
          {steps.map((step, i) => (
            <li key={i}>
              <strong>{step.title || step.label}</strong>
              {step.description && <p>{step.description}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
