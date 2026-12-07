import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getMeta, getPageHtml } from "@/lib/content";
import { buildPageMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata = buildPageMetadata("privacy-policy");

export default function Page() {
  const html = getPageHtml("privacy-policy");
  const meta = getMeta()["privacy-policy"];
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: meta.title,
            description: meta.description,
            path: routes.privacyPolicy,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ]}
      />
      <HtmlMain html={html} />
    </>
  );
}
