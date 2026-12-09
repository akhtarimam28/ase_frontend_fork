import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import { CONTACT_INFO } from "./lib/site-structure";
import { DISTRICTS } from "./lib/locations-data";
import { SITE_URL, SITE_NAME } from "./lib/seo";
import { businessSchema, graph, websiteSchema } from "./lib/schema";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
});

const DESCRIPTION =
  "Astral Solar and Engineering designs, installs and maintains residential, commercial and industrial solar systems in Ranchi and all 24 districts of Jharkhand.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Astral Solar and Engineering | Solar Company in Ranchi, Jharkhand", template: "%s | Astral Solar Ranchi" },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["solar company Ranchi", "rooftop solar Jharkhand", "PM Surya Ghar subsidy Jharkhand", "solar panel installation Ranchi", "on-grid solar", "hybrid solar", "solar pump Jharkhand", ...DISTRICTS.map((d) => `solar installation ${d.label}`)],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", url: "/", siteName: SITE_NAME, images: ["/logo/rectangle.jpg"], description: DESCRIPTION },
  twitter: { card: "summary_large_image", site: "@solarastralengg", images: ["/logo/rectangle.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { telephone: true, email: true, address: true },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  other: {
    "geo.region": "IN-JH",
    "geo.placename": "Ranchi",
    "geo.position": `${CONTACT_INFO.geo.lat};${CONTACT_INFO.geo.lng}`,
    ICBM: `${CONTACT_INFO.geo.lat}, ${CONTACT_INFO.geo.lng}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-16 lg:pb-0">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph(businessSchema(), websiteSchema())) }} />
        {children}
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  );
}
