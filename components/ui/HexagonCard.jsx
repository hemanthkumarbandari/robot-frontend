"use client";

import Image from "next/image";

export default function HexagonCard({ image, alt, text, extraClass = "", hexClass = "", boxClass = "" }) {
  return (
    <div className={`col-md-4 col-sm-12 cstm_hght_cls ${boxClass}`.trim()}>
      <div className="hexagon_box">
        <div className={`hexagon ${extraClass} ${hexClass}`.trim()}>
          <i>
            <Image src={image} alt={alt} width={80} height={80} loading="lazy" />
          </i>
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
}
