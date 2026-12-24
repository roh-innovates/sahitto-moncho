import type { Metadata } from "next";
import { GalleryView } from "@/components/GalleryView";

export const metadata: Metadata = {
  title: "গ্যালারি — স্থিরচিত্র ও দৃশ্য-শ্রাব্য সম্ভার",
  description:
    "সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জের প্রতিষ্ঠাবার্ষিকী, সংবর্ধনা, সাহিত্য আড্ডা ও সাংস্কৃতিক আয়োজনের স্থিরচিত্র ও দৃশ্য-শ্রাব্য সংগ্রহশালা।",
};

export default function GalleryPage() {
  return (
    <div>
      <section className="editorial-paper-bg border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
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
