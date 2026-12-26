import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  UserCheck,
} from "lucide-react";
import { events } from "@/data/events";
import { siteConfig } from "@/data/siteConfig";
import { getEventJsonLd } from "@/lib/seo";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";
import { ShareActions } from "@/components/ShareActions";

export function generateStaticParams() {
  return events.map((ev) => ({ slug: ev.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ev = events.find((item) => item.slug === slug);
  if (!ev) return { title: "অনুষ্ঠান পাওয়া যায়নি" };
  return {
    title: ev.title,
    description: `${ev.dateBn} (${ev.venue}) — ${ev.summary}`,
    alternates: {
      canonical: `/events/${ev.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "bn_BD",
      url: `/events/${ev.slug}`,
      siteName: siteConfig.fullName,
      title: ev.title,
      description: `${ev.dateBn} · ${ev.venue} — ${ev.summary}`,
    },
    twitter: {
      card: "summary_large_image",
      title: ev.title,
      description: `${ev.dateBn} · ${ev.venue} — ${ev.summary}`,
    },
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = events.find((item) => item.slug === slug);

  if (!ev) {
    notFound();
  }

  const jsonLd = getEventJsonLd(ev);
  const calendarUrl = ev.status === "upcoming" ? buildGoogleCalendarUrl(ev) : null;

  return (
    <>
      <ReadingProgressBar />
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Breadcrumbs
          className="mb-5"
          items={[
            { label: "নীড়", href: "/" },
            { label: "অনুষ্ঠান ও প্রতিযোগিতা", href: "/events" },
            { label: ev.category },
          ]}
        />

      {/* শিরোনাম ও মেটা */}
      <header className="space-y-4 mb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-accent bg-tint px-3 py-1 rounded-full">
            {ev.category}
          </span>
          {ev.status === "upcoming" ? (
            <span className="font-semibold text-botanical bg-botanical-soft px-3 py-1 rounded-full">
              আসন্ন আয়োজন
            </span>
          ) : (
            <span className="text-ink-muted bg-surface border border-border-soft px-3 py-1 rounded-full">
              সম্পন্ন আয়োজন
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-4xl font-serif-bn font-bold text-ink leading-snug">
          {ev.title}
        </h1>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted pt-1">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-accent" />
            <strong className="text-ink font-medium">{ev.dateBn}</strong> (
            {ev.banglaDate})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-accent" />
            {ev.timeBn}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-botanical" />
            {ev.venue}
          </span>
        </div>
      </header>

      {/* মূল ছবি */}
      <figure className="bg-surface p-2.5 rounded-2xl border border-border-soft mb-10">
        <div className="aspect-[16/9] rounded-xl overflow-hidden bg-tint">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ev.image}
            alt={ev.imageAlt}
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* বিবরণ */}
        <div className="lg:col-span-8 space-y-8">
          <div className="prose-bn text-base sm:text-[17px] text-ink/90">
            {ev.description.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* মূল আকর্ষণ */}
          <div className="bg-surface rounded-2xl border border-border-soft p-6 space-y-4">
            <h2 className="text-xl font-serif-bn font-bold text-ink">
              আয়োজনের উল্লেখযোগ্য অংশ
            </h2>
            <ul className="space-y-2.5">
              {ev.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-ink/90"
                >
                  <CheckCircle2 className="h-4 w-4 text-botanical mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* অনুষ্ঠান সূচি (যদি থাকে) */}
          {ev.schedule && ev.schedule.length > 0 && (
            <div className="bg-surface rounded-2xl border border-border-soft p-6 space-y-4">
              <h2 className="text-xl font-serif-bn font-bold text-ink">
                অনুষ্ঠান সূচি
              </h2>
              <ol className="space-y-3">
                {ev.schedule.map((slot) => (
                  <li
                    key={slot.time}
                    className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-3 border-b border-border-soft/70 last:border-b-0 last:pb-0"
                  >
                    <span className="text-sm font-semibold text-accent min-w-[120px]">
                      {slot.time}
                    </span>
                    <span className="text-sm sm:text-base text-ink">
                      {slot.activity}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* অতিরিক্ত স্থিরচিত্র */}
          {ev.galleryImages && ev.galleryImages.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-serif-bn font-bold text-ink">
                আয়োজনের স্থিরচিত্র
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ev.galleryImages.map((img) => (
                  <figure
                    key={img.src}
                    className="bg-surface p-2 rounded-xl border border-border-soft"
                  >
                    <div className="aspect-[16/10] rounded-lg overflow-hidden bg-tint">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt={img.caption}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="pt-2 px-1 text-xs text-ink-muted">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* আয়োজন শেয়ার বার */}
          <ShareActions
            variant="bar"
            path={`/events/${ev.slug}`}
            title={ev.title}
            subtitle={`${ev.dateBn} (${ev.banglaDate}) · ${ev.venue}`}
            ogImagePath={`/events/${ev.slug}/opengraph-image`}
            downloadName={`${ev.slug}-card.png`}
            heading="আয়োজনটি সবার সঙ্গে শেয়ার করুন:"
          />
        </div>

        {/* পার্শ্ববর্তী তথ্য বক্স */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-surface rounded-2xl border border-border-soft p-6 space-y-4 sticky top-28">
            <h2 className="text-lg font-serif-bn font-bold text-ink">
              আয়োজন তথ্য
            </h2>

            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs text-ink-muted">তারিখ</dt>
                <dd className="font-semibold text-ink">
                  {ev.dateBn} ({ev.banglaDate})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">স্থান</dt>
                <dd className="font-medium text-ink">{ev.venue}</dd>
              </div>
              {ev.chiefGuest && (
                <div>
                  <dt className="text-xs text-ink-muted">প্রধান অতিথি</dt>
                  <dd className="font-medium text-ink flex items-start gap-1.5 mt-0.5">
                    <UserCheck className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span>{ev.chiefGuest}</span>
                  </dd>
                </div>
              )}
              {ev.presidedBy && (
                <div>
                  <dt className="text-xs text-ink-muted">সভাপতিত্ব</dt>
                  <dd className="font-medium text-ink">{ev.presidedBy}</dd>
                </div>
              )}
              {ev.registrationDeadline && (
                <div>
                  <dt className="text-xs text-ink-muted">নিবন্ধনের শেষ তারিখ</dt>
                  <dd className="font-semibold text-accent">
                    {ev.registrationDeadline}
                  </dd>
                </div>
              )}
            </dl>

            <div className="pt-3 border-t border-border-soft space-y-2.5">
              {ev.registrationOpen && (
                <Link
                  href={`/events?program=${encodeURIComponent(ev.shortTitle)}#registration-form`}
                  className="w-full inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white text-sm font-semibold px-4 py-3 rounded-xl transition-colors"
                >
                  এই আয়োজনে নিবন্ধন করুন
                </Link>
              )}

              {calendarUrl && (
                <a
                  href={calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-canvas hover:bg-tint text-ink border border-border-soft hover:border-accent/35 text-sm px-4 py-2.5 rounded-xl transition-colors"
                >
                  <CalendarPlus className="h-4 w-4 text-botanical" />
                  <span>গুগল ক্যালেন্ডারে যুক্ত করুন</span>
                </a>
              )}

              {ev.pressUrl && (
                <a
                  href={ev.pressUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-botanical-soft hover:bg-botanical text-botanical hover:text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>সংবাদ প্রতিবেদন ({ev.pressOutlet})</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>

            <ShareActions
              variant="sidebar"
              path={`/events/${ev.slug}`}
              title={ev.title}
              subtitle={`${ev.dateBn} (${ev.banglaDate}) · ${ev.venue}`}
              ogImagePath={`/events/${ev.slug}/opengraph-image`}
              downloadName={`${ev.slug}-card.png`}
              heading="এই আয়োজনটি শেয়ার করুন"
            />
          </div>
        </aside>
      </div>
      </article>
    </>
  );
}
