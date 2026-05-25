export default function ReviewsSection({ section }) {
  const items = section?.data?.items || [];

  if (!items.length && section?.html) {
    return <div dangerouslySetInnerHTML={{ __html: section.html }} />;
  }

  return (
    <section className="oli-reviews-section" id="reviews">
      <div className="container">
        <h2 className="section-title">Customer Reviews</h2>
        <div className="reviews-grid">
          {items.map((item, i) => (
            <blockquote key={i} className="review-card">
              {item.image && <img src={item.image} alt={item.name} />}
              <p>{item.comment}</p>
              <cite>{item.name}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
