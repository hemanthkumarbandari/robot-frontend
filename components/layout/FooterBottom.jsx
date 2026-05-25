"use client";

import SiteLink from "@/components/ui/SiteLink";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

export default function FooterBottom() {
  const footer = useSiteSection("footer") || defaultSiteContent.footer;
  const bottomMenuLinks = footer.bottomMenuLinks || defaultSiteContent.footer.bottomMenuLinks;

  return (
    <section>
      <div className="bottom footer_bottom footer_bg_black">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="trustpilot_box" />
              <div className="foot_trust_con" />
              <div className="footer_copyright">Copyrights 2019 - {new Date().getFullYear()} Robo Online.</div>
              <div className="widget footer_bottom_menu">
                <ul id="menu-bottom" className="menu">
                  {bottomMenuLinks.map((link, index) => (
                    <li
                      key={link.href}
                      className={`menu-item menu-item-type-post_type menu-item-object-page menu-item-${2872 + index}`}
                    >
                      <SiteLink href={link.href} target={link.target}>
                        {link.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
