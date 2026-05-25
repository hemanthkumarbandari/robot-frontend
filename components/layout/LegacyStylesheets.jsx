/**
 * Legacy site CSS is served from /public/css via link tags.
 * Bundling via @import in globals.css fails PostCSS on all_scond.css
 * (@import order + broken relative image paths).
 */
/* eslint-disable @next/next/no-css-tags */
export default function LegacyStylesheets() {
  return (
    <>
      <link rel="stylesheet" href="/css/bootstrap.css" />
      <link rel="stylesheet" href="/css/Roboto.css" />
      <link rel="stylesheet" href="/css/Popins.css" />
      <link rel="stylesheet" href="/css/all_scond.css" />
      <link rel="stylesheet" href="/css/custom-home-modification.css" />
      <link rel="stylesheet" href="/css/inline-styles.css" />
      <link rel="stylesheet" href="/css/trademark-registration.css" />
      <link rel="stylesheet" href="/css/oli-service-pages.css" />
      <link rel="stylesheet" href="/css/oli-category-pages.css" />
      <link rel="stylesheet" href="/css/oli-layout.css" />
      <link rel="stylesheet" href="/css/oli-ui-fixes.css" />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@5.13.0/css/all.min.css"
      />
      <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons" />
    </>
  );
}
