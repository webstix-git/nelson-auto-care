import HtmlMain from "@/components/HtmlMain";
import { getPageHtml } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("thank-you");

export default function Page() {
  const html = getPageHtml("thank-you");
  return <HtmlMain html={html} />;
}
