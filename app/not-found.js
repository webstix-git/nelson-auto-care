import HtmlMain from "@/components/HtmlMain";
import { getPageHtml } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("404");

export default function NotFound() {
  const html = getPageHtml("404");
  return <HtmlMain html={html} />;
}
