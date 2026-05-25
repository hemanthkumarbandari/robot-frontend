"use client";

import { useEffect } from "react";
import PublicPageShell from "@/components/layout/PublicPageShell";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PublicPageShell>
      <div className="oli-public-page route-error">
        <div className="container">
          <h1>Something went wrong</h1>
          <p>We hit an unexpected error. Please try again.</p>
          <button type="button" className="oli-public-action" onClick={() => reset()}>
            Try again
          </button>
        </div>
      </div>
    </PublicPageShell>
  );
}
