"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Moon,
  Sun,
} from "lucide-react";
import type { WritingItem } from "@/data/writings";
import { AlponaDivider } from "./AlponaDivider";
import { Breadcrumbs } from "./Breadcrumbs";
import { ReadingProgressBar } from "./ReadingProgressBar";
import { ShareActions } from "./ShareActions";
import { toBengaliNumber } from "@/lib/bengali";

const FONT_STEPS = [18, 20, 22, 24] as const;
type ReadingTheme = "light" | "sepia" | "night";

export function ArticleReader({
  article,
  related,
  prevArticle,
  nextArticle,
}: {
  article: WritingItem;
  related: WritingItem[];
  prevArticle?: WritingItem | null;
  nextArticle?: WritingItem | null;
}) {
  const [fontIdx, setFontIdx] = useState(1); // ডিফল্ট ২০px
  const [theme, setTheme] = useState<ReadingTheme>("light");
  const fontSize = FONT_STEPS[fontIdx];

  const readerBoxTheme =
    theme === "night"
      ? "bg-[#1B201E] text-[#ECE8DF] border-[#313834]"
      : theme === "sepia"
      ? "bg-[#F5EBD6] text-[#33271B] border-[#E3D2B1]"
      : "bg-surface text-ink/95 border-border-soft";

  return (
    <>
      <ReadingProgressBar />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Breadcrumbs
          className="mb-5"
          items={[
            { label: "নীড়", href: "/" },
            { label: "সাহিত্য পাতা", href: "/sahitya" },
            { label: article.category },
          ]}
        />

        <article>
          {/* হেডার */}
          <header className="space-y-4 mb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-accent bg-tint px-3 py-1 rounded-full">
                {article.category}
              </span>
              {article.editorialTag && (
                <span className="text-botanical bg-botanical-soft px-3 py-1 rounded-full font-medium">
                  {article.editorialTag}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-serif-bn font-bold text-ink leading-[1.22]">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 pb-4 border-b border-border-soft">
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-medium text-ink">
                  {article.author}
                </p>
                <p className="text-xs text-ink-muted flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>{article.authorNote}</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    {article.dateBn} ({article.banglaDate})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-botanical" />
                    পাঠকাল: {article.readingTime}
                  </span>
                </p>
              </div>

              {/* পাঠকের নিয়ন্ত্রণ বার: পাঠ-থিম (আলো/সেপিয়া/রাত) + ফন্ট সাইজ (অ- / অ+) */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="inline-flex items-center gap-0.5 bg-surface border border-border-soft rounded-xl p-1"
                  role="group"
                  aria-label="পাঠের রঙের ধরন"
                >
                  <button
                    type="button"
                    onClick={() => setTheme("light")}
                    aria-pressed={theme === "light"}
                    title="দিনের আলো"
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                      theme === "light"
                        ? "bg-tint text-accent"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    <span>আলো</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme("sepia")}
                    aria-pressed={theme === "sepia"}
                    title="বইয়ের কাগজ (সেপিয়া)"
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                      theme === "sepia"
                        ? "bg-[#F5EBD6] text-[#5C3D1E]"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>সেপিয়া</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme("night")}
                    aria-pressed={theme === "night"}
                    title="রাতের পাঠ"
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                      theme === "night"
                        ? "bg-ink text-white"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    <span>রাত</span>
                  </button>
                </div>

                <div
                  className="inline-flex items-center gap-1 bg-surface border border-border-soft rounded-xl p-1"
                  aria-label="অক্ষরের আকার পরিবর্তন"
                >
                  <button
                    type="button"
                    onClick={() => setFontIdx((prev) => Math.max(0, prev - 1))}
                    disabled={fontIdx === 0}
                    aria-label="অক্ষর ছোট করুন"
                    className="px-2.5 py-1 rounded-lg text-sm font-serif-bn font-semibold text-ink hover:bg-tint disabled:opacity-40 cursor-pointer transition-colors"
                  >
                    অ-
                  </button>
                  <span className="text-xs text-ink-muted px-1 select-none">
                    {toBengaliNumber(fontSize)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setFontIdx((prev) =>
                        Math.min(FONT_STEPS.length - 1, prev + 1)
                      )
                    }
                    disabled={fontIdx === FONT_STEPS.length - 1}
                    aria-label="অক্ষর বড় করুন"
                    className="px-2.5 py-1 rounded-lg text-sm font-serif-bn font-semibold text-ink hover:bg-tint disabled:opacity-40 cursor-pointer transition-colors"
                  >
                    অ+
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* প্রচ্ছদ চিত্র */}
          <figure className="bg-surface p-2 rounded-2xl border border-border-soft mb-8">
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-tint">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.coverImage}
                alt={article.coverAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </figure>

          {/* মূল রচনা (মনোযোগী পাঠক স্তম্ভ — আলো/সেপিয়া/রাত থিমসহ) */}
          <div
            style={{ fontSize: `${fontSize}px` }}
            className={`rounded-2xl border p-6 sm:p-9 transition-colors duration-200 ${readerBoxTheme} ${
              article.isPoetry ? "poetry-bn font-serif-bn" : "prose-bn"
            }`}
          >
            {article.content.map((para, idx) => (
              <p key={idx} className="last:mb-0">
                {para}
              </p>
            ))}
          </div>

          <AlponaDivider className="my-8" />

          {/* শেয়ার বার */}
          <ShareActions
            variant="bar"
            path={`/sahitya/${article.slug}`}
            title={article.title}
            subtitle={`লেখক: ${article.author}`}
            ogImagePath={`/sahitya/${article.slug}/opengraph-image`}
            downloadName={`${article.slug}-card.png`}
            heading="লেখাটি ভালো লাগলে অন্যদের সঙ্গে শেয়ার করুন:"
          />

          {/* পূর্ববর্তী ও পরবর্তী লেখা নেভিগেশন */}
          {(prevArticle || nextArticle) && (
            <nav
              aria-label="পূর্ববর্তী ও পরবর্তী লেখা"
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {prevArticle ? (
                <Link
                  href={`/sahitya/${prevArticle.slug}`}
                  className="group bg-surface rounded-2xl border border-border-soft hover:border-accent/40 p-4 flex flex-col gap-1 transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    পূর্ববর্তী লেখা
                  </span>
                  <span className="text-sm sm:text-base font-serif-bn font-semibold text-ink group-hover:text-accent transition-colors line-clamp-2">
                    {prevArticle.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextArticle && (
                <Link
                  href={`/sahitya/${nextArticle.slug}`}
                  className="group bg-surface rounded-2xl border border-border-soft hover:border-accent/40 p-4 flex flex-col items-start sm:items-end text-left sm:text-right gap-1 transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                    পরবর্তী লেখা
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm sm:text-base font-serif-bn font-semibold text-ink group-hover:text-accent transition-colors line-clamp-2">
                    {nextArticle.title}
                  </span>
                </Link>
              )}
            </nav>
          )}
        </article>

        {/* সম্পর্কিত লেখা */}
        {related.length > 0 && (
          <section className="mt-12 space-y-5">
            <h2 className="text-xl font-serif-bn font-bold text-ink border-l-[3.5px] border-accent pl-3">
              সাহিত্য পাতার আরও লেখা
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/sahitya/${item.slug}`}
                  className="bg-surface rounded-2xl border border-border-soft p-5 hover:border-accent/40 transition-colors space-y-2"
                >
                  <span className="inline-block text-xs text-accent bg-tint px-2.5 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <h3 className="text-base font-serif-bn font-bold text-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-muted">
                    {item.author} · {item.readingTime}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
