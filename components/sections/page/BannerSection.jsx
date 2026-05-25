export default function BannerSection({ section }) {
  const data = section?.data || {};

  if (!data.title && section?.html) {
    return <div dangerouslySetInnerHTML={{ __html: section.html }} />;
  }

  return (
    <section className="oli-banner-section" id="banner">
      <div className="container">
        {data.image && <img src={data.image} alt={data.title || ""} className="banner-image" />}
        {data.title && <h1>{data.title}</h1>}
        {data.subtitle && <p>{data.subtitle}</p>}
        {data.ctaLink && data.ctaText && (
          <a href={data.ctaLink} className="btn btn-primary">
            {data.ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
