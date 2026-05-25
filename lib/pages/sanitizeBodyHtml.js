import { resolveAssetUrls } from "@/lib/pages/resolveAssetUrls";

/** Normalize legacy HTML for local rendering (keep images, fix asset paths). */
export function sanitizeBodyHtml(html = "") {
  if (!html) return "";

  let out = resolveAssetUrls(html);

  out = out.replace(/<img\b([^>]*)>/gi, (full, attrs) => {
    if (!/\bloading=/i.test(attrs)) {
      return `<img${attrs} loading="lazy">`;
    }
    return full;
  });

  return out;
}
