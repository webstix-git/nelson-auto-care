import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getPageHtml } from "@/lib/content";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata("ai-policy");

export default function Page() {
  const html = getPageHtml("ai-policy");
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "AI Policy", path: "/ai-policy" },
        ])}
      />
      <HtmlMain html={html} />
    </>
  );
}
