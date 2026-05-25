import { getSiteContent } from "@/lib/cms/fetchSiteContent";
import { HomePage } from "./router";

export default async function Page() {
  const content = await getSiteContent();
  return <HomePage initialContent={content} />;
}
