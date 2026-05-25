"use client";

import HexagonCard from "@/components/ui/HexagonCard";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

export default function WhyUsSection() {
  const whyUsItems = useSiteSection("whyUsItems") || defaultSiteContent.whyUsItems;
  return (
    <section id="whyUs" className="block_padding new_new_block_padding">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12">
            <h2 className="benifts-heading oli-heading-dark oli-section-heading">
              Why Us?
            </h2>
          </div>
          <div className="col-md-12 col-sm-12">
            <div className="row tab_why_uss">
              {whyUsItems.map((item) => (
                <HexagonCard
                  key={item.text}
                  image={item.image}
                  alt={item.alt}
                  text={item.text}
                  extraClass={item.extraClass}
                  hexClass={item.hexClass}
                  boxClass={item.boxClass}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
