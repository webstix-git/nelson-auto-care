import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getPageHtml } from "@/lib/content";
import {
  buildPageMetadata,
  breadcrumbJsonLd,
  contactPageJsonLd,
  localBusinessJsonLd,
} from "@/lib/seo";

export const metadata = buildPageMetadata("contact");

export default function Page() {
  const html = getPageHtml("contact");
  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd(),
          contactPageJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ]),
        ]}
      />
      <HtmlMain html={html} />
    </>
  );
}
