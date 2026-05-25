"use client";

import { createContext, useContext } from "react";
import { defaultSiteContent } from "@/lib/cms/defaults";

const SiteContentContext = createContext(defaultSiteContent);

export function SiteContentProvider({ content, children }) {
  return (
    <SiteContentContext.Provider value={content || defaultSiteContent}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}

export function useSiteSection(section) {
  const content = useSiteContent();
  return content?.[section];
}
