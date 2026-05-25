"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Suspense } from "react";

import { SiteContentProvider, useSiteContent } from "@/components/providers/SiteContentProvider";
import TopHeader from "@/components/layout/TopHeader";
import MarqueeBanner from "@/components/layout/MarqueeBanner";
import Navbar from "@/components/layout/Navbar";
import StickyPhone from "@/components/layout/StickyPhone";
import AlternativeContactModal from "@/components/modals/AlternativeContactModal";
import TrackingScripts from "@/components/scripts/TrackingScripts";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";

function SectionLoader({ minHeight = 100 }) {
  return <div aria-hidden="true" className="route-section-loader" style={{ minHeight }} />;
}

const ServicesSection = dynamic(() => import("@/components/sections/ServicesSection"), {
  loading: () => <SectionLoader minHeight={400} />,
});

const ExpertiseSection = dynamic(() => import("@/components/sections/ExpertiseSection"), {
  loading: () => <SectionLoader minHeight={320} />,
});

const OdrUpgradeSection = dynamic(() => import("@/components/sections/OdrUpgradeSection"), {
  loading: () => <SectionLoader minHeight={280} />,
});

const MeetFounderSection = dynamic(() => import("@/components/sections/MeetFounderSection"), {
  loading: () => <SectionLoader minHeight={320} />,
});

const FounderSection = dynamic(() => import("@/components/sections/FounderSection"), {
  loading: () => <SectionLoader minHeight={360} />,
});

const EventsGallerySection = dynamic(() => import("@/components/sections/EventsGallerySection"), {
  loading: () => <SectionLoader minHeight={240} />,
});

const AssociatedCarousel = dynamic(() => import("@/components/ui/AssociatedCarousel"), {
  loading: () => <SectionLoader minHeight={120} />,
});

const WhyUsSection = dynamic(() => import("@/components/sections/WhyUsSection"), {
  loading: () => <SectionLoader minHeight={320} />,
});

const Footer = dynamic(() => import("@/components/layout/Footer"), {
  loading: () => <SectionLoader minHeight={200} />,
});

const FooterBottom = dynamic(() => import("@/components/layout/FooterBottom"), {
  loading: () => <SectionLoader minHeight={80} />,
});

function StickyPhoneLink() {
  const content = useSiteContent();
  const phone = content?.siteSettings?.phone || "8069029594";
  return (
    <Link href={`tel:${phone}`} className="new_mobile_number_hide">
      {content?.siteSettings?.phoneDisplay || phone}
    </Link>
  );
}

export function AppShell({ children }) {
  return (
    <>
      <StickyPhoneLink />

      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-MBJ86P3F"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>

      <AlternativeContactModal />
      <TrackingScripts />

      <header className="site-shell-header" role="banner">
        <TopHeader />
        <MarqueeBanner />
        <Navbar />
      </header>

      <main id="main-content">{children}</main>
    </>
  );
}

export function HomePage({ initialContent }) {
  return (
    <SiteContentProvider content={initialContent}>
      <HomePageInner />
    </SiteContentProvider>
  );
}

function HomePageInner() {
  return (
    <AppShell>
      <HeroSection />
      <AboutSection />

      <Suspense fallback={<SectionLoader minHeight={400} />}>
        <ServicesSection />
      </Suspense>
      <Suspense fallback={<SectionLoader minHeight={320} />}>
        <ExpertiseSection />
      </Suspense>
      <Suspense fallback={<SectionLoader minHeight={280} />}>
        <OdrUpgradeSection />
      </Suspense>
      <Suspense fallback={<SectionLoader minHeight={320} />}>
        <MeetFounderSection />
      </Suspense>
      <Suspense fallback={<SectionLoader minHeight={360} />}>
        <FounderSection />
      </Suspense>
      <Suspense fallback={<SectionLoader minHeight={240} />}>
        <EventsGallerySection />
      </Suspense>
      <Suspense fallback={<SectionLoader minHeight={120} />}>
        <AssociatedCarousel />
      </Suspense>
      <Suspense fallback={<SectionLoader minHeight={320} />}>
        <WhyUsSection />
      </Suspense>

      <Suspense fallback={<SectionLoader minHeight={200} />}>
        <Footer />
      </Suspense>
      <StickyPhone />
      <Suspense fallback={<SectionLoader minHeight={80} />}>
        <FooterBottom />
      </Suspense>
    </AppShell>
  );
}
