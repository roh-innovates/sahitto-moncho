"use client";

import Link from "next/link";
import { useState } from "react";
import { Calendar, Clock, ExternalLink, MapPin } from "lucide-react";
import { events, type EventCategory } from "@/data/events";
import { ShareActions } from "./ShareActions";

const FILTER_TABS: ("সব" | EventCategory)[] = [
  "সব",
  "আসন্ন আয়োজন",
  "প্রতিযোগিতা",
  "প্রতিষ্ঠাবার্ষিকী",
  "দিবস উদযাপন",
  "পাঠচক্র ও মোড়ক উন্মোচন",
];

export function EventsExplorer() {
  const [activeTab, setActiveTab] = useState<"সব" | EventCategory>("সব");

  const filtered =
    activeTab === "সব"
      ? events
      : events.filter((ev) => ev.categories.includes(activeTab));

  return (
    <div className="space-y-8">
      {/* ফিল্টার ট্যাব */}
      <div
        role="tablist"
        aria-label="অনুষ্ঠানের বিভাগ"
        className="flex flex-wrap gap-2"
      >
        {FILTER_TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-accent text-white shadow-xs"
                  : "bg-surface text-ink-muted border border-border-soft hover:border-accent/40 hover:text-accent"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* ফলাফল তালিকা */}
      {filtered.length === 0 ? (
        <div className="bg-surface rounded-2xl border border-border-soft p-10 text-center text-ink-muted">
          এই বিভাগে বর্তমানে কোনো অনুষ্ঠান তালিকাভুক্ত নেই।
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((ev) => (
            <article
              key={ev.slug}
              className="bg-surface rounded-2xl border border-border-soft overflow-hidden flex flex-col hover:border-accent/35 transition-colors"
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
                  className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  {ev.status === "upcoming" && (
                    <span className="text-[11px] font-semibold bg-botanical text-white px-2.5 py-1 rounded-full">
                      আসন্ন
                    </span>
                  )}
                  <span className="text-[11px] font-semibold bg-surface/95 text-ink border border-border-soft px-2.5 py-1 rounded-full">
                    {ev.category}
                  </span>
                </div>
              </Link>

              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1 font-semibold text-accent">
                    <Calendar className="h-3.5 w-3.5" />
                    {ev.dateBn}
                  </span>
                  <span>· {ev.banglaDate}</span>
                </div>

                <h3 className="text-lg font-serif-bn font-bold text-ink leading-snug">
                  <Link
                    href={`/events/${ev.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {ev.title}
                  </Link>
                </h3>

                <p className="text-sm text-ink-muted line-clamp-3 flex-1">
                  {ev.summary}
                </p>

                <div className="space-y-1 text-xs text-ink-muted pt-1">
                  <p className="flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-botanical mt-0.5 shrink-0" />
                    <span>{ev.venue}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-accent shrink-0" />
                    <span>{ev.timeBn}</span>
                  </p>
                </div>

                <div className="pt-3 mt-1 border-t border-border-soft space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {ev.registrationOpen ? (
                      <a
                        href={`?program=${encodeURIComponent(ev.shortTitle)}#registration-form`}
                        className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors"
                      >
                        নিবন্ধন করুন
                      </a>
                    ) : ev.pressUrl ? (
                      <a
                        href={ev.pressUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-botanical hover:text-accent"
                      >
                        <span>{ev.pressOutlet}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-xs text-ink-muted">সম্পন্ন আয়োজন</span>
                    )}

                    <Link
                      href={`/events/${ev.slug}`}
                      className="text-xs font-semibold text-accent hover:underline"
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
      )}
    </div>
  );
}
