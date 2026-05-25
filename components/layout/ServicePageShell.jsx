"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { SiteContentProvider } from "@/components/providers/SiteContentProvider";
import { AppShell } from "@/app/router";

const Footer = dynamic(() => import("@/components/layout/Footer"), { ssr: true });
const FooterBottom = dynamic(() => import("@/components/layout/FooterBottom"), { ssr: true });
const StickyPhone = dynamic(() => import("@/components/layout/StickyPhone"), { ssr: true });

function Loader({ h = 80 }) {
  const style = { minHeight: h };
  return <div aria-hidden="true" className="skeleton-spacer" style={style} />;
}

export default function ServicePageShell({ children, initialContent }) {
  return (
    <SiteContentProvider content={initialContent}>
      <AppShell>
        {children}
        <Suspense fallback={<Loader h={200} />}>
          <Footer />
        </Suspense>
        <StickyPhone />
        <Suspense fallback={<Loader />}>
          <FooterBottom />
        </Suspense>
      </AppShell>
    </SiteContentProvider>
  );
}
