"use client";

import VideoPlayer from "@/components/ui/VideoPlayer";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

export default function MeetFounderSection() {
  const videos = useSiteSection("videos") || defaultSiteContent.videos;
  const founderVideos = videos.slice(3, 5);

  return (
    <section className="meet_our_founder">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12">
            <h2 className="benifts-heading oli-heading-dark oli-section-heading">
              Meet Our Founder
            </h2>
          </div>
        </div>
        <div className="row cust_md_video">
          {founderVideos.map((video, index) => (
            <div
              className={index === 0 ? "col-md-5 col-md-offset-1" : "col-md-5"}
              key={video.id}
            >
              <VideoPlayer {...video} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
