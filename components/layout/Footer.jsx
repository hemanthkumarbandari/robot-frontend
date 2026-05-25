"use client";

import Image from "next/image";
import Link from "next/link";
import SiteLink from "@/components/ui/SiteLink";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

const APP_LINKS = [
  {
    href: "https://play.google.com/store/apps/details?id=onlinelegalindia.com.onlinelegalindia",
    image: "https://www.onlinelegalindia.com/images/google-play.webp",
    alt: "Google Play",
  },
  {
    href: "https://apps.apple.com/in/app/online-legal-india/id1573385779",
    image: "https://www.onlinelegalindia.com/images/app-store.webp",
    alt: "App Store",
  },
];

export default function Footer() {
  const footer = useSiteSection("footer") || defaultSiteContent.footer;
  const { footerLinkGroups, quickLinks, socialLinks, disclaimer: footerDisclaimer } = footer;

  return (
    <section className="footer_change">
      <footer className="footer footer_bg_black">
        <div className="container">
          <div className="footer_grid">
            {footerLinkGroups.map((group) => (
              <div className="footer_grid_block" key={group.title}>
                <div className="link_lists">
                  <h3 className="footer-heading">{group.title}</h3>
                  <div className="collapse multi-collapse show">
                    <div className="card card-body">
                      <ul className="footer_links">
                        {group.links.map((link) => (
                          <li key={link.href}>
                            <SiteLink href={link.href}>{link.label}</SiteLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="row">
            <div className="right_side">
              <div className="textwidget">
                <p>
                  <strong>
                    Robo Online is a part of FastInfo Legal Services Pvt Ltd. Which is registered under
                    the Companies Act, 2013.
                  </strong>
                </p>
              </div>

              <div className="link_lists">
                <h3 className="footer-heading">Website Disclaimer :</h3>
                <div className="collapse multi-collapse show">
                  <div className="card card-body">
                    <ul className="footer_links">
                      <li>{footerDisclaimer}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-5 follow_us_destop_block">
              <h3 className="social_title cstm_align">Follow Us</h3>
              <div className="social_contacts">
                <div className="social_icons">
                  {socialLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    >
                      <Image
                        src={link.image}
                        alt={link.alt}
                        width={28}
                        height={28}
                        className={link.className || ""}
                      />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="app_link_block_holder">
                <ul>
                  {APP_LINKS.map((app) => (
                    <li key={app.href}>
                      <Link href={app.href} target="_blank" rel="noopener noreferrer">
                        <Image src={app.image} alt={app.alt} width={140} height={42} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-md-2 text-center" />
            <div className="col-md-5">
              <div className="quick_links">
                <ul>
                  {quickLinks.map((link) => (
                    <li key={link.href} id={link.id}>
                      <SiteLink href={link.href} target={link.target}>
                        {link.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
                <span className="grievance">
                  For any grievance mail to:{" "}
                  <Link href="mailto:complain@fastinfo.com">complain@fastinfo.com</Link>
                </span>
              </div>
            </div>
          </div>

          <section className="new_new_block_mobile">
            <Link title="Contact" href="tel:08069029400" className="info info_a">
              <i className="fas fa-phone-alt" />
            </Link>
          </section>
        </div>
      </footer>
    </section>
  );
}
