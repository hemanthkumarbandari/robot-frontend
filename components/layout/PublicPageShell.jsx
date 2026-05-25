"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { SiteContentProvider } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";
import { AppShell } from "@/app/router";

const Footer = dynamic(() => import("@/components/layout/Footer"), { ssr: true });
const FooterBottom = dynamic(() => import("@/components/layout/FooterBottom"), { ssr: true });
const StickyPhone = dynamic(() => import("@/components/layout/StickyPhone"), { ssr: true });

export default function PublicPageShell({ children }) {
  return (
    <SiteContentProvider content={defaultSiteContent}>
      <AppShell>
        {children}
        <Suspense fallback={<div className="skeleton-spacer" aria-hidden="true" style={{ minHeight: 200 }} />}>
          <Footer />
        </Suspense>
        <StickyPhone />
        <Suspense fallback={<div className="skeleton-spacer" aria-hidden="true" />}>
          <FooterBottom />
        </Suspense>
      </AppShell>
    </SiteContentProvider>
  );
}
