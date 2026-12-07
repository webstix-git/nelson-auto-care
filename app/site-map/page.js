import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getMeta, getPageHtml } from "@/lib/content";
import { buildPageMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata = buildPageMetadata("site-map");

export default function Page() {
  const html = getPageHtml("site-map");
  const meta = getMeta()["site-map"];
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: meta.title,
            description: meta.description,
            path: routes.siteMap,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Site Map", path: "/site-map" },
          ]),
        ]}
      />
      <HtmlMain html={html} />
    </>
  );
}
