"use client";

import { useState } from "react";
import Image from "next/image";

export default function VideoPlayer({ id, thumb, alt, embedUrl, iframeClass, caption }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <div className="video-box2026">
      <div id={id} className="video-container2026" onClick={!isPlaying ? handlePlay : undefined} role="presentation">
        {isPlaying ? (
          <iframe
            className={iframeClass}
            width="100%"
            height="290"
            src={embedUrl}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <>
            <Image
              src={thumb}
              className={`video-thumb ${id.startsWith("video") && ["video1", "video2", "video3"].includes(id) ? "video_thmd_cstm" : ""}`}
              alt={alt}
              width={400}
              height={290}
              loading="lazy"
            />
            <div className="play-button2026">▶</div>
          </>
        )}
      </div>
      {caption && <h4 className="video_txt">{caption}</h4>}
    </div>
  );
}
