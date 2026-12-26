import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Languages,
  MapPin,
  Music,
  UserPlus,
  Users,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { advisoryBoard, executiveCommittee } from "@/data/committee";
import { SectionHeading } from "@/components/SectionHeading";
import { PersonAvatar } from "@/components/PersonAvatar";
import { AlponaDivider } from "@/components/AlponaDivider";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageOgImageUrl } from "@/lib/seo";

const aboutOgImage = buildPageOgImageUrl({
  badge: "সংগঠন পরিচিতি",
  title: "আমাদের সম্পর্কে — সাহিত্য মঞ্চ, শিবগঞ্জ",
  meta: "উপদেষ্টামণ্ডলী · কার্যকরী কমিটি · মূল কর্মধারা",
  subtitle:
    "শিবগঞ্জ, চাঁপাইনবাবগঞ্জে বাংলা সাহিত্য, সংস্কৃতি ও আঞ্চলিক ঐতিহ্য চর্চার নাগরিক প্রাঙ্গণ।",
  image: "/assets/events/3rd-anniversary.webp",
  tone: "accent",
});

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে",
  description:
    "সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জের পরিচিতি, লক্ষ্য, মূল কার্যক্রম, উপদেষ্টামণ্ডলী ও কার্যকরী কমিটি।",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: "আমাদের সম্পর্কে | সাহিত্য মঞ্চ, শিবগঞ্জ",
    description:
      "সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জের পরিচিতি, লক্ষ্য, মূল কার্যক্রম, উপদেষ্টামণ্ডলী ও কার্যকরী কমিটি।",
    images: [{ url: aboutOgImage, width: 1200, height: 630, alt: "আমাদের সম্পর্কে — সাহিত্য মঞ্চ" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [aboutOgImage],
  },
};

const corePillars = [
  {
    icon: Music,
    title: "সাংস্কৃতিক অনুষ্ঠান ও উৎসব",
    description:
      "প্রতিষ্ঠাবার্ষিকী উৎসব, রবীন্দ্র-নজরুল স্মরণ, বসন্ত বরণ, সংগীত ও আবৃত্তির মাধ্যমে শিবগঞ্জে সুস্থ ও অসাম্প্রদায়িক সংস্কৃতির বিকাশ।",
  },
  {
    icon: BookOpen,
    title: "সাহিত্য ও সাংস্কৃতিক প্রতিযোগিতা",
    description:
      "শিক্ষার্থী ও তরুণদের সৃজনশীলতা বিকাশে নিয়মিত কবিতা রচনা, আবৃত্তি, প্রবন্ধ, সংগীত ও আঞ্চলিক ভাষার সাহিত্য প্রতিযোগিতা আয়োজন।",
  },
  {
    icon: Award,
    title: "গুণীজন ও মেধাবী সংবর্ধনা",
    description:
      "জেলার বরেণ্য সাহিত্যিক-সংস্কৃতিকর্মী, স্বনির্ভর নারী উদ্যোক্তা, কৃতী শিক্ষার্থী এবং ইতিবাচক নাগরিক সংগঠনকে বার্ষিক সম্মাননা প্রদান।",
  },
  {
    icon: Languages,
    title: "আঞ্চলিক ভাষা ও সাহিত্য চর্চা",
    description:
      "চাঁপাইনবাবগঞ্জের ঐতিহ্যবাহী শেরশাবাদিয়া/চাঁপাই আঞ্চলিক ভাষা ও গম্ভীরা ঐতিহ্য সংরক্ষণে আলোচনা, লেখালেখি ও গ্রন্থ প্রকাশনায় উৎসাহ।",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* পাতার শিরোনাম ব্যানার */}
      <section className="editorial-paper-bg border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs
            className="mb-4"
            items={[{ label: "নীড়", href: "/" }, { label: "আমাদের সম্পর্কে" }]}
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-surface border border-accent/20 px-3 py-1 rounded-full">
              সংগঠন পরিচিতি
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif-bn font-bold text-ink">
              আমাদের সম্পর্কে — {siteConfig.fullName}
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              “{siteConfig.bannerSlogan}” — এই বিশ্বাসকে হৃদয়ে ধারণ করে {siteConfig.foundedYear} সাল
              থেকে শিবগঞ্জ, চাঁপাইনবাবগঞ্জে বাংলা সাহিত্য, সংস্কৃতি ও শেকড়ের চর্চা করে চলেছে
              সাহিত্য মঞ্চ।
            </p>
          </div>
        </div>
      </section>

      {/* পরিচিতি ও লক্ষ্য */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 prose-bn text-ink/90 text-base">
            <h2 className="text-2xl sm:text-3xl font-serif-bn font-bold text-ink mb-4">
              শিবগঞ্জের মাটিতে সাহিত্য ও সংস্কৃতির প্রাণবন্ত অঙ্গন
            </h2>
            <p>
              প্রাচীন গৌড়ের ঐতিহ্যবাহী জনপদ চাঁপাইনবাবগঞ্জের শিবগঞ্জে মননশীল সাহিত্যচর্চা,
              শুদ্ধ সংস্কৃতির প্রসার এবং নতুন প্রজন্মকে বইপড়া ও সৃজনশীলতায় উদ্বুদ্ধ করার লক্ষ্য
              নিয়ে <strong>সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জ</strong> যাত্রা শুরু করে।
            </p>
            <p>
              প্রতিষ্ঠার পর থেকে সংগঠনটি কেবল কবিতা বা সাহিত্যের গণ্ডিতেই সীমাবদ্ধ থাকেনি;
              বরং সংগীত, আবৃত্তি, বইয়ের মোড়ক উন্মোচন, স্থানীয় নারী উদ্যোক্তাদের পণ্য প্রদর্শনী
              ও সম্মাননা, কৃতী শিক্ষার্থীদের সংবর্ধনা এবং সমাজকল্যাণমূলক নাগরিক উদ্যোগকে
              স্বীকৃতি দেওয়ার মাধ্যমে একটি মানবিক সাংস্কৃতিক পরিবারে পরিণত হয়েছে।
            </p>
            <p>
              বিশেষভাবে চাঁপাইনবাবগঞ্জের সমৃদ্ধ আঞ্চলিক ভাষা (শেরশাবাদিয়া ও চাঁপাই বুলি) এবং
              গম্ভীরা ঐতিহ্য সংরক্ষণের লক্ষ্যে আঞ্চলিক ভাষায় কবিতা প্রতিযোগিতা ও মুক্ত আলোচনা
              আয়োজন করে সাহিত্য মঞ্চ জেলাজুড়ে প্রশংসিত হয়েছে।
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <figure className="bg-surface p-2.5 rounded-2xl border border-border-soft">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-tint">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/events/3rd-anniversary.webp"
                  alt="শিবগঞ্জ সাহিত্য মঞ্চের তৃতীয় প্রতিষ্ঠাবার্ষিকী অনুষ্ঠান"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="pt-2.5 px-1 text-xs text-ink-muted">
                তৃতীয় প্রতিষ্ঠাবার্ষিকী — শিবগঞ্জ সরকারি মডেল হাই স্কুল মাঠ (০৪ ডিসেম্বর ২০২৬)
              </figcaption>
            </figure>

            <div className="bg-surface rounded-2xl border border-border-soft p-5 space-y-3">
              <h3 className="text-base font-serif-bn font-bold text-ink flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                আমাদের উল্লেখযোগ্য অনুষ্ঠানস্থল
              </h3>
              <ul className="space-y-2 text-sm text-ink-muted">
                {siteConfig.notableVenues.map((venue) => (
                  <li key={venue} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-botanical shrink-0" />
                    <span>{venue}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* আমাদের মূল কার্যক্রম (৪টি স্তম্ভ) */}
      <section className="bg-surface border-y border-border-soft py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="কর্মধারা"
            title="আমাদের মূল কার্যক্রম"
            subtitle="চারটি প্রধান ক্ষেত্রকে কেন্দ্র করে সারা বছর সাহিত্য মঞ্চের সাংস্কৃতিক ও সাহিত্যিক উদ্যোগ পরিচালিত হয়।"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {corePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-canvas rounded-2xl border border-border-soft p-6 space-y-3"
                >
                  <div className="h-11 w-11 rounded-xl bg-tint text-accent flex items-center justify-center">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="text-lg font-serif-bn font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* উপদেষ্টামণ্ডলী */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeading
          eyebrow="দিকনির্দেশনা"
          title="উপদেষ্টামণ্ডলী"
          subtitle="শিবগঞ্জের বরেণ্য শিক্ষাবিদ, চিকিৎসক ও সংস্কৃতিজন যাঁদের পরামর্শ ও প্রেরণায় সাহিত্য মঞ্চ এগিয়ে চলেছে।"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {advisoryBoard.map((advisor) => (
            <div
              key={advisor.id}
              className="bg-surface rounded-2xl border border-border-soft p-6 flex flex-col gap-4 hover:border-botanical/35 transition-colors"
            >
              <div className="flex items-center gap-4">
                <PersonAvatar
                  name={advisor.name}
                  photo={advisor.photo}
                  size="lg"
                  variant="botanical"
                />
                <div>
                  <span className="inline-block text-xs font-semibold text-botanical bg-botanical-soft px-2.5 py-0.5 rounded-full mb-1">
                    {advisor.role}
                  </span>
                  <h3 className="text-lg font-serif-bn font-bold text-ink">
                    {advisor.name}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                {advisor.bio}
              </p>
            </div>
          ))}
        </div>

        <AlponaDivider className="my-12" />

        {/* কার্যকরী কমিটি */}
        <SectionHeading
          eyebrow="নেতৃত্ব"
          title="কার্যকরী কমিটি"
          subtitle="সংগঠনের নিয়মিত কার্যক্রম, অনুষ্ঠান, প্রতিযোগিতা ও প্রকাশনা পরিচালনার দায়িত্বে নিয়োজিত নেতৃবৃন্দ।"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {executiveCommittee.map((member) => (
            <div
              key={member.id}
              className="bg-surface rounded-2xl border border-border-soft p-6 flex flex-col gap-4 hover:border-accent/35 transition-colors"
            >
              <div className="flex items-center gap-4">
                <PersonAvatar
                  name={member.name}
                  photo={member.photo}
                  size="lg"
                  variant="accent"
                />
                <div>
                  <span className="inline-block text-xs font-semibold text-accent bg-tint px-2.5 py-0.5 rounded-full mb-1">
                    {member.role}
                  </span>
                  <h3 className="text-lg font-serif-bn font-bold text-ink">
                    {member.name}
                  </h3>
                  {member.designationDetail && (
                    <p className="text-xs text-ink-muted mt-0.5">
                      {member.designationDetail}
                    </p>
                  )}
                </div>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* স্বেচ্ছাসেবক ও সদস্য আহ্বানের নোট */}
        <div className="mt-10 bg-tint/60 border border-border-soft rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="h-11 w-11 rounded-xl bg-surface border border-border-soft flex items-center justify-center text-accent shrink-0">
              <Users className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-serif-bn font-bold text-ink">
                আপনিও সাহিত্য মঞ্চের সক্রিয় সদস্য হিসেবে যুক্ত হতে পারেন
              </h3>
              <p className="text-sm text-ink-muted">
                কার্যকরী কমিটির অন্যান্য সদস্য ও স্বেচ্ছাসেবকদের সঙ্গে যুক্ত হয়ে অনুষ্ঠান
                আয়োজন, সাহিত্য পত্রিকা সম্পাদনা ও সাংস্কৃতিক কর্মকাণ্ডে অংশ নিন।
              </p>
            </div>
          </div>
          <Link
            href="/membership"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors shrink-0"
          >
            <UserPlus className="h-4 w-4" />
            <span>সদস্য হোন</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
