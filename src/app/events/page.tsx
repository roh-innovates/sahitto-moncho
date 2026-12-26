import type { Metadata } from "next";
import { Suspense } from "react";
import { EventsExplorer } from "@/components/EventsExplorer";
import { CompetitionRegistrationForm } from "@/components/CompetitionRegistrationForm";
import { SectionHeading } from "@/components/SectionHeading";
import { AlponaDivider } from "@/components/AlponaDivider";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageOgImageUrl } from "@/lib/seo";

const eventsOgImage = buildPageOgImageUrl({
  badge: "কর্মসূচি ও নিবন্ধন কেন্দ্র",
  title: "অনুষ্ঠান ও সাহিত্য-সাংস্কৃতিক প্রতিযোগিতা",
  meta: "আসন্ন আয়োজন · অনলাইন নিবন্ধন · প্রতিষ্ঠাবার্ষিকী আর্কাইভ",
  subtitle:
    "আসন্ন সাহিত্য ও আবৃত্তি প্রতিযোগিতায় অনলাইনে নিবন্ধন করুন এবং তাৎক্ষণিক নিবন্ধন কার্ড সংগ্রহ করুন।",
  image: "/assets/generated/upcoming-poetry-contest.webp",
  tone: "botanical",
});

export const metadata: Metadata = {
  title: "অনুষ্ঠান ও প্রতিযোগিতা",
  description:
    "সাহিত্য মঞ্চ, শিবগঞ্জের আসন্ন অনুষ্ঠান, সাহিত্য-সাংস্কৃতিক প্রতিযোগিতা, প্রতিষ্ঠাবার্ষিকী আর্কাইভ ও অনলাইন নিবন্ধন ফরম।",
  alternates: { canonical: "/events" },
  openGraph: {
    url: "/events",
    title: "অনুষ্ঠান ও প্রতিযোগিতা | সাহিত্য মঞ্চ, শিবগঞ্জ",
    description:
      "আসন্ন অনুষ্ঠান, সাহিত্য-সাংস্কৃতিক প্রতিযোগিতা ও অনলাইন নিবন্ধন ফরম।",
    images: [{ url: eventsOgImage, width: 1200, height: 630, alt: "অনুষ্ঠান ও প্রতিযোগিতা" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [eventsOgImage],
  },
};

export default function EventsPage() {
  return (
    <div>
      <section className="editorial-paper-bg border-b border-border-soft no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs
            className="mb-4"
            items={[
              { label: "নীড়", href: "/" },
              { label: "অনুষ্ঠান ও প্রতিযোগিতা" },
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-botanical bg-botanical-soft border border-botanical/20 px-3 py-1 rounded-full">
              কর্মসূচি ও নিবন্ধন কেন্দ্র
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif-bn font-bold text-ink">
              অনুষ্ঠান ও প্রতিযোগিতা
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              আসন্ন সাংস্কৃতিক আয়োজন, সাহিত্য ও আবৃত্তি প্রতিযোগিতায় অনলাইন নিবন্ধন করুন
              অথবা বিগত প্রতিষ্ঠাবার্ষিকী ও স্মরণ অনুষ্ঠানের বিবরণ দেখুন।
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 no-print">
        <EventsExplorer />
      </section>

      <AlponaDivider className="no-print" />

      {/* প্রতিযোগিতা নিবন্ধন ফরম */}
      <section
        id="registration-form"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-24"
      >
        <div className="no-print">
          <SectionHeading
            eyebrow="অনলাইন নিবন্ধন"
            title="প্রতিযোগিতা ও আসন্ন আয়োজনে নিবন্ধন ফরম"
            subtitle="নিচের ফরমটি পূরণ করে কবিতা রচনা, আবৃত্তি, সংগীত, প্রবন্ধ বা আঞ্চলিক ভাষার সাহিত্য প্রতিযোগিতায় নিবন্ধন করুন এবং তাৎক্ষণিক নিবন্ধন নিশ্চিতকরণ কার্ড সংগ্রহ করুন।"
          />
        </div>

        <Suspense
          fallback={
            <div className="bg-surface rounded-2xl border border-border-soft p-8 text-center text-sm text-ink-muted">
              নিবন্ধন ফরম লোড হচ্ছে...
            </div>
          }
        >
          <CompetitionRegistrationForm />
        </Suspense>
      </section>
    </div>
  );
}
