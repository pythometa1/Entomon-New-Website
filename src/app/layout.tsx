import type { Metadata, Viewport } from "next";
import { Inter, Orbitron } from "next/font/google";
import Script from "next/script";
import { SITE } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { OrganizationSchema, WebSiteSchema } from "@/components/schema/Organization";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  fallback: ["Noto Sans Devanagari", "sans-serif"],
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Pest Control in Pune — ${SITE.name} | ₹1,499 onwards | Govt-Licensed`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Book verified pest control in Pune today. Termite, cockroach, bedbug, mosquito treatments from ₹1,499. 5-yr warranty. Same-day service.",
  keywords: [
    "pest control pune",
    "termite control pune",
    "cockroach control pune",
    "bed bug treatment pune",
    "mosquito control pune",
    "pest control near me",
    "entomon pest solutions",
  ],
  applicationName: SITE.name,
  authors: [{ name: SITE.legalName }],
  category: "Pest Control Service",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: `Pest Control in Pune — ${SITE.name} | ₹1,499 onwards`,
    description:
      "Govt-licensed pest control across all Pune localities. 5-year warranty. Free inspection. Same-day service.",
    images: [
      {
        url: "/logo.webp",
        width: 512,
        height: 512,
        alt: SITE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Pest Control in Pune — ${SITE.name}`,
    description:
      "Govt-licensed pest control across all Pune localities. 5-year warranty. Free inspection.",
    images: ["/logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.json",
  verification: {
    google: "google8242cdbbe99b85f8",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2D6A4F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = SITE.analytics.ga4Id;
  return (
    <html lang="en-IN" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="font-sans antialiased min-h-screen bg-white text-body flex flex-col pb-16 md:pb-0">
        <OrganizationSchema />
        <WebSiteSchema />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyMobileCTA />

        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  custom_map: {
                    dimension1: 'service_type',
                    dimension2: 'location'
                  }
                });
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
