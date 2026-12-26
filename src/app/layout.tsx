import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/data/siteConfig";
import {
  getOrganizationJsonLd,
  getSiteUrl,
  getWebsiteJsonLd,
} from "@/lib/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import "./globals.css";

const kalpurush = localFont({
  src: "../assets/fonts/Kalpurush.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-kalpurush",
  display: "swap",
});

const bccPurno = localFont({
  src: [
    {
      path: "../assets/fonts/BCCPurno-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/BCCPurno-Semibold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../assets/fonts/BCCPurno-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-bcc-purno",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.fullName} — ${siteConfig.motto}`,
    template: `%s | ${siteConfig.fullName}`,
  },
  description: siteConfig.description,
  keywords: [
    "সাহিত্য মঞ্চ",
    "শিবগঞ্জ সাহিত্য মঞ্চ",
    "সাহিত্য মঞ্চ শিবগঞ্জ চাঁপাইনবাবগঞ্জ",
    "চাঁপাইনবাবগঞ্জ সাহিত্য",
    "বাংলা কবিতা",
    "আঞ্চলিক ভাষা",
    "শেরশাবাদিয়া ভাষা",
    "গম্ভীরা ঐতিহ্য",
    "সাংস্কৃতিক সংগঠন",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/brand/logo.jpg",
    apple: "/assets/brand/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: "/",
    siteName: siteConfig.fullName,
    title: `${siteConfig.fullName} — ${siteConfig.motto}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.fullName} — ${siteConfig.motto}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = getOrganizationJsonLd();
  const webJsonLd = getWebsiteJsonLd();

  return (
    <html
      lang="bn"
      className={`${kalpurush.variable} ${bccPurno.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased selection:bg-tint selection:text-accent">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([orgJsonLd, webJsonLd]),
          }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
