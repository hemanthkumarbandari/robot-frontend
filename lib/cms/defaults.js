import {
  heroQuickLinks,
  services,
  videos,
  whyUsItems,
  associatedLogos,
  eventsGallery,
  founderMediaBlocks,
} from "@/data/heroLinks";
import { innerNavLinks, mainNavItems } from "@/data/navigation";
import {
  footerLinkGroups,
  socialLinks,
  quickLinks,
  bottomMenuLinks,
  footerDisclaimer,
} from "@/data/footerLinks";

export const defaultSiteContent = {
  hero: {
    badge: "India's 1st ",
    title: "All-in-One Platform for",
    titleHighlight: "Business Registration, Compliance, HR & Legal Tech",
    bannerImage:
      "https://www.onlinelegalindia.com/images/home-modification-new/sourav-ganguly-oli-banner.webp",
    quickLinks: heroQuickLinks,
  },
  about: {
    image: "https://www.onlinelegalindia.com/images/home-modification-new/about-saurabh-shukla-new.webp",
    imageAlt: "Mr. Saurabh Shukla",
    title: "About Robo Online",
    introHtml:
      '<span class="highlight_orange">Robo Online</span> is a brand of FastInfo Legal Services Pvt. Ltd., registered under the Companies Act, 2013.',
    description:
      "Our core panel consists of diligent professionals, all under one roof. They provide solution to all the individual, business person, corporate body and others for the issues faced by them in their everyday life.",
    highlight:
      "Robo Online is India's 1st & only all-in-one platform, that provides business registration, licences, GST & tax, regulatory compliance, ODR-enabled legal support, audit, HR & payroll, all under one roof.",
  },
  services,
  videos,
  whyUsItems,
  associatedLogos,
  eventsGallery,
  founderMediaBlocks,
  navigation: { innerNavLinks, mainNavItems },
  footer: {
    footerLinkGroups,
    socialLinks,
    quickLinks,
    bottomMenuLinks,
    disclaimer: footerDisclaimer,
  },
  siteSettings: {
    phone: "8069029594",
    phoneDisplay: "8069029594",
    servicesHeading: "Our Services",
    marqueeVisible: false,
    marqueeText: "Celebrating India's Win! Get 15% off | Code: INDT20",
  },
};
