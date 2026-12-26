"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  ExternalLink,
  Newspaper,
  Search,
  Users,
  X,
} from "lucide-react";
import { writings } from "@/data/writings";
import { events } from "@/data/events";
import { notices } from "@/data/notices";
import { pressArticles } from "@/data/press";
import { honorees } from "@/data/honorees";
import { advisoryBoard, executiveCommittee } from "@/data/committee";
import { toBengaliNumber } from "@/lib/bengali";

interface SearchEntry {
  id: string;
  group:
    | "সাহিত্য পাতা"
    | "অনুষ্ঠান ও প্রতিযোগিতা"
    | "বিজ্ঞপ্তি"
    | "সংবাদ"
    | "গুণীজন ও কমিটি";
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  searchText: string;
}

const ALL_ENTRIES: SearchEntry[] = [
  ...writings.map((w) => ({
    id: `w-${w.slug}`,
    group: "সাহিত্য পাতা" as const,
    title: w.title,
    subtitle: `${w.category} · ${w.author} · ${w.readingTime}`,
    href: `/sahitya/${w.slug}`,
    searchText: `${w.title} ${w.category} ${w.author} ${w.excerpt} ${
      w.sourceNote ?? ""
    } ${(w.regionalWords ?? [])
      .map((r) => `${r.regional} ${r.standard}`)
      .join(" ")}`.toLowerCase(),
  })),
  ...events.map((ev) => ({
    id: `e-${ev.slug}`,
    group: "অনুষ্ঠান ও প্রতিযোগিতা" as const,
    title: ev.title,
    subtitle: `${ev.dateBn} · ${ev.venue}`,
    href: `/events/${ev.slug}`,
    searchText:
      `${ev.title} ${ev.category} ${ev.venue} ${ev.dateBn} ${ev.summary}`.toLowerCase(),
  })),
  ...notices.map((n) => ({
    id: `n-${n.id}`,
    group: "বিজ্ঞপ্তি" as const,
    title: n.title,
    subtitle: `${n.category} · ${n.dateBn}`,
    href: n.href,
    searchText: `${n.title} ${n.category} ${n.summary}`.toLowerCase(),
  })),
  ...pressArticles.map((p) => ({
    id: `p-${p.id}`,
    group: "সংবাদ" as const,
    title: p.title,
    subtitle: `${p.outlet} · ${p.dateBn}`,
    href: p.url,
    external: true,
    searchText: `${p.title} ${p.outlet} ${p.excerpt} ${p.tag}`.toLowerCase(),
  })),
  ...honorees.map((h) => ({
    id: `h-${h.id}`,
    group: "গুণীজন ও কমিটি" as const,
    title: h.name,
    subtitle: `${h.category} (${h.year})`,
    href: "/press",
    searchText: `${h.name} ${h.category} ${h.description} ${h.year}`.toLowerCase(),
  })),
  ...[...executiveCommittee, ...advisoryBoard].map((m) => ({
    id: `c-${m.id}`,
    group: "গুণীজন ও কমিটি" as const,
    title: m.name,
    subtitle: `${m.role} · সাহিত্য মঞ্চ`,
    href: "/about",
    searchText: `${m.name} ${m.role} ${m.bio}`.toLowerCase(),
  })),
];

const QUICK_TOPICS = [
  "কবিতা",
  "প্রতিযোগিতা",
  "প্রতিষ্ঠাবার্ষিকী",
  "আঞ্চলিক ভাষা",
  "নজরুল",
  "সদস্যপদ",
];

function GroupIcon({ group }: { group: SearchEntry["group"] }) {
  switch (group) {
    case "সাহিত্য পাতা":
      return <BookOpen className="h-4 w-4 text-accent shrink-0" />;
    case "অনুষ্ঠান ও প্রতিযোগিতা":
      return <Calendar className="h-4 w-4 text-botanical shrink-0" />;
    case "বিজ্ঞপ্তি":
      return <Bell className="h-4 w-4 text-accent shrink-0" />;
    case "সংবাদ":
      return <Newspaper className="h-4 w-4 text-botanical shrink-0" />;
    default:
      return <Users className="h-4 w-4 text-accent shrink-0" />;
  }
}

export function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_ENTRIES.filter((entry) => entry.searchText.includes(q)).slice(
      0,
      12
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ওয়েবসাইট অনুসন্ধান"
      className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-xs flex items-start justify-center p-4 sm:pt-20 no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface rounded-2xl border border-border-soft shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* সার্চ ইনপুট বার */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-border-soft bg-canvas/60">
          <Search className="h-5 w-5 text-accent shrink-0" strokeWidth={1.8} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="কবিতা, অনুষ্ঠান, প্রতিযোগিতা, গুণীজন বা সংবাদ খুঁজুন..."
            aria-label="অনুসন্ধান শব্দ লিখুন"
            className="flex-1 bg-transparent text-base text-ink placeholder:text-ink-muted/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs text-ink-muted hover:text-accent px-2 py-1 cursor-pointer"
            >
              মুছুন
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="অনুসন্ধান বন্ধ করুন"
            className="h-8 w-8 rounded-lg border border-border-soft bg-surface text-ink hover:text-accent flex items-center justify-center cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ফলাফল বা দ্রুত টপিক */}
        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5">
          {!query.trim() ? (
            <div className="space-y-4">
              <p className="text-xs text-ink-muted">জনপ্রিয় অনুসন্ধান:</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setQuery(topic)}
                    className="text-xs bg-canvas hover:bg-tint text-ink hover:text-accent border border-border-soft px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    {topic}
                  </button>
                ))}
              </div>
              <div className="pt-3 border-t border-border-soft/80 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-botanical" />
                  সাহিত্য, অনুষ্ঠান, বিজ্ঞপ্তি ও সংবাদের তাৎক্ষণিক অনুসন্ধান
                </span>
                <span>বন্ধ করতে Esc চাপুন</span>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="font-serif-bn font-semibold text-base text-ink">
                “{query}” এর জন্য কোনো ফলাফল পাওয়া যায়নি
              </p>
              <p className="text-xs text-ink-muted">
                অন্য কোনো বাংলা শব্দ (যেমন: কবিতা, গম্ভীরা, প্রতিষ্ঠাবার্ষিকী) দিয়ে খুঁজে দেখুন।
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs text-ink-muted pb-1">
                {toBengaliNumber(results.length)}টি ফলাফল পাওয়া গেছে
              </p>
              <ul className="divide-y divide-border-soft/80">
                {results.map((item) =>
                  item.external ? (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="flex items-start justify-between gap-3 py-3 px-2 rounded-xl hover:bg-canvas transition-colors"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="mt-1">
                            <GroupIcon group={item.group} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs text-botanical">{item.group}</p>
                            <p className="text-sm font-serif-bn font-semibold text-ink line-clamp-1">
                              {item.title}
                            </p>
                            <p className="text-xs text-ink-muted line-clamp-1">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <ExternalLink className="h-4 w-4 text-ink-muted shrink-0 mt-1" />
                      </a>
                    </li>
                  ) : (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="flex items-start gap-3 py-3 px-2 rounded-xl hover:bg-canvas transition-colors"
                      >
                        <div className="mt-1">
                          <GroupIcon group={item.group} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-accent">{item.group}</p>
                          <p className="text-sm font-serif-bn font-semibold text-ink line-clamp-1">
                            {item.title}
                          </p>
                          <p className="text-xs text-ink-muted line-clamp-1">
                            {item.subtitle}
                          </p>
                        </div>
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
