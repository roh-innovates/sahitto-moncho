"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Clock, PenLine, Search, User, X } from "lucide-react";
import { writings, type WritingCategory } from "@/data/writings";
import { toBengaliNumber } from "@/lib/bengali";

const CATEGORIES: ("সব" | WritingCategory)[] = [
  "সব",
  "কবিতা",
  "ছোটগল্প",
  "প্রবন্ধ",
  "সাক্ষাৎকার",
  "আঞ্চলিক ভাষা ও গম্ভীরা",
  "বই আলোচনা",
];

const INITIAL_VISIBLE_AUTHORS = 10;

export function SahityaExplorer() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "সব" | WritingCategory
  >("সব");
  const [selectedAuthor, setSelectedAuthor] = useState<string>("সব");
  const [showAllAuthors, setShowAllAuthors] = useState(false);

  const authors = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of writings) {
      counts.set(item.author, (counts.get(item.author) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, []);

  const visibleAuthors = useMemo(() => {
    if (showAllAuthors || authors.length <= INITIAL_VISIBLE_AUTHORS) {
      return authors;
    }
    const base = authors.slice(0, INITIAL_VISIBLE_AUTHORS);
    if (
      selectedAuthor !== "সব" &&
      !base.some(([name]) => name === selectedAuthor)
    ) {
      const found = authors.find(([name]) => name === selectedAuthor);
      if (found) return [...base, found];
    }
    return base;
  }, [authors, showAllAuthors, selectedAuthor]);

  const hiddenAuthorCount = Math.max(0, authors.length - visibleAuthors.length);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return writings.filter((item) => {
      if (selectedCategory !== "সব" && item.category !== selectedCategory) {
        return false;
      }
      if (selectedAuthor !== "সব" && item.author !== selectedAuthor) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.authorNote.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory, selectedAuthor]);

  return (
    <div className="space-y-8">
      {/* অনুসন্ধান ও বিভাগ ফিল্টার */}
      <div className="bg-surface rounded-2xl border border-border-soft p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="h-4 w-4 text-ink-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="শিরোনাম, লেখক বা বিষয় লিখে খুঁজুন..."
              aria-label="সাহিত্য পাতায় লেখা খুঁজুন"
              className="w-full rounded-xl border border-border-soft bg-canvas pl-4 pr-11 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
            />
          </div>

          <Link
            href="/sahitya/submit"
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shrink-0"
          >
            <PenLine className="h-4 w-4" />
            <span>লেখা পাঠান</span>
          </Link>
        </div>

        {/* বিভাগ পিল */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="লেখার বিভাগ">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-accent text-white"
                    : "bg-canvas text-ink-muted border border-border-soft hover:border-accent/40 hover:text-accent"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* লেখকসমগ্র ডিরেক্টরি ফিল্টার */}
        <div className="pt-4 border-t border-border-soft/80">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted ml-1">
              <User className="h-3.5 w-3.5 text-botanical" />
              লেখকসমগ্র:
            </span>
            <button
              type="button"
              onClick={() => setSelectedAuthor("সব")}
              className={`text-xs px-3 py-1 rounded-full transition-colors cursor-pointer ${
                selectedAuthor === "সব"
                  ? "bg-botanical text-white font-semibold"
                  : "bg-botanical-soft/70 text-botanical hover:bg-botanical-soft"
              }`}
            >
              সব লেখক ({toBengaliNumber(writings.length)})
            </button>
            {visibleAuthors.map(([authorName, count]) => {
              const active = selectedAuthor === authorName;
              return (
                <button
                  key={authorName}
                  type="button"
                  onClick={() => setSelectedAuthor(authorName)}
                  className={`text-xs px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    active
                      ? "bg-botanical text-white font-semibold"
                      : "bg-canvas text-ink-muted border border-border-soft hover:border-botanical/40 hover:text-botanical"
                  }`}
                >
                  {authorName} ({toBengaliNumber(count)})
                </button>
              );
            })}
            {authors.length > INITIAL_VISIBLE_AUTHORS && (
              <button
                type="button"
                onClick={() => setShowAllAuthors((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent bg-tint/70 hover:bg-tint px-3 py-1 rounded-full transition-colors cursor-pointer"
              >
                {showAllAuthors ? (
                  <>
                    <span>কম দেখুন</span>
                    <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    <span>আরও {toBengaliNumber(hiddenAuthorCount)} জন লেখক</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* সক্রিয় ফিল্টার রিসেট বার */}
      {(query || selectedCategory !== "সব" || selectedAuthor !== "সব") && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span>
            মোট <strong className="text-ink">{toBengaliNumber(filtered.length)}টি</strong>{" "}
            লেখা পাওয়া গেছে
          </span>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("সব");
              setSelectedAuthor("সব");
            }}
            className="inline-flex items-center gap-1 text-accent font-semibold hover:underline cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            <span>সব ফিল্টার মুছুন</span>
          </button>
        </div>
      )}

      {/* লেখার গ্রিড */}
      {filtered.length === 0 ? (
        <div className="bg-surface rounded-2xl border border-border-soft p-12 text-center space-y-3">
          <p className="text-base font-serif-bn font-semibold text-ink">
            আপনার অনুসন্ধান অনুযায়ী কোনো লেখা পাওয়া যায়নি।
          </p>
          <p className="text-sm text-ink-muted">
            অন্য কোনো বিভাগ নির্বাচন করুন অথবা নিজের লেখা পাঠিয়ে সাহিত্য পাতাকে সমৃদ্ধ করুন।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.slug}
              className="bg-surface rounded-2xl border border-border-soft overflow-hidden flex flex-col hover:border-accent/40 transition-colors"
            >
              <Link
                href={`/sahitya/${item.slug}`}
                className="block relative aspect-[16/10] bg-tint overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.coverImage}
                  alt={item.coverAlt}
                  loading="lazy"
                  className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
                {item.editorialTag && (
                  <span className="absolute top-3 left-3 text-[11px] font-medium bg-surface/95 text-ink-muted border border-border-soft px-2.5 py-0.5 rounded-full">
                    {item.editorialTag}
                  </span>
                )}
              </Link>

              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-accent bg-tint px-2.5 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-ink-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {item.readingTime}
                  </span>
                </div>

                <h2 className="text-lg font-serif-bn font-bold text-ink leading-snug">
                  <Link
                    href={`/sahitya/${item.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {item.title}
                  </Link>
                </h2>

                <p className="text-sm text-ink-muted line-clamp-3 flex-1">
                  {item.excerpt}
                </p>

                <div className="pt-3 mt-1 border-t border-border-soft flex items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-semibold text-ink">{item.author}</p>
                    <p className="text-ink-muted">{item.dateBn}</p>
                  </div>
                  <Link
                    href={`/sahitya/${item.slug}`}
                    className="text-accent font-semibold hover:underline shrink-0"
                  >
                    সম্পূর্ণ পড়ুন →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
