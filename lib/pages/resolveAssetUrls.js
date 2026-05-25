const LIVE_ORIGIN = "https://www.onlinelegalindia.com";

/** Turn root-relative asset paths into live-site URLs so images/CSS load locally. */
export function resolveAssetUrls(html = "") {
  if (!html) return "";

  let out = html;

  out = out.replace(/\bsrc=["'](\/[^"']+)["']/gi, (_, path) => `src="${LIVE_ORIGIN}${path}"`);
  out = out.replace(
    /\bsrc=["'](?!https?:|\/\/|\/|data:)([^"']+)["']/gi,
    (_, path) => `src="${LIVE_ORIGIN}/${path.replace(/^\//, "")}"`,
  );
  out = out.replace(/\bhref=["'](\/images\/[^"']+)["']/gi, (_, path) => `href="${LIVE_ORIGIN}${path}"`);
  out = out.replace(
    /\bhref=["'](?!https?:|\/\/|\/|#|mailto:|tel:)(images\/[^"']+)["']/gi,
    (_, path) => `href="${LIVE_ORIGIN}/${path}"`,
  );
  out = out.replace(/\burl\((['"]?)(\/[^'")]+)\1\)/gi, (_, quote, path) => `url(${quote || '"'}${LIVE_ORIGIN}${path}${quote || '"'})`);
  out = out.replace(/\bdata-src=["'](\/[^"']+)["']/gi, (_, path) => `data-src="${LIVE_ORIGIN}${path}"`);
  out = out.replace(/\bsrcset=["']([^"']+)["']/gi, (_, srcset) => {
    const resolved = srcset
      .split(",")
      .map((part) => {
        const trimmed = part.trim();
        const [url, descriptor] = trimmed.split(/\s+/, 2);
        if (url.startsWith("/")) {
          return `${LIVE_ORIGIN}${url}${descriptor ? ` ${descriptor}` : ""}`;
        }
        return trimmed;
      })
      .join(", ");
    return `srcset="${resolved}"`;
  });

  return out;
}
