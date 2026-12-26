import type { Metadata } from "next";
import { Award, ExternalLink, Newspaper } from "lucide-react";
import { honorees } from "@/data/honorees";
import { pressArticles } from "@/data/press";
import { SectionHeading } from "@/components/SectionHeading";
import { PersonAvatar } from "@/components/PersonAvatar";
import { AlponaDivider } from "@/components/AlponaDivider";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageOgImageUrl } from "@/lib/seo";

const pressOgImage = buildPageOgImageUrl({
  badge: "স্বীকৃতি ও গণমাধ্যম",
  title: "গুণীজন সংবর্ধনা ও সংবাদপত্রে সাহিত্য মঞ্চ",
  meta: "দৈনিক গৌড় বাংলা · দৈনিক সোনার দেশ · দৈনিক জনতার খবর",
  subtitle:
    "বার্ষিক গুণীজন, নারী উদ্যোক্তা ও কৃতী শিক্ষার্থী সংবর্ধনা এবং সংবাদমাধ্যমে প্রকাশিত প্রতিবেদনসমূহ।",
  image: "/assets/events/2nd-anniversary.webp",
  tone: "accent",
});

export const metadata: Metadata = {
  title: "সম্মাননা ও সংবাদ",
  description:
    "সাহিত্য মঞ্চ, শিবগঞ্জের গুণীজন ও মেধাবী সংবর্ধনা আর্কাইভ এবং দৈনিক গৌড় বাংলা, দৈনিক সোনার দেশ ও দৈনিক জনতার খবরে প্রকাশিত সংবাদ প্রতিবেদনসমূহ।",
  alternates: { canonical: "/press" },
  openGraph: {
    url: "/press",
    title: "সম্মাননা ও সংবাদ | সাহিত্য মঞ্চ, শিবগঞ্জ",
    description:
      "গুণীজন ও মেধাবী সংবর্ধনা আর্কাইভ এবং সংবাদপত্রে প্রকাশিত প্রতিবেদনসমূহ।",
    images: [{ url: pressOgImage, width: 1200, height: 630, alt: "সম্মাননা ও সংবাদ" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [pressOgImage],
  },
};

export default function PressPage() {
  const honorees2026 = honorees.filter((h) => h.year === "২০২৬");
  const honorees2025 = honorees.filter((h) => h.year === "২০২৫");

  return (
    <div>
      {/* হেডার */}
      <section className="editorial-paper-bg border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs
            className="mb-4"
            items={[{ label: "নীড়", href: "/" }, { label: "সম্মাননা ও সংবাদ" }]}
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-surface border border-accent/20 px-3 py-1 rounded-full">
              স্বীকৃতি ও গণমাধ্যম
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif-bn font-bold text-ink">
              সম্মাননা ও সংবাদ
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              সাহিত্য মঞ্চের বার্ষিক গুণীজন, নারী উদ্যোক্তা, কৃতী শিক্ষার্থী ও নাগরিক উদ্যোগ
              সংবর্ধনার তালিকা এবং বিভিন্ন সংবাদপত্রে প্রকাশিত আমাদের আয়োজনের প্রতিবেদনসমূহ।
            </p>
          </div>
        </div>
      </section>

      {/* গুণীজন ও মেধাবী সংবর্ধনা আর্কাইভ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <SectionHeading
          eyebrow="সংবর্ধনা আর্কাইভ"
          title="গুণীজন ও মেধাবী সংবর্ধনা"
          subtitle="প্রতিষ্ঠাবার্ষিকীর মঞ্চে যাঁদের সৃজনশীলতা, মেধা ও সামাজিক অবদানকে শ্রদ্ধা জানানো হয়েছে।"
        />

        {/* ২০২৬ সাল */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3 pb-2 border-b border-border-soft">
            <span className="text-lg font-serif-bn font-bold text-accent bg-tint px-3.5 py-1 rounded-lg">
              ২০২৬
            </span>
            <div>
              <h3 className="text-lg font-serif-bn font-bold text-ink">
                তৃতীয় প্রতিষ্ঠাবার্ষিকী সংবর্ধনা
              </h3>
              <p className="text-xs text-ink-muted">
                ০৪ ডিসেম্বর ২০২৬ · শিবগঞ্জ সরকারি মডেল হাই স্কুল মাঠ
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {honorees2026.map((item) => (
              <div
                key={item.id}
                className="bg-surface rounded-2xl border border-border-soft p-5 flex items-start gap-4"
              >
                <PersonAvatar
                  name={item.name}
                  photo={item.photo}
                  size="md"
                  variant={item.isGroup ? "botanical" : "accent"}
                />
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-botanical bg-botanical-soft px-2.5 py-0.5 rounded-full">
                    <Award className="h-3 w-3" />
                    {item.category}
                  </span>
                  <h4 className="text-base font-serif-bn font-bold text-ink">
                    {item.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ২০২৫ সাল */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3 pb-2 border-b border-border-soft">
            <span className="text-lg font-serif-bn font-bold text-botanical bg-botanical-soft px-3.5 py-1 rounded-lg">
              ২০২৫
            </span>
            <div>
              <h3 className="text-lg font-serif-bn font-bold text-ink">
                দ্বিতীয় প্রতিষ্ঠাবার্ষিকী সংবর্ধনা
              </h3>
              <p className="text-xs text-ink-muted">
                ২৪ নভেম্বর ২০২৫ · শিবগঞ্জ উপজেলা পরিষদের সভাকক্ষ
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {honorees2025.map((item) => (
              <div
                key={item.id}
                className="bg-surface rounded-2xl border border-border-soft p-6 flex flex-col sm:flex-row items-start gap-5"
              >
                <PersonAvatar
                  name={item.name}
                  photo={item.photo}
                  size="lg"
                  variant="botanical"
                />
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-botanical bg-botanical-soft px-3 py-0.5 rounded-full">
                    <Award className="h-3.5 w-3.5" />
                    {item.category}
                  </span>
                  <h4 className="text-xl font-serif-bn font-bold text-ink">
                    {item.name}
                  </h4>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AlponaDivider />

      {/* সংবাদপত্রে সাহিত্য মঞ্চ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeading
          eyebrow="প্রকাশিত প্রতিবেদন"
          title="সংবাদপত্রে সাহিত্য মঞ্চ"
          subtitle="জাতীয় ও আঞ্চলিক সংবাদমাধ্যমে প্রকাশিত শিবগঞ্জ সাহিত্য মঞ্চের আয়োজনের মূল সংবাদ লিংকসমূহ।"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pressArticles.map((article) => (
            <article
              key={article.id}
              className="bg-surface rounded-2xl border border-border-soft overflow-hidden flex flex-col hover:border-accent/40 transition-colors"
            >
              <div className="aspect-[16/9] bg-tint overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-accent bg-tint px-2.5 py-0.5 rounded-full">
                      <Newspaper className="h-3.5 w-3.5" />
                      {article.outlet}
                    </span>
                    <span className="text-ink-muted">
                      {article.dateBn} ({article.banglaDate})
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-serif-bn font-bold text-ink leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-sm text-ink-muted leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-border-soft">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-botanical hover:text-accent transition-colors"
                  >
                    <span>মূল সংবাদ পড়ুন</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
