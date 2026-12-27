import type { Metadata } from "next";
import { SahityaExplorer } from "@/components/SahityaExplorer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageOgImageUrl } from "@/lib/seo";

const sahityaOgImage = buildPageOgImageUrl({
  badge: "অনলাইন সাহিত্য পত্রিকা",
  title: "সাহিত্য পাতা — কবিতা, গল্প, প্রবন্ধ ও আঞ্চলিক সাহিত্য",
  meta: "কবিতা · ছোটগল্প · প্রবন্ধ · সাক্ষাৎকার · আঞ্চলিক ভাষা ও গম্ভীরা · বই আলোচনা",
  subtitle:
    "সাহিত্য মঞ্চ, শিবগঞ্জের অনলাইন সাহিত্য পাতায় নির্বাচিত লেখা পড়ুন অথবা নিজের মৌলিক লেখা পাঠান।",
  image: "/assets/generated/lit-kobita.webp",
  tone: "accent",
});

export const metadata: Metadata = {
  title: "সাহিত্য পাতা",
  description:
    "সাহিত্য মঞ্চ, শিবগঞ্জের অনলাইন সাহিত্য পত্রিকা — কবিতা, ছোটগল্প, প্রবন্ধ, বই আলোচনা ও চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা ও গম্ভীরা ঐতিহ্য।",
  alternates: { canonical: "/sahitya" },
  openGraph: {
    url: "/sahitya",
    title: "সাহিত্য পাতা | সাহিত্য মঞ্চ, শিবগঞ্জ",
    description:
      "কবিতা, ছোটগল্প, প্রবন্ধ, বই আলোচনা ও চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা ও গম্ভীরা ঐতিহ্য।",
    images: [{ url: sahityaOgImage, width: 1200, height: 630, alt: "সাহিত্য পাতা" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [sahityaOgImage],
  },
};

export default function SahityaPage() {
  return (
    <div>
      <section className="editorial-paper-bg border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs
            className="mb-4"
            items={[{ label: "নীড়", href: "/" }, { label: "সাহিত্য পাতা" }]}
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-surface border border-accent/20 px-3 py-1 rounded-full">
              অনলাইন সাহিত্য পত্রিকা
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif-bn font-bold text-ink">
              সাহিত্য পাতা
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              কবিতা, ছোটগল্প, প্রবন্ধ, সাক্ষাৎকার, বই আলোচনা এবং চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা ও গম্ভীরা
              ঐতিহ্যের মুক্ত পাঠশালা। আপনার মৌলিক লেখা পাঠিয়ে আপনিও এই পাতায় যুক্ত হতে পারেন।
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SahityaExplorer />
      </section>
    </div>
  );
}
