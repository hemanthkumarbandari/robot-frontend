"use client";

import Image from "next/image";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

export default function EventsGallerySection() {
  const eventsGallery = useSiteSection("eventsGallery") || defaultSiteContent.eventsGallery;
  return (
    <section className="new_media_block block_padding">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12">
            <h2 className="benifts-heading oli-heading-dark oli-section-heading">
              Events Gallery
            </h2>
          </div>
        </div>
        <div className="new_media_block_grid">
          {eventsGallery.map((event) => (
            <div className="nmbg_block" key={event.title}>
              <div className="nmbg_block_image">
                <Image
                  src={event.image}
                  className="img-fluid"
                  alt={event.alt}
                  width={400}
                  height={300}
                  loading="lazy"
                />
              </div>
              <div className="nmbg_block_text">
                <p>{event.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
