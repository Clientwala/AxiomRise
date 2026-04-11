import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IT Solutions Singapore | IT Consulting & Managed Services - Axiom Rise",
  description: "Axiom Rise is your trusted partner for advanced IT Solutions in Singapore. We specialize in Managed IT Services, Resource Augmentation, and comprehensive SME IT Support.",
  keywords: ["IT Solution Singapore", "IT Solutions Singapore", "Axiom Rise", "AxiomRise", "IT Consulting Singapore", "Managed IT Services", "SME IT Support Singapore", "Advanced SEO"],
  authors: [{ name: "Axiom Rise Pte. Ltd." }],
  creator: "Axiom Rise",
  publisher: "Axiom Rise Pte. Ltd.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_SG",
    url: "https://axiomrise.sg",
    title: "IT Solutions Singapore | IT Consulting & Managed Services - Axiom Rise",
    description: "Empowering SMEs in Singapore with Intelligent IT Solutions. Advanced IT consulting, augmented resources, and reliable support from Axiom Rise.",
    siteName: "Axiom Rise",
    images: [{
      url: "https://axiomrise.sg/logo.png",
      width: 800,
      height: 600,
      alt: "Axiom Rise Identity Logo"
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Solutions Singapore | Axiom Rise",
    description: "Empowering SMEs in Singapore with intelligent, human-centered technology and IT solutions.",
    images: ["https://axiomrise.sg/logo.png"],
  },
  alternates: {
    canonical: 'https://axiomrise.sg',
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
    other: {
      rel: 'apple-touch-icon-precomposed',
      url: '/icon.png',
    },
  },
};

import CookieBanner from "@/components/CookieBanner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Axiom Rise Pte. Ltd.",
    "alternateName": ["Axiom", "AxiomRise", "Axiom Rise SG"],
    "url": "https://axiomrise.sg",
    "logo": "https://axiomrise.sg/icon.png",
    "image": "https://axiomrise.sg/icon.png",
    "description": "Premium IT Solutions and Consulting Services for SMEs in Singapore.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Singapore",
      "addressCountry": "SG"
    },
    "sameAs": [
      "https://axiomrise.sg"
    ]
  };

  const navSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "SiteNavigationElement",
        "position": 1,
        "name": "About Axiom Rise",
        "url": "https://axiomrise.sg/#about"
      },
      {
        "@type": "SiteNavigationElement",
        "position": 2,
        "name": "IT Solutions & Services",
        "url": "https://axiomrise.sg/#services"
      },
      {
        "@type": "SiteNavigationElement",
        "position": 3,
        "name": "Industries Supported",
        "url": "https://axiomrise.sg/#industries"
      },
      {
        "@type": "SiteNavigationElement",
        "position": 4,
        "name": "Contact Us",
        "url": "https://axiomrise.sg/#contact"
      }
    ]
  };

  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(navSchema) }}
        />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
