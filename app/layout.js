import AnalyticsScripts from "@/components/scripts/AnalyticsScripts";
import LegacyStylesheets from "@/components/layout/LegacyStylesheets";
import "./globals.css";

export const metadata = {
  title: "Robo Online: Registration, GST, Compliance & Audit",
  description:
    "Robo Online is India's 1st & only platform for business registration, licences, compliance, GST, tax, audit, & legal (ODR) services—all under one roof.",
  keywords: "Robo Online",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.onlinelegalindia.com/",
  },
  openGraph: {
    type: "website",
    url: "https://www.onlinelegalindia.com/",
    title: "Robo Online: Registration, GST, Compliance & Audit",
    description:
      "Robo Online is India's 1st & only platform for business registration, licences, compliance, GST, tax, audit, & legal (ODR) services—all under one roof.",
    siteName: "Robo Online",
    locale: "en-IN",
    images: ["https://www.onlinelegalindia.com/images/onlinelegalindia-logo.webp"],
  },
  verification: {
    google: "1EclINBnVIp5Dx4tPz413O3HSO-hjbrUXpqfgBpe-zo",
    other: {
      "msvalidate.01": "BDB546F6117150996F440E37C2CA66EE",
      "yandex-verification": "3c4eed36ca962ae8",
    },
  },
  icons: {
    icon: "https://www.onlinelegalindia.com/icon/favicon.ico",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Robo Online",
  alternateName: "FastInfo",
  url: "https://www.onlinelegalindia.com/",
  logo: "https://www.onlinelegalindia.com/images/logo6-1.svg",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "08069029400",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "Hindi", "Bengali", "Tamil", "Telugu", "Kannada"],
    },
    {
      "@type": "ContactPoint",
      telephone: "08069029400",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["en", "Hindi", "Bengali", "Kannada", "Tamil", "Telugu"],
    },
  ],
  sameAs: [
    "https://www.facebook.com/OnlineLegalIndia/",
    "https://twitter.com/onlinelegalind",
    "https://www.instagram.com/online_legal_india/",
    "https://www.onlinelegalindia.com",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <head>
        <link rel="preconnect" href="https://www.onlinelegalindia.com" />
        <link rel="dns-prefetch" href="https://www.onlinelegalindia.com" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <LegacyStylesheets />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}
