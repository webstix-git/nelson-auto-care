import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getPageHtml, getMeta } from "@/lib/content";
import {
  buildPageMetadata,
  breadcrumbJsonLd,
  localBusinessJsonLd,
  servicePageJsonLd,
} from "@/lib/seo";

export const metadata = buildPageMetadata("services");

export default function Page() {
  const html = getPageHtml("services");
  const meta = getMeta().services;
  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd(),
          servicePageJsonLd({
            name: "Auto Repair Services",
            description: meta.description,
            path: "/services",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <HtmlMain html={html} />
    </>
  );
}
