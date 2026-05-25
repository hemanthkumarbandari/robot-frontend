"use client";

import VideoPlayer from "@/components/ui/VideoPlayer";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";

export default function ExpertiseSection() {
  const videos = useSiteSection("videos") || defaultSiteContent.videos;
  const expertiseVideos = videos.slice(0, 3);

  return (
    <section className="our_most_in_demand_services our_most_in_demand_services_new_modification">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12">
            <h2 className="benifts-heading oli-heading-dark oli-section-heading">
              Experience Our Expertise
            </h2>
          </div>
        </div>
        <div className="row video_row">
          {expertiseVideos.map((video) => (
            <div className="col-md-4" key={video.id}>
              <VideoPlayer {...video} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
