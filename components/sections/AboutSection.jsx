"use client";

import Image from "next/image";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

export default function AboutSection() {
  const about = useSiteSection("about") || defaultSiteContent.about;

  return (
    <section className="about_section_new_modification_block_new">
      <div className="container">
        <div className="about_section_new_modification_block_new_inner">
          <div className="row">
            <div className="col-md-5 about_image_wrapper">
              <div className="about_image_bg">
                <Image
                  src={about.image}
                  alt={about.imageAlt || "About"}
                  width={500}
                  height={500}
                  loading="lazy"
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            </div>
            <div className="col-md-7 about_content">
              <h2 className="about_title">{about.title}</h2>
              <p
                className="about_intro"
                dangerouslySetInnerHTML={{ __html: about.introHtml }}
              />
              <p className="about_description">{about.description}</p>
            </div>
          </div>
          <div className="about_highlight">
            <h2>{about.highlight}</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
