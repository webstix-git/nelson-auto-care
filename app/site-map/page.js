import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getPageHtml } from "@/lib/content";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata("site-map");

export default function Page() {
  const html = getPageHtml("site-map");
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Site Map", path: "/site-map" },
        ])}
      />
      <HtmlMain html={html} />
    </>
  );
}
