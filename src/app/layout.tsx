import type { Metadata } from "next";
import { Noto_Serif_Bengali, Tiro_Bangla } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const tiroBangla = Tiro_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-tiro-bangla",
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://sahittomoncho-shibganj.vercel.app"
  ),
  title: {
    default: `${siteConfig.fullName} — ${siteConfig.motto}`,
    template: `%s | ${siteConfig.fullName}`,
  },
  description: siteConfig.description,
  keywords: [
    "সাহিত্য মঞ্চ",
    "শিবগঞ্জ সাহিত্য মঞ্চ",
    "চাঁপাইনবাবগঞ্জ সাহিত্য",
    "বাংলা কবিতা",
    "আঞ্চলিক ভাষা",
    "গম্ভীরা ঐতিহ্য",
    "সাংস্কৃতিক সংগঠন",
  ],
  icons: {
    icon: "/assets/brand/logo.jpg",
    apple: "/assets/brand/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: siteConfig.fullName,
    title: `${siteConfig.fullName} — ${siteConfig.motto}`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.heroImagePath,
        width: 1200,
        height: 800,
        alt: siteConfig.fullName,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${tiroBangla.variable} ${notoSerifBengali.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased selection:bg-tint selection:text-accent">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
