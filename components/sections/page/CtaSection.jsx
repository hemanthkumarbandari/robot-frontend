import SiteLink from "@/components/ui/SiteLink";

export default function CtaSection({ section }) {
  return (
    <section className="oli-category-cta block_padding" data-section-id={section.id}>
      <div className="container">
        <div className="help" style={{ marginTop: 0 }}>
          <h4>{section.title}</h4>
          {section.description ? <p>{section.description}</p> : null}
          {section.buttonHref ? (
            <SiteLink className="contact" href={section.buttonHref}>
              {section.buttonLabel || "Learn More"}
            </SiteLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
