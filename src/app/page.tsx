import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  Newspaper,
  PenLine,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { notices } from "@/data/notices";
import { events } from "@/data/events";
import { writings } from "@/data/writings";
import { honorees } from "@/data/honorees";
import { pressArticles } from "@/data/press";
import { galleryPhotos } from "@/data/gallery";
import { SectionHeading } from "@/components/SectionHeading";
import { PersonAvatar } from "@/components/PersonAvatar";
import { AlponaDivider } from "@/components/AlponaDivider";
import { ShareActions } from "@/components/ShareActions";

export default function HomePage() {
  const pinnedNotices = notices.filter((n) => n.pinned).slice(0, 3);
  const upcomingEvents = events.filter((e) => e.status === "upcoming").slice(0, 3);
  const recentHighlights = events.filter((e) => e.status === "past");
  const featuredWritings = writings.slice(0, 4);
  const leadWriting = featuredWritings[0];
  const secondaryWritings = featuredWritings.slice(1, 4);
  const previewGallery = galleryPhotos.slice(0, 6);

  return (
    <div>
      {/* ১. মিনিমাল সম্পাদকীয় হিরো সেকশন */}
      <section className="editorial-paper-bg border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-botanical bg-botanical-soft border border-botanical/15 px-3.5 py-1.5 rounded-full">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.7} />
                <span>প্রতিষ্ঠিত {siteConfig.foundedYear} · {siteConfig.shortLocation}</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-serif-bn font-bold text-ink leading-[1.2] tracking-tight">
                  {siteConfig.name}
                  <span className="block text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-accent mt-1.5">
                    {siteConfig.motto}
                  </span>
                </h1>
                <p className="text-base sm:text-[19px] text-ink-muted leading-relaxed max-w-xl">
                  শিবগঞ্জ, চাঁপাইনবাবগঞ্জের কবি, লেখক, আবৃত্তিশিল্পী, সংগীতপ্রেমী ও
                  সংস্কৃতিবান্ধব মানুষের সম্মিলিত প্রাঙ্গণ। কবিতা, পাঠচক্র, প্রতিযোগিতা,
                  গুণীজন সংবর্ধনা এবং চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা ও গম্ভীরা ঐতিহ্য সংরক্ষণে
                  আমাদের নিরন্তর পথচলা।
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/membership"
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-3 rounded-xl shadow-xs transition-colors"
                >
                  <UserPlus className="h-4 w-4" strokeWidth={1.8} />
                  <span>সদস্য হোন</span>
                </Link>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 bg-surface hover:bg-tint text-ink border border-border-soft hover:border-accent/35 font-semibold px-5 py-3 rounded-xl transition-colors"
                >
                  <Calendar className="h-4 w-4 text-accent" strokeWidth={1.7} />
                  <span>আসন্ন আয়োজন ও প্রতিযোগিতা</span>
                </Link>
              </div>

              {/* সংক্ষিপ্ত সাংগঠনিক পরিচয় (কোনো বানানো পরিসংখ্যান নয়) */}
              <div className="pt-4 border-t border-border-soft/80 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="font-serif-bn font-bold text-lg sm:text-xl text-ink">
                    ৩য় বর্ষ
                  </p>
                  <p className="text-xs text-ink-muted">সফল পথচলা উদযাপিত</p>
                </div>
                <div>
                  <p className="font-serif-bn font-bold text-lg sm:text-xl text-ink">
                    উন্মুক্ত মঞ্চ
                  </p>
                  <p className="text-xs text-ink-muted">সাহিত্য, গান ও আবৃত্তি</p>
                </div>
                <div>
                  <p className="font-serif-bn font-bold text-lg sm:text-xl text-ink">
                    আঞ্চলিক ভাষা
                  </p>
                  <p className="text-xs text-ink-muted">শেরশাবাদিয়া ও গম্ভীরা</p>
                </div>
              </div>
            </div>

            {/* ফ্রেমকৃত মূল স্থিরচিত্র */}
            <div className="lg:col-span-6">
              <figure className="bg-surface p-2.5 sm:p-3 rounded-2xl border border-border-soft shadow-[0_8px_30px_rgba(30,36,33,0.06)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-tint">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={siteConfig.heroImagePath}
                    alt="সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জের তৃতীয় প্রতিষ্ঠাবার্ষিকীর মঞ্চ ও সদস্যবৃন্দ"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                </div>
                <figcaption className="pt-3 px-1.5 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span className="font-medium text-ink">
                    তৃতীয় প্রতিষ্ঠাবার্ষিকী উদযাপন — শিবগঞ্জ সরকারি মডেল হাই স্কুল মাঠ
                  </span>
                  <span className="text-accent font-medium">০৪ ডিসেম্বর ২০২৬</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ২. বিজ্ঞপ্তি বার (Notice Strip) */}
      <section className="bg-surface border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="inline-flex items-center gap-2 text-sm font-serif-bn font-bold text-accent shrink-0">
              <span className="h-8 w-8 rounded-lg bg-tint flex items-center justify-center">
                <Bell className="h-4 w-4 text-accent" strokeWidth={1.75} />
              </span>
              <span>বিজ্ঞপ্তি বার</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1">
              {pinnedNotices.map((notice) => (
                <Link
                  key={notice.id}
                  href={notice.href}
                  className="group flex flex-col justify-between gap-1.5 p-3 rounded-xl bg-canvas/80 hover:bg-tint/70 border border-border-soft/90 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-botanical bg-botanical-soft px-2 py-0.5 rounded-full">
                      {notice.category}
                    </span>
                    <span className="text-ink-muted">{notice.dateBn}</span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-medium text-ink group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                    {notice.title}
                  </p>
                </Link>
              ))}
            </div>

            <Link
              href="/contact#notice-board"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover shrink-0 self-start lg:self-center"
            >
              <span>সব বিজ্ঞপ্তি</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ৩. আসন্ন আয়োজন ও প্রতিযোগিতা */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <SectionHeading
          eyebrow="আসন্ন কর্মসূচি"
          title="আসন্ন আয়োজন ও প্রতিযোগিতা"
          subtitle="শিক্ষার্থী, তরুণ ও সাহিত্যপ্রেমীদের অংশগ্রহণে নিয়মিত প্রতিযোগিতা, মাসিক পাঠচক্র ও সাংস্কৃতিক অনুষ্ঠান।"
          actionHref="/events"
          actionLabel="সকল অনুষ্ঠান দেখুন"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((ev) => (
            <article
              key={ev.slug}
              className="bg-surface rounded-2xl border border-border-soft overflow-hidden flex flex-col hover:border-accent/35 transition-colors shadow-[0_2px_12px_rgba(30,36,33,0.03)]"
            >
              <Link
                href={`/events/${ev.slug}`}
                className="block relative aspect-[16/10] bg-tint overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ev.image}
                  alt={ev.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 text-xs font-semibold bg-surface/95 text-botanical border border-botanical/20 px-2.5 py-1 rounded-full">
                  {ev.category}
                </span>
              </Link>

              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1 font-medium text-accent">
                    <Calendar className="h-3.5 w-3.5" strokeWidth={1.6} />
                    {ev.dateBn}
                  </span>
                  <span>({ev.banglaDate})</span>
                </div>

                <h3 className="text-lg font-serif-bn font-bold text-ink leading-snug">
                  <Link
                    href={`/events/${ev.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {ev.title}
                  </Link>
                </h3>

                <p className="text-sm text-ink-muted line-clamp-2 flex-1">
                  {ev.summary}
                </p>

                <div className="flex items-start gap-1.5 text-xs text-ink-muted pt-1">
                  <MapPin className="h-3.5 w-3.5 text-botanical mt-0.5 shrink-0" />
                  <span>{ev.venue}</span>
                </div>

                <div className="pt-3 mt-1 border-t border-border-soft space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/events?program=${encodeURIComponent(ev.shortTitle)}#registration-form`}
                      className="inline-flex items-center justify-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      নিবন্ধন করুন
                    </Link>
                    <Link
                      href={`/events/${ev.slug}`}
                      className="text-xs font-semibold text-ink-muted hover:text-accent transition-colors"
                    >
                      বিস্তারিত →
                    </Link>
                  </div>

                  <ShareActions
                    variant="compact"
                    path={`/events/${ev.slug}`}
                    title={ev.title}
                    subtitle={`${ev.dateBn} · ${ev.venue}`}
                    ogImagePath={`/events/${ev.slug}/opengraph-image`}
                    downloadName={`${ev.slug}-card.png`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ৪. সাম্প্রতিক কার্যক্রম (যাচাইকৃত মাইলফলকসমূহ) */}
      <section className="bg-surface border-y border-border-soft py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="আমাদের স্মরণীয় পথচলা"
            title="সাম্প্রতিক কার্যক্রম ও মাইলফলক"
            subtitle="প্রতিষ্ঠাবার্ষিকী উৎসব, নজরুল স্মরণ, আঞ্চলিক ভাষা সংরক্ষণ ও গ্রন্থের মোড়ক উন্মোচনসহ সাহিত্য মঞ্চের উল্লেখযোগ্য আয়োজনসমূহ।"
            actionHref="/events"
            actionLabel="আর্কাইভ দেখুন"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentHighlights.map((item) => (
              <article
                key={item.slug}
                className="group bg-canvas rounded-2xl border border-border-soft overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-accent/35 transition-colors"
              >
                <Link
                  href={`/events/${item.slug}`}
                  className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto bg-tint overflow-hidden"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-accent bg-tint px-2.5 py-0.5 rounded-full">
                        {item.category}
                      </span>
                      <span className="text-ink-muted">{item.dateBn}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-serif-bn font-bold text-ink leading-snug">
                      <Link
                        href={`/events/${item.slug}`}
                        className="hover:text-accent transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-ink-muted line-clamp-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-soft/80 text-xs">
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <MapPin className="h-3.5 w-3.5 text-botanical shrink-0" />
                      <span className="truncate max-w-[190px]">{item.venue}</span>
                    </span>
                    <Link
                      href={`/events/${item.slug}`}
                      className="font-semibold text-accent hover:text-accent-hover"
                    >
                      বিস্তারিত পড়ুন →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ৫. সাহিত্য পাতা — নির্বাচিত লেখা */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-tint border border-accent/15 px-3 py-1 rounded-full">
              <BookOpen className="h-3.5 w-3.5" />
              অনলাইন সাহিত্য পত্রিকা
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-bn font-bold text-ink border-l-[3.5px] border-accent pl-3.5">
              সাহিত্য পাতা — নির্বাচিত লেখা
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">
              কবিতা, ছোটগল্প, প্রবন্ধ, সাক্ষাৎকার, বই আলোচনা এবং চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা ও গম্ভীরা
              ঐতিহ্য বিষয়ক রচনা।
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/sahitya/submit"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-botanical bg-botanical-soft hover:bg-botanical hover:text-white px-4 py-2 rounded-lg transition-colors"
            >
              <PenLine className="h-4 w-4" />
              <span>লেখা পাঠান</span>
            </Link>
            <Link
              href="/sahitya"
              className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              <span>সব লেখা পড়ুন →</span>
            </Link>
          </div>
        </div>

        {/* প্রথম আলো-ধাঁচের সম্পাদকীয় লিড + তালিকা বিন্যাস */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {leadWriting && (
            <article className="lg:col-span-6 bg-surface rounded-2xl border border-border-soft overflow-hidden flex flex-col hover:border-accent/40 hover:shadow-[0_6px_24px_rgba(30,36,33,0.06)] transition-all duration-200">
              <Link
                href={`/sahitya/${leadWriting.slug}`}
                className="block relative aspect-[16/10] bg-tint overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={leadWriting.coverImage}
                  alt={leadWriting.coverAlt}
                  loading="lazy"
                  className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 text-xs font-medium bg-surface/95 text-accent border border-accent/20 px-3 py-1 rounded-full">
                  নির্বাচিত প্রধান লেখা
                </span>
              </Link>
              <div className="p-5 sm:p-6 flex-1 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-accent bg-tint px-2.5 py-0.5 rounded-full">
                    {leadWriting.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-ink-muted">
                    <Clock className="h-3.5 w-3.5" />
                    পাঠকাল: {leadWriting.readingTime}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif-bn font-bold text-ink leading-snug">
                  <Link
                    href={`/sahitya/${leadWriting.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {leadWriting.title}
                  </Link>
                </h3>

                <p className="text-sm sm:text-base text-ink-muted line-clamp-3 flex-1">
                  {leadWriting.excerpt}
                </p>

                <div className="pt-3 mt-1 border-t border-border-soft flex items-center justify-between gap-2 text-xs">
                  <span className="text-ink font-medium">
                    {leadWriting.author} · {leadWriting.dateBn}
                  </span>
                  <Link
                    href={`/sahitya/${leadWriting.slug}`}
                    className="text-accent font-semibold shrink-0 hover:underline"
                  >
                    সম্পূর্ণ পড়ুন →
                  </Link>
                </div>
              </div>
            </article>
          )}

          <div className="lg:col-span-6 bg-surface rounded-2xl border border-border-soft divide-y divide-border-soft flex flex-col justify-between">
            {secondaryWritings.map((item) => (
              <article
                key={item.slug}
                className="group p-4 sm:p-5 flex gap-4 items-start hover:bg-canvas/70 transition-colors first:rounded-t-2xl last:rounded-b-2xl"
              >
                <Link
                  href={`/sahitya/${item.slug}`}
                  className="w-28 sm:w-36 aspect-[4/3] rounded-xl bg-tint overflow-hidden shrink-0 border border-border-soft/70"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.coverImage}
                    alt={item.coverAlt}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </Link>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                    <span className="text-accent bg-tint px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="h-3 w-3" />
                      {item.readingTime}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-serif-bn font-bold text-ink leading-snug">
                    <Link
                      href={`/sahitya/${item.slug}`}
                      className="group-hover:text-accent transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-muted line-clamp-2">
                    {item.excerpt}
                  </p>

                  <p className="text-xs text-ink-muted pt-0.5">
                    {item.author}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ৬. গুণীজন ও মেধাবী সংবর্ধনা */}
      <section className="bg-tint/55 border-y border-border-soft py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="সম্মাননা ও স্বীকৃতি"
            title="গুণীজন ও মেধাবী সংবর্ধনা"
            subtitle="প্রতি বছর প্রতিষ্ঠাবার্ষিকীতে স্থানীয় গুণীজন, নারী উদ্যোক্তা, কৃতী শিক্ষার্থী ও নাগরিক উদ্যোগকে সম্মানিত করে সাহিত্য মঞ্চ।"
            actionHref="/press"
            actionLabel="সম্পূর্ণ সম্মাননা আর্কাইভ"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {honorees.map((person) => (
              <div
                key={person.id}
                className="bg-surface rounded-2xl border border-border-soft p-5 flex items-start gap-4 hover:border-accent/35 transition-colors"
              >
                <PersonAvatar
                  name={person.name}
                  photo={person.photo}
                  size="md"
                  variant={person.isGroup ? "botanical" : "accent"}
                />
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-botanical bg-botanical-soft px-2 py-0.5 rounded-full">
                      <Award className="h-3 w-3" />
                      {person.category}
                    </span>
                    <span className="text-[11px] text-ink-muted">
                      {person.year}
                    </span>
                  </div>
                  <h3 className="text-base font-serif-bn font-bold text-ink">
                    {person.name}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">
                    {person.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ৭. সংবাদপত্রে সাহিত্য মঞ্চ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <SectionHeading
          eyebrow="গণমাধ্যমে আমাদের কার্যক্রম"
          title="সংবাদপত্রে সাহিত্য মঞ্চ"
          subtitle="দৈনিক গৌড় বাংলা, দৈনিক সোনার দেশ ও দৈনিক জনতার খবরে প্রকাশিত সাহিত্য মঞ্চের আয়োজনের প্রতিবেদনসমূহ।"
          actionHref="/press"
          actionLabel="সব সংবাদ দেখুন"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pressArticles.map((article) => (
            <a
              key={article.id}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-surface rounded-2xl border border-border-soft p-5 flex flex-col justify-between gap-4 hover:border-accent/40 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-accent">
                    <Newspaper className="h-3.5 w-3.5" />
                    {article.outlet}
                  </span>
                  <span className="text-ink-muted">{article.dateBn}</span>
                </div>
                <h3 className="text-base sm:text-lg font-serif-bn font-bold text-ink group-hover:text-accent transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-ink-muted line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-botanical group-hover:text-accent transition-colors">
                <span>মূল সংবাদ পড়ুন</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ৮. স্থিরচিত্র সম্ভার (গ্যালারি প্রিভিউ) */}
      <section className="bg-surface border-y border-border-soft py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="স্মৃতির অ্যালবাম"
            title="স্থিরচিত্র সম্ভার"
            subtitle="প্রতিষ্ঠাবার্ষিকী, সংবর্ধনা, সাহিত্য আড্ডা ও সাংস্কৃতিক আয়োজনের নির্বাচিত মুহূর্ত।"
            actionHref="/gallery"
            actionLabel="সম্পূর্ণ গ্যালারি দেখুন"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {previewGallery.map((photo) => (
              <Link
                key={photo.id}
                href="/gallery"
                className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-border-soft bg-tint"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent p-3 pt-8">
                  <p className="text-xs sm:text-sm font-medium text-white line-clamp-1">
                    {photo.title}
                  </p>
                  <p className="text-[11px] text-white/80">{photo.dateBn}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ৯. সদস্য হওয়ার আহ্বান (Membership CTA Band) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18">
        <div className="editorial-paper-bg rounded-3xl border border-border-soft p-8 sm:p-12 text-center">
          <div className="max-w-2xl mx-auto space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent bg-surface border border-accent/20 px-3.5 py-1 rounded-full">
              উন্মুক্ত সদস্যপদ
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-bn font-bold text-ink">
              বাংলা সাহিত্য ও সংস্কৃতির এই প্রাঙ্গণে আপনিও যুক্ত হোন
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              আপনি কবিতা লিখুন, গল্প পড়ুন, আবৃত্তি বা সংগীত ভালোবাসুন কিংবা শিবগঞ্জ ও
              চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা ও সংস্কৃতিকে এগিয়ে নিতে চান — সাহিত্য মঞ্চের
              দরজা সবার জন্য উন্মুক্ত।
            </p>
            <AlponaDivider />
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <UserPlus className="h-4 w-4" />
                <span>সদস্যপদের জন্য আবেদন করুন</span>
              </Link>
              <Link
                href="/sahitya/submit"
                className="inline-flex items-center gap-2 bg-surface hover:bg-tint text-ink border border-border-soft font-semibold px-5 py-3 rounded-xl transition-colors"
              >
                <PenLine className="h-4 w-4 text-botanical" />
                <span>সাহিত্য পাতায় লেখা পাঠান</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
