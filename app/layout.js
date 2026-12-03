import "@/styles/style.css";
import SiteChrome from "@/components/SiteChrome";
import Footer from "@/components/Footer";
import Callbar from "@/components/Callbar";
import SiteEffects from "@/components/SiteEffects";
import BodyClass from "@/components/BodyClass";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nelson Auto Care | Honest Auto Repair in La Crosse, WI",
    template: "%s",
  },
  description:
    "Honest auto repair in La Crosse, WI—maintenance, brakes, suspension, alignments, and inspections. Loaner cars available. Service is the Difference.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  // Pre-launch: do not index until explicitly re-enabled.
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  other: {
    "theme-color": "#000000",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <BodyClass />
        <SiteEffects>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <SiteChrome />
          {children}
          <Footer />
          <Callbar />
        </SiteEffects>
      </body>
    </html>
  );
}
