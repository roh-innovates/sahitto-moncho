import type { Metadata } from "next";
import { GalleryView } from "@/components/GalleryView";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageOgImageUrl } from "@/lib/seo";

const galleryOgImage = buildPageOgImageUrl({
  badge: "স্মৃতির সংগ্রহশালা",
  title: "গ্যালারি — স্থিরচিত্র ও দৃশ্য-শ্রাব্য সম্ভার",
  meta: "প্রতিষ্ঠাবার্ষিকী · সংবর্ধনা · সাহিত্য আড্ডা ও সাংস্কৃতিক সন্ধ্যা",
  subtitle:
    "সাহিত্য মঞ্চ, শিবগঞ্জের বিভিন্ন সাংস্কৃতিক অনুষ্ঠান, মোড়ক উন্মোচন ও সাহিত্য আড্ডার আলোকচিত্র।",
  image: "/assets/generated/cultural-instruments.webp",
  tone: "accent",
});

export const metadata: Metadata = {
  title: "গ্যালারি — স্থিরচিত্র ও দৃশ্য-শ্রাব্য সম্ভার",
  description:
    "সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জের প্রতিষ্ঠাবার্ষিকী, সংবর্ধনা, সাহিত্য আড্ডা ও সাংস্কৃতিক আয়োজনের স্থিরচিত্র ও দৃশ্য-শ্রাব্য সংগ্রহশালা।",
  alternates: { canonical: "/gallery" },
  openGraph: {
    url: "/gallery",
    title: "গ্যালারি — স্থিরচিত্র ও দৃশ্য-শ্রাব্য সম্ভার | সাহিত্য মঞ্চ",
    description:
      "প্রতিষ্ঠাবার্ষিকী, সংবর্ধনা, সাহিত্য আড্ডা ও সাংস্কৃতিক আয়োজনের আলোকচিত্র ও ভিডিও সংগ্রহ।",
    images: [{ url: galleryOgImage, width: 1200, height: 630, alt: "গ্যালারি — সাহিত্য মঞ্চ" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [galleryOgImage],
  },
};

export default function GalleryPage() {
  return (
    <div>
      <section className="editorial-paper-bg border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs
            className="mb-4"
            items={[{ label: "নীড়", href: "/" }, { label: "গ্যালারি" }]}
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-surface border border-accent/20 px-3 py-1 rounded-full">
              স্মৃতির সংগ্রহশালা
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif-bn font-bold text-ink">
              গ্যালারি — স্থিরচিত্র ও দৃশ্য-শ্রাব্য সম্ভার
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              প্রতিষ্ঠাবার্ষিকী উৎসব, বইয়ের মোড়ক উন্মোচন, গুণীজন সংবর্ধনা, সাহিত্য আড্ডা ও
              সাংস্কৃতিক সন্ধ্যার আলোকচিত্র ও ভিডিও সংগ্রহ।
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <GalleryView />
      </section>
    </div>
  );
}
