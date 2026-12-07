import HtmlMain from "@/components/HtmlMain";
import JsonLd from "@/components/JsonLd";
import { getPageHtml } from "@/lib/content";
import {
  buildPageMetadata,
  localBusinessJsonLd,
  websiteJsonLd,
  breadcrumbJsonLd,
} from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata("home"),
  verification: {
    google: "j9BqJitLtvwDHv7AjiTiEEMVTEfCDq5RRAg_DvgjHb0",
  },
};

export default function HomePage() {
  const html = getPageHtml("home");
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/hero-mechanic.webp"
        type="image/webp"
        fetchPriority="high"
      />
      <JsonLd
        data={[
          localBusinessJsonLd(),
          websiteJsonLd(),
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
        ]}
      />
      <HtmlMain html={html} />
    </>
  );
}
