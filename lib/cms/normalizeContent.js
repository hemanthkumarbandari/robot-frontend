import { defaultSiteContent } from "./defaults";

/** Coerce CMS values into arrays (handles JSON strings, objects, null). */
export function ensureArray(value, fallback = []) {
  if (Array.isArray(value)) return value;
  if (value == null || value === "") return fallback;

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return fallback;
    }
  }

  if (typeof value === "object") {
    const vals = Object.values(value);
    if (vals.length && vals.every((v) => v && typeof v === "object")) return vals;
  }

  return fallback;
}

export function normalizeSiteContent(cmsContent) {
  if (!cmsContent || typeof cmsContent !== "object") {
    return defaultSiteContent;
  }

  const navigation = {
    ...defaultSiteContent.navigation,
    ...(cmsContent.navigation || {}),
  };
  navigation.mainNavItems = ensureArray(
    navigation.mainNavItems,
    defaultSiteContent.navigation.mainNavItems
  );
  navigation.innerNavLinks = ensureArray(
    navigation.innerNavLinks,
    defaultSiteContent.navigation.innerNavLinks
  );

  const footer = {
    ...defaultSiteContent.footer,
    ...(cmsContent.footer || {}),
  };
  footer.footerLinkGroups = ensureArray(
    footer.footerLinkGroups,
    defaultSiteContent.footer.footerLinkGroups
  );
  footer.socialLinks = ensureArray(footer.socialLinks, defaultSiteContent.footer.socialLinks);
  footer.quickLinks = ensureArray(footer.quickLinks, defaultSiteContent.footer.quickLinks);
  footer.bottomMenuLinks = ensureArray(
    footer.bottomMenuLinks,
    defaultSiteContent.footer.bottomMenuLinks
  );

  const hero = {
    ...defaultSiteContent.hero,
    ...(cmsContent.hero || {}),
  };
  hero.quickLinks = ensureArray(hero.quickLinks, defaultSiteContent.hero.quickLinks);

  return {
    ...defaultSiteContent,
    ...cmsContent,
    hero,
    about: { ...defaultSiteContent.about, ...(cmsContent.about || {}) },
    services: ensureArray(cmsContent.services, defaultSiteContent.services),
    videos: ensureArray(cmsContent.videos, defaultSiteContent.videos),
    whyUsItems: ensureArray(cmsContent.whyUsItems, defaultSiteContent.whyUsItems),
    associatedLogos: ensureArray(cmsContent.associatedLogos, defaultSiteContent.associatedLogos),
    eventsGallery: ensureArray(cmsContent.eventsGallery, defaultSiteContent.eventsGallery),
    founderMediaBlocks: ensureArray(
      cmsContent.founderMediaBlocks,
      defaultSiteContent.founderMediaBlocks
    ),
    navigation,
    footer,
    siteSettings: { ...defaultSiteContent.siteSettings, ...(cmsContent.siteSettings || {}) },
  };
}
