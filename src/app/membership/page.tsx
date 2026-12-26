import type { Metadata } from "next";
import { BookOpen, CheckCircle2, HeartHandshake, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { MembershipForm } from "@/components/MembershipForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageOgImageUrl } from "@/lib/seo";

const membershipOgImage = buildPageOgImageUrl({
  badge: "উন্মুক্ত সদস্যপদ",
  title: "সাহিত্য মঞ্চের সদস্য হোন — অনলাইন আবেদন",
  meta: "কবিতা · আবৃত্তি · সংগীত · আঞ্চলিক ভাষা ও সংস্কৃতি চর্চা",
  subtitle:
    "বাংলা সাহিত্য ও সংস্কৃতিপ্রেমী যে কেউ অনলাইন ফরমের মাধ্যমে সাহিত্য মঞ্চের সদস্য হতে পারবেন।",
  image: "/assets/generated/lit-ancholik.webp",
  tone: "botanical",
});

export const metadata: Metadata = {
  title: "সদস্যপদ — সদস্য হোন",
  description:
    "সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জের উন্মুক্ত সদস্যপদ পোর্টাল। বাংলা সাহিত্য ও সংস্কৃতিপ্রেমী যে কেউ অনলাইনে আবেদন করতে পারবেন।",
  alternates: { canonical: "/membership" },
  openGraph: {
    url: "/membership",
    title: "সদস্য হোন | সাহিত্য মঞ্চ, শিবগঞ্জ",
    description:
      "বাংলা সাহিত্য ও সংস্কৃতিপ্রেমী যে কেউ অনলাইন ফরমের মাধ্যমে সাহিত্য মঞ্চের সদস্য হতে পারবেন।",
    images: [{ url: membershipOgImage, width: 1200, height: 630, alt: "সদস্যপদ — সাহিত্য মঞ্চ" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [membershipOgImage],
  },
};

const BENEFITS = [
  {
    icon: BookOpen,
    title: "নিয়মিত সাহিত্য আড্ডা ও পাঠচক্র",
    desc: "মাসিক কবিতা পাঠ, গল্পপাঠ, বই আলোচনা ও মতবিনিময় আসরে সরাসরি অংশগ্রহণের সুযোগ।",
  },
  {
    icon: Sparkles,
    title: "অনুষ্ঠান ও সাহিত্য পাতায় অগ্রাধিকার",
    desc: "প্রতিষ্ঠাবার্ষিকী, রবীন্দ্র-নজরুল স্মরণ, সাংস্কৃতিক সন্ধ্যা এবং অনলাইন সাহিত্য পাতায় নিজের সৃষ্টিশীলতা প্রকাশ।",
  },
  {
    icon: HeartHandshake,
    title: "শেকড় ও আঞ্চলিক সংস্কৃতি সংরক্ষণ",
    desc: "চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা, গম্ভীরা ঐতিহ্য ও মানবিক নাগরিক উদ্যোগে সক্রিয় ভূমিকা পালন।",
  },
];

const GUIDELINES = [
  "বাংলা সাহিত্য, কবিতা, আবৃত্তি, সংগীত ও সুস্থ সংস্কৃতির প্রতি অনুরাগী যে কেউ সদস্য হতে পারবেন।",
  "সংগঠনের অসাম্প্রদায়িক, মানবিক ও রুচিশীল মূল্যবোধের প্রতি শ্রদ্ধাশীল থাকতে হবে।",
  "অনলাইন আবেদন জমা দেওয়ার পর কার্যকরী পরিষদের অনুমোদনক্রমে সদস্যপদ চূড়ান্ত করা হয়।",
];

export default function MembershipPage() {
  return (
    <div>
      <section className="editorial-paper-bg border-b border-border-soft no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs
            className="mb-4"
            items={[{ label: "নীড়", href: "/" }, { label: "সদস্যপদ" }]}
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-surface border border-accent/20 px-3 py-1 rounded-full">
              উন্মুক্ত সদস্যপদ
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif-bn font-bold text-ink">
              সাহিত্য মঞ্চের সদস্য হোন
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              সাহিত্য ও সংস্কৃতিপ্রেমী যে কেউ {siteConfig.fullName}-এর সদস্য হতে পারবেন।
              শিক্ষার্থী, শিক্ষক, কবি, লেখক, শিল্পী কিংবা নিবেদিত পাঠক — সবার অংশগ্রহণেই
              সমৃদ্ধ হয় আমাদের এই মঞ্চ।
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* বামপাশে সুবিধা ও নির্দেশিকা */}
          <aside className="lg:col-span-4 space-y-6 no-print">
            <div className="space-y-4">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-surface rounded-2xl border border-border-soft p-5 flex items-start gap-3.5"
                  >
                    <div className="h-10 w-10 rounded-xl bg-tint text-accent flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-base font-serif-bn font-bold text-ink">
                        {item.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-tint/65 rounded-2xl border border-border-soft p-5 space-y-3">
              <h2 className="text-base font-serif-bn font-bold text-ink">
                সদস্যপদের সাধারণ নিয়মাবলি
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-ink-muted">
                {GUIDELINES.map((g) => (
                  <li key={g} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-botanical mt-0.5 shrink-0" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* ডানপাশে অনলাইন আবেদন ফরম */}
          <div className="lg:col-span-8 space-y-4">
            <div className="no-print space-y-1">
              <h2 className="text-2xl font-serif-bn font-bold text-ink">
                অনলাইন সদস্যপদ আবেদন ফরম
              </h2>
              <p className="text-sm text-ink-muted">
                তারকা (*) চিহ্নিত ঘরগুলো আবশ্যক। নির্ভুল তথ্য দিয়ে নিচের ফরমটি পূরণ করুন।
              </p>
            </div>
            <MembershipForm />
          </div>
        </div>
      </section>
    </div>
  );
}
