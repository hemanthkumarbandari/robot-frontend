"use client";

import Image from "next/image";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

export default function AssociatedCarousel() {
  const associatedLogos = useSiteSection("associatedLogos") || defaultSiteContent.associatedLogos;
  const slides = [...associatedLogos, ...associatedLogos];

  return (
    <section id="associated">
      <div className="container">
        <div className="row">
          <div className="col-md-2 col-sm-12 col-xs-12 associated_heading">
            <h2>
              <span>We Are</span> Associated With:
            </h2>
          </div>
          <div className="col-md-10 col-sm-12 col-xs-12 associated_logos">
            <div id="associated_carousal_home" className="associated-carousel">
              <div className="associated-carousel__track">
                {slides.map((logo, index) => (
                  <div className="item associated-carousel__item" key={`${logo.alt}-${index}`}>
                    <Image src={logo.src} alt={logo.alt} width={120} height={60} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
