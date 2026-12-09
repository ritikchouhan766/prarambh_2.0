import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SITE } from "@/lib/constants";
import { jsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const googleVerificationToken = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: {
    default: "Prarambh | Child Rehabilitation Centre in Jodhpur, Rajasthan",
    template: "%s | Prarambh Child Rehabilitation Centre",
  },
  description:
    "Prarambh Child Rehabilitation Centre provides pediatric physiotherapy, speech therapy, occupational therapy, behaviour support, special education and child counseling in Jodhpur, Rajasthan.",
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  category: "health",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "48x48" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-144x144.png", type: "image/png", sizes: "144x144" },
      { url: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Prarambh | Child Rehabilitation Centre in Jodhpur",
    description:
      "Pediatric physiotherapy, speech therapy, occupational therapy and child rehabilitation services in Jodhpur, Rajasthan.",
    siteName: "Prarambh",
    url: "https://www.prarambhrehab.in/",
    ...(SITE_URL
      ? {
          images: [
            {
              url: `${SITE_URL}/images/prarambh-social-sharing.jpg`,
              width: 1200,
              height: 630,
              alt: "Prarambh Child Rehabilitation Centre — Jodhpur",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Prarambh | Child Rehabilitation Centre in Jodhpur",
    description:
      "Pediatric physiotherapy, speech therapy, occupational therapy and child rehabilitation services in Jodhpur, Rajasthan.",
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
  verification: googleVerificationToken
    ? { google: googleVerificationToken }
    : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organization = {
    "@context": "https://schema.org",
    "@type": ["Organization", "MedicalBusiness", "LocalBusiness"],
    ...(SITE_URL ? { "@id": `${SITE_URL}/#organization` } : {}),
    name: "Prarambh Child Rehabilitation Centre",
    alternateName: [
      "Prarambh",
      "Prarambh Child Rehabilitation Centre",
      "Prarambh Rehab",
    ],
    url: "https://www.prarambhrehab.in/",
    logo: "https://www.prarambhrehab.in/favicon-192x192.png",
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "House no 45A, Golf Course Park Rd, near KV School, Airforce",
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      postalCode: SITE.postalCode,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Jodhpur" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "Country", name: "India" },
    ],
    hasMap: SITE.mapShareLink,
    sameAs: ["https://www.instagram.com/prarambh_rehab_jodhpur24/"],
  };

  return (
    <html
      lang="en-IN"
      className={manrope.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head suppressHydrationWarning />
      <body className="antialiased bg-white text-body">
        <script
          suppressHydrationWarning
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd([organization]) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
