"use client";

import Image from "next/image";
import SiteLink from "@/components/ui/SiteLink";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";
import { ensureArray } from "@/lib/cms/normalizeContent";

export default function HeroSection() {
  const hero = useSiteSection("hero") || defaultSiteContent.hero;
  const quickLinks = ensureArray(hero.quickLinks, defaultSiteContent.hero.quickLinks);

  return (
    <div className="row home_row_block">
      <section className="home_section_saurabh_shukla home_section_saurabh_shukla_new_modification">
        <div className="container new_block_container">
          <div className="hsss_inner">
            <div className="row home_row_block">
              <div className="col-md-7 home_row_block1">
                <div className="hsss_inner_left hsss_inner_left_modification_block hsss_inner_left_modification_block_destop">
                  <h1>
                    <span className="hssilmb_span">{hero.badge}</span>
                    <span className="span_legal_matters span_legal_matters_new_block">
                      {hero.title}{" "}
                      <span className="span_legal_matters_new_color">{hero.titleHighlight}</span>
                    </span>
                  </h1>
                  <div className="hssilmb_line_block" />
                  <div className="index_ul_li_home index_ul_li_home_modification">
                    <ul>
                      {quickLinks.map((link) => (
                        <li key={link.href} className={link.className}>
                          <SiteLink href={link.href}>{link.label}</SiteLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-md-5 home_row_block2">
                <div className="hsss_inner_left hsss_inner_left_modification_block hsss_inner_left_modification_block_mobile">
                  <h2>
                    <span className="hssilmb_span">{hero.badge}</span>
                    <span className="span_legal_matters span_legal_matters_new_block">
                      {hero.title}{" "}
                      <span className="span_legal_matters_new_color">{hero.titleHighlight}</span>
                    </span>
                  </h2>
                </div>
                <div className="hsss_inner_right hsss_inner_right_new_modification">
                  <Image
                    src={hero.bannerImage}
                    alt="sourav ganguly"
                    width={445}
                    height={511}
                    priority
                    style={{ maxWidth: "100%", height: "auto" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
