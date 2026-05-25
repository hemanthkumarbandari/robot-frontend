import Image from "next/image";

const MARQUEE_ITEMS = 8;
const CELEBRATION_TEXT = (
  <>
    Celebrating India&apos;s Win! Get <strong>15% off</strong> | Code: INDT20
  </>
);
const CELEBRATION_ICON =
  "https://www.onlinelegalindia.com/images/two-thousand-twenty-six-header-celebration-icon.webp";

export default function MarqueeBanner() {
  return (
    <section className="new_year_marquee_tag_section" style={{ display: "none" }}>
      <div className="container">
        <div className="new_year_marquee_tag_section_inner">
          <div className="new_year_marquee_tag_section_section">
            {Array.from({ length: MARQUEE_ITEMS }).flatMap((_, index) => [
              <p key={`marquee-p-${index}`}>{CELEBRATION_TEXT}</p>,
              <Image
                key={`marquee-img-${index}`}
                src={CELEBRATION_ICON}
                alt=""
                width={20}
                height={20}
                unoptimized
              />,
            ])}
          </div>
        </div>
      </div>
    </section>
  );
}
