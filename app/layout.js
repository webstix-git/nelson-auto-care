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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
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
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MFG32HS5"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var w=window.innerWidth||0;document.documentElement.style.setProperty("--chrome-h",(w<=640?148:w<=1100?132:158)+"px");if((window.scrollY||0)>60)document.documentElement.classList.add("is-scrolled");})();`,
          }}
        />
        <script
          defer
          data-site="9b94c208f7c14cc2"
          data-endpoint="https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/track-event"
          src="https://midwestfamilyportal.com/track.js"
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
