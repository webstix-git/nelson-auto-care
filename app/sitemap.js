import { absoluteUrl } from "@/lib/seo";
import { sitemapRoutes } from "@/lib/site";

/** @returns {import('next').MetadataRoute.Sitemap} */
export default function sitemap() {
  const lastModified = new Date();

  return sitemapRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
