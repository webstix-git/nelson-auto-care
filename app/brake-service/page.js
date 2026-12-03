import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getPageHtml, getMeta } from "@/lib/content";
import {
  buildPageMetadata,
  breadcrumbJsonLd,
  localBusinessJsonLd,
  servicePageJsonLd,
} from "@/lib/seo";

export const metadata = buildPageMetadata("brake-service");

export default function Page() {
  const html = getPageHtml("brake-service");
  const meta = getMeta()["brake-service"];
  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd(),
          servicePageJsonLd({
            name: "Brake Service & Repair",
            description: meta.description,
            path: "/brake-service",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Brake Service & Repair", path: "/brake-service" },
          ]),
        ]}
      />
      <HtmlMain html={html} />
    </>
  );
}
