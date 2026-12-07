/** Canonical site origin. Override with NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.nelsonautocare.com"
).replace(/\/$/, "");

export const SITE_NAME = "Nelson Auto Care";
export const SITE_TAGLINE = "Service is the Difference";

export const BUSINESS = {
  name: SITE_NAME,
  legalName: "Nelson Auto Care",
  telephone: "+1-608-787-5400",
  telephoneDisplay: "608-787-5400",
  email: "valvoline2006@gmail.com",
  streetAddress: "4131 Mormon Coulee Ct.",
  addressLocality: "La Crosse",
  addressRegion: "WI",
  postalCode: "54601",
  addressCountry: "US",
  areaServed: "La Crosse, WI",
  slogan: SITE_TAGLINE,
  priceRange: "$$",
  image: `${SITE_URL}/images/hero-shop.jpg`,
  logo: `${SITE_URL}/images/logo.png`,
  geo: {
    latitude: 43.77308,
    longitude: -91.21847,
  },
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  sameAs: [
    "https://www.google.com/search?q=Nelson%27s+Auto+Care&kgmid=/g/11mf16nxvw",
  ],
  googleReviewsUrl:
    "https://www.google.com/search?q=Nelson%27s+Auto+Care&kgmid=/g/11mf16nxvw#lrd=0x87fbff12c4c3797b:0x5f1a2d8c1c4fb4c8,1,,,,",
  googleWriteReviewUrl:
    "https://www.google.com/search?q=Nelson%27s+Auto+Care&kgmid=/g/11mf16nxvw#lrd=0x87fbff12c4c3797b:0x5f1a2d8c1c4fb4c8,3,,,",
};

/** Indexable public routes used by sitemap and robots. */
export const sitemapRoutes = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/brake-service", changeFrequency: "weekly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/site-map", changeFrequency: "monthly", priority: 0.3 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/ai-policy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/ai-readiness-service-index", changeFrequency: "monthly", priority: 0.4 },
];
