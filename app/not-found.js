import Link from "next/link";
import PublicPageShell from "@/components/layout/PublicPageShell";

export default function NotFound() {
  return (
    <PublicPageShell>
      <div className="oli-public-page route-not-found">
        <div className="container">
          <h1>Page not found</h1>
          <p>The page you are looking for does not exist or has been moved.</p>
          <Link href="/" className="oli-public-action">
            Back to Home
          </Link>
        </div>
      </div>
    </PublicPageShell>
  );
}
