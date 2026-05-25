import Image from "next/image";

const JUSTICE_IMAGE =
  "https://www.onlinelegalindia.com/images/home-modification/mediator-and-arbitrator.webp";

const CONDUCTING_COURTS = [
  "Supreme Court of India",
  "Delhi High Court",
  "Patna High Court",
  "Jharkhand High Court",
  "Indian Council of Arbitration (FICCI)",
];

const PANEL_ORGANIZATIONS = [
  "Delhi High Court Arbitration Council",
  "ONGC",
  "GAIL (India) Ltd.",
  "MMTC Ltd.",
  "NTPC Ltd",
];

function UpgradeHeading({ className }) {
  return (
    <div className={className}>
      <h2>
        Our ODR Platform Gets a Major Upgrade with Justice Katriar (Retd.)
        <span className="uwjh_one">
          Joining
          <span className="uwjh_two"> Robo Online</span>
        </span>
      </h2>
    </div>
  );
}

export default function OdrUpgradeSection() {
  return (
    <section className="upgrade_with_justice">
      <div className="container-fluid upgrade_with_justice_container">
        <div className="upgrade_with_justice_inner_section_block">
          <div className="upgrade_with_justice_inner">
            <div className="uwji_one">
              <UpgradeHeading className="upgrade_with_justice_heading upgrade_with_justice_heading_mobile" />
              <div className="uwji_one_img">
                <Image
                  src={JUSTICE_IMAGE}
                  className=""
                  alt="Justice Katriar"
                  width={364}
                  height={382}
                  loading="lazy"
                />
              </div>
              <div className="uwji_one_text">
                <h3>Mediator & Arbitrator,</h3>
                <p>Justice Patna High Court (Retd.)</p>
              </div>
            </div>
            <div className="uwji_three">
              <UpgradeHeading className="upgrade_with_justice_heading upgrade_with_justice_heading_destop" />
              <div className="uwji_four">
                <div className="uwji_two">
                  <p>
                    Currently conducting arbitration <span>proceedings assigned by:</span>
                  </p>
                  <ul>
                    {CONDUCTING_COURTS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="uwji_two">
                  <p>
                    On the Panel of <span>Arbitrators for:</span>
                  </p>
                  <ul>
                    {PANEL_ORGANIZATIONS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
