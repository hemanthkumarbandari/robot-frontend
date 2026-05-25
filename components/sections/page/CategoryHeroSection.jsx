export default function CategoryHeroSection({ section }) {
  return (
    <section className="oli-category-hero block_padding" data-section-id={section.id}>
      <div className="container">
        <div className="block_heading">
          <h1 className="benifts-heading oli-heading-dark oli-section-heading">
            {section.title}
          </h1>
        </div>
        {section.description ? (
          <p className="oli-category-hero-desc">
            {section.description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
