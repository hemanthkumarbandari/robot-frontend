import SiteLink from "@/components/ui/SiteLink";

export default function ServiceGridSection({ section }) {
  const groups = section.groups || [];

  return (
    <section className="srvc-space oli-category-grid" data-section-id={section.id}>
      <div className="container pb-60">
        {section.title ? (
          <div className="block_heading">
            <h2 className="benifts-heading oli-heading-dark oli-section-heading">
              {section.title}
            </h2>
          </div>
        ) : null}

        {groups.map((group) => (
          <div className="oli-category-group" key={group.title || "default"}>
            {group.title ? (
              <h3 className="oli-category-group-title">
                {group.icon ? <i className={group.icon} /> : null} {group.title}
              </h3>
            ) : null}
            <div className="row">
              {(group.links || []).map((link) => (
                <div className="col-md-4 col-sm-6 col-xs-12" key={link.href}>
                  <div className="flat-imagebox services-grid">
                    <div className="flat-imagebox-inner">
                      <div className="flat-imagebox-header">
                        <h3 className="flat-imagebox-title">
                          <SiteLink href={link.href}>{link.label}</SiteLink>
                        </h3>
                      </div>
                      <div className="flat-imagebox-content">
                        <div className="flat-imagebox-button">
                          <SiteLink href={link.href}>Click Here</SiteLink>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
