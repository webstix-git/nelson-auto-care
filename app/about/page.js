import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getPageHtml } from "@/lib/content";
import {
  aboutPageJsonLd,
  buildPageMetadata,
  breadcrumbJsonLd,
  localBusinessJsonLd,
} from "@/lib/seo";

export const metadata = buildPageMetadata("about");

export default function Page() {
  const html = getPageHtml("about");
  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd(),
          aboutPageJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
        ]}
      />
      <HtmlMain html={html} />
    </>
  );
}
