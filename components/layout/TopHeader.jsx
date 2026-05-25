import Image from "next/image";
import SiteLink from "@/components/ui/SiteLink";

export default function TopHeader() {
  return (
    <section id="topheader">
      <div className="container">
        <div className="row">
          <div className="col-md-12 col-sm-12">
            <div className="pull-left iso">
              <Image src="https://www.onlinelegalindia.com/images/iso-mark.webp" alt="ISO" width={34} height={34} />
            </div>
            <div className="pull-left contact">
              <SiteLink className="mob_num" href="tel:08069029400">
                <span className="top-mobile">
                  <i className="fa fa-phone" />
                </span>
                <strong>08069029400</strong>
              </SiteLink>
              <SiteLink className="mob_email" href="mailto:info@onlinelegalindia.com">
                <span className="top-mobile">
                  <i className="fa fa-envelope" />
                </span>
                <strong>info@onlinelegalindia.com</strong>
              </SiteLink>
            </div>
            <div className="pull-right user_login">
              <h4>
                <SiteLink href="https://www.onlinelegalindia.in/customers/login">Already registered? Login now</SiteLink>
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
