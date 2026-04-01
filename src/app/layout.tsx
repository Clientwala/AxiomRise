import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Axiom Rise | IT Consulting & Managed Services in Singapore",
  description: "Axiom Rise is a trusted IT partner for SMEs in Singapore and ASEAN. We specialize in IT Resource Augmentation, Managed Services, and IT Helpdesk Support.",
  keywords: ["IT Consulting Singapore", "Managed IT Services", "IT Resource Augmentation", "SME IT Support Singapore", "Cybersecurity Singapore", "Axiom Rise", "AxiomRise"],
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
    title: "Axiom Rise | IT Consulting & Managed Services",
    description: "Empowering SMEs with Intelligent IT Solutions. IT Resource Augmentation, IT Support, and Managed Services tailored for you.",
    siteName: "Axiom Rise",
    images: [{
      url: "/logo.png",
      width: 800,
      height: 600,
      alt: "Axiom Rise Logo"
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axiom Rise | IT Consulting & Managed Services",
    description: "Empowering SMEs in Singapore with practical, human-centered technology services.",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: 'https://axiomrise.sg',
  },
};

import CookieBanner from "@/components/CookieBanner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
