import { SITE_URL, sitemapRoutes } from "@/lib/site";

export default function sitemap() {
  const lastModified = new Date();

  return sitemapRoutes.map((route) => ({
    url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
