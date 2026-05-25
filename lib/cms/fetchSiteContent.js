import { defaultSiteContent } from "./defaults";
import { normalizeSiteContent } from "./normalizeContent";

const API_URL = process.env.CMS_API_URL || process.env.NEXT_PUBLIC_CMS_API_URL || "http://localhost:4000";
const REVALIDATE_SECONDS = Number(process.env.CMS_REVALIDATE_SECONDS || 30);

export async function getSiteContent() {
  try {
    const res = await fetch(`${API_URL}/api/cms/public`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      return defaultSiteContent;
    }

    const data = await res.json();
    return normalizeSiteContent(data.content);
  } catch {
    return defaultSiteContent;
  }
}
