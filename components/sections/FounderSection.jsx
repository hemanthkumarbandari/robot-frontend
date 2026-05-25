"use client";

import Image from "next/image";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

const FOUNDER_IMAGE = "https://www.onlinelegalindia.com/images/banner/md-new3.webp";

const PAST_EXPERIENCE_LOGOS = [
  {
    src: "https://www.onlinelegalindia.com/images/oxford.webp",
    alt: "Oxford",
    className: "",
  },
  {
    src: "https://www.onlinelegalindia.com/images/Pearson_logo.webp",
    alt: "Pearson",
    className: "pearson",
  },
  {
    src: "https://www.onlinelegalindia.com/images/educomp_logo_1.webp",
    alt: "Educamp",
    className: "",
  },
];

export default function FounderSection() {
  const founderMediaBlocks =
    useSiteSection("founderMediaBlocks") || defaultSiteContent.founderMediaBlocks;

  return (
    <section className="new_md_section">
      <div className="container">
        <div className="new_md_section_inner">
          <div className="row custtmm_rww">
            <div className="col-md-4 col-xs-4">
              <div className="new_md_section_left">
                <Image src={FOUNDER_IMAGE} alt="Rajesh Kewat" width={300} height={400} loading="lazy" />
              </div>
              <div className="new_md_section_left_text">
                <h4>Rajesh Kewat</h4>
                <p>
                  The Founder & CEO of Robo Online, Mr. Rajesh Kewat actually had the courage to
                  sacrifice his well paid job at Oxford and turn his startup dream into a multi crore turnover
                  company.
                </p>
              </div>
            </div>
            <div className="col-md-8 col-xs-8">
              <div className="new_md_section_right">
                {founderMediaBlocks.map((block) => (
                  <div className="nmsr_block" key={block.alt}>
                    <div className="nmsr_block_img">
                      <Image src={block.image} alt={block.alt} width={120} height={80} loading="lazy" />
                    </div>
                    <div className="nmsr_block_text">
                      <p>{block.text}</p>
                    </div>
                  </div>
                ))}
                <div className="nmsr_block nmsr_block99">
                  <div className="new_past_exprience">
                    <h5>Past Experiences</h5>
                    <div className="new_past_exprience_inner">
                      {PAST_EXPERIENCE_LOGOS.map((logo) => (
                        <Image
                          key={logo.alt}
                          src={logo.src}
                          alt={logo.alt}
                          className={logo.className}
                          width={100}
                          height={40}
                          loading="lazy"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rajesh_kewat_text3_block">
            <div className="rajesh_kewat_text3">
              <h4>From CEO&apos;s Desk</h4>
              <p className="text_p">
                &apos;You don&apos;t need MONEY to build your business empire, what you need is big dreams & a
                SHARP MIND! If you got it, try it.&apos;
              </p>
              <div className="rajesh_kewat_arrow" />
            </div>
          </div>
          <div className="rajesh_kewat_text4">
            <h5>- Rajesh Kewat</h5>
          </div>
        </div>
      </div>
    </section>
  );
}
