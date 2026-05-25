"use client";

import ServiceCard from "@/components/ui/ServiceCard";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

const SERVICE_ROWS = [4, 4, 3];

function chunkServices(items, sizes) {
  const rows = [];
  let offset = 0;
  for (const size of sizes) {
    rows.push(items.slice(offset, offset + size));
    offset += size;
  }
  return rows;
}

export default function ServicesSection() {
  const services = useSiteSection("services") || defaultSiteContent.services;
  const siteSettings = useSiteSection("siteSettings") || defaultSiteContent.siteSettings;
  const rows = chunkServices(services, SERVICE_ROWS);

  return (
    <section className="srvc-space oli-home-services">
      <div className="container pb-60">
        <div className="section-content">
          <div className="row">
            <div className="col-md-12 col-sm-12 orsrv">
              <h2 className="benifts-heading oli-heading-dark oli-section-heading">
                {siteSettings.servicesHeading || "Our Services"}
              </h2>
            </div>
          </div>
          {rows.map((row, rowIndex) => (
            <div className="row" key={`service-row-${rowIndex}`}>
              {row.map((service) => (
                <ServiceCard key={service.href} {...service} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
