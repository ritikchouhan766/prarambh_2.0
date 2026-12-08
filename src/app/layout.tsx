import type { Metadata } from "next";
import "./globals.css";
import brandIcon from "@/assets/hero/logo.svg";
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

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: {
    default: "Prarambh Rehabilitation Centre | Jodhpur",
    template: "%s | Prarambh Jodhpur",
  },
  description:
    "Prarambh Rehabilitation Centre provides child physiotherapy, speech and language therapy, occupational therapy, behaviour support, special education and psychological counselling in Jodhpur, Rajasthan.",
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  category: "health",
  icons: { icon: brandIcon.src },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Prarambh Rehabilitation Centre | Jodhpur",
    description:
      "Child rehabilitation and pediatric therapy services in Jodhpur, Rajasthan.",
    siteName: SITE_NAME,
    ...(SITE_URL ? { url: SITE_URL } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Prarambh Rehabilitation Centre | Jodhpur",
    description:
      "Child rehabilitation and pediatric therapy services in Jodhpur, Rajasthan.",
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
    name: SITE_NAME,
    alternateName: "Prarambh Child Rehabilitation Center",
    url: SITE_URL || undefined,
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

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    inLanguage: "en-IN",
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
          dangerouslySetInnerHTML={{ __html: jsonLd([organization, website]) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
