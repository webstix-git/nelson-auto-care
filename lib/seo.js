import { getMeta } from "@/lib/content";
import { BUSINESS, SITE_NAME, SITE_URL } from "@/lib/site";
import { routes } from "@/lib/routes";

const pathBySlug = {
  home: routes.home,
  about: routes.about,
  services: routes.services,
  "brake-service": routes.brakeService,
  contact: routes.contact,
  "thank-you": routes.thankYou,
  "site-map": routes.siteMap,
  "privacy-policy": routes.privacyPolicy,
  "ai-policy": routes.aiPolicy,
  "ai-readiness-service-index": routes.aiReadiness,
  404: "/404",
};

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata(slug) {
  const meta = getMeta()[slug];
  if (!meta) {
    throw new Error(`Missing meta for slug: ${slug}`);
  }

  const path = pathBySlug[slug] || "/";
  const url = absoluteUrl(path);
  const noindex = slug === "thank-you" || slug === "404";
  const robots = noindex
    ? { index: false, follow: false }
    : { index: true, follow: true };

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
    },
    robots,
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: absoluteUrl("/images/hero-shop.jpg"),
          width: 916,
          height: 585,
          alt: `${SITE_NAME} shop in La Crosse, WI`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [absoluteUrl("/images/hero-shop.jpg")],
    },
    other: {
      "theme-color": "#000000",
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    url: SITE_URL,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    image: BUSINESS.image,
    logo: BUSINESS.logo,
    priceRange: BUSINESS.priceRange,
    slogan: BUSINESS.slogan,
    areaServed: {
      "@type": "City",
      name: "La Crosse",
      addressRegion: "WI",
      addressCountry: "US",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.addressLocality,
      addressRegion: BUSINESS.addressRegion,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: BUSINESS.openingHours.days,
        opens: BUSINESS.openingHours.opens,
        closes: BUSINESS.openingHours.closes,
      },
    ],
    sameAs: BUSINESS.sameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Auto repair services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Routine Maintenance",
            url: absoluteUrl("/services#maintenance"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Brake Service & Repair",
            url: absoluteUrl("/brake-service"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Suspension Services",
            url: absoluteUrl("/services#suspension"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Wheel Alignments",
            url: absoluteUrl("/services#alignments"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pre-Purchase Inspections",
            url: absoluteUrl("/services#inspections"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "State Inspections",
            url: absoluteUrl("/services#state"),
          },
        },
      ],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#business` },
    inLanguage: "en-US",
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function servicePageJsonLd({ name, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: BUSINESS.areaServed,
    serviceType: name,
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Nelson Auto Care",
    url: absoluteUrl(routes.contact),
    description:
      "Request service or visit Nelson Auto Care in La Crosse, WI.",
    mainEntity: { "@id": `${SITE_URL}/#business` },
  };
}

export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Nelson Auto Care",
    url: absoluteUrl(routes.about),
    description:
      "Meet Nelson Auto Care, a La Crosse shop built on honest pricing and quality repairs.",
    mainEntity: { "@id": `${SITE_URL}/#business` },
  };
}

export function webPageJsonLd({ name, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#business` },
    inLanguage: "en-US",
  };
}
