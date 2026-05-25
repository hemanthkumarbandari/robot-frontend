import Link from "next/link";
import { toLocalPath } from "@/lib/links";

export default function SiteLink({ href, children, target, className, ...rest }) {
  const local = toLocalPath(href);
  const isExternal = typeof local === "string" && (local.startsWith("http") || local.startsWith("mailto:") || local.startsWith("tel:"));

  if (isExternal) {
    return (
      <a href={local} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} className={className} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={local} className={className} {...rest}>
      {children}
    </Link>
  );
}
