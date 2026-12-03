import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getPageHtml } from "@/lib/content";
import { buildPageMetadata, breadcrumbJsonLd, localBusinessJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata("ai-readiness-service-index");

export default function Page() {
  const html = getPageHtml("ai-readiness-service-index");
  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "AI Readiness Service Index", path: "/ai-readiness-service-index" },
          ]),
        ]}
      />
      <HtmlMain html={html} />
    </>
  );
}
