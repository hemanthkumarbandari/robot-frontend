"use client";

import Image from "next/image";
import SiteLink from "@/components/ui/SiteLink";

export default function ServiceCard({ href, image, alt, title, description }) {
  return (
    <div className="wpb_column col-md-3 col-sm-12 col-xs-12">
      <div className="wpb_single_image wpb_content_element vc_align_left">
        <SiteLink href={href} className="vc_single_image-wrapper vc_box_border_grey">
          <Image
            width={370}
            height={246}
            src={image}
            className="vc_single_image-img attachment-full"
            loading="lazy"
            alt={alt}
          />
        </SiteLink>
      </div>
      <div className="flat-imagebox services-grid">
        <div className="flat-imagebox-inner">
          <div className="flat-imagebox-header">
            <h3 className="flat-imagebox-title flat_imagebox_title_modification">
              <SiteLink href={href}>{title}</SiteLink>
            </h3>
          </div>
          <div className="flat-imagebox-content">
            <div className="flat-imagebox-desc">{description}</div>
            <div className="flat-imagebox-button">
              <SiteLink href={href}>Click Here</SiteLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
