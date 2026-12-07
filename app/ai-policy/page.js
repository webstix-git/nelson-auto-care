import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getMeta, getPageHtml } from "@/lib/content";
import { buildPageMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata = buildPageMetadata("ai-policy");

export default function Page() {
  const html = getPageHtml("ai-policy");
  const meta = getMeta()["ai-policy"];
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: meta.title,
            description: meta.description,
            path: routes.aiPolicy,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "AI Policy", path: "/ai-policy" },
          ]),
        ]}
      />
      <HtmlMain html={html} />
    </>
  );
}
