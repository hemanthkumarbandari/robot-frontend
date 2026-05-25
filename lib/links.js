/** Convert live-site absolute URLs to local app paths. */
export function toLocalPath(href) {
  if (!href) return "/";
  if (href.startsWith("/")) return href.endsWith("/") ? href : `${href}/`;
  try {
    const url = new URL(href);
    if (url.hostname === "www.onlinelegalindia.com" || url.hostname === "onlinelegalindia.com") {
      const p = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
      return p || "/";
    }
  } catch {
    /* external or relative */
  }
  return href;
}
