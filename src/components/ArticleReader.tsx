"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Calendar,
  Clock,
  Languages,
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

const THEME_STORAGE_KEY = "sahittomoncho_reading_theme";

const THEME_INLINE_STYLES: Record<
  ReadingTheme,
  {
    pageBg: string;
    pageColor: string;
    cardBg: string;
    cardBorder: string;
    textColor: string;
    mutedColor: string;
    headingColor: string;
  }
> = {
  light: {
    pageBg: "#faf8f5",
    pageColor: "#1e2421",
    cardBg: "#ffffff",
    cardBorder: "#eae4dc",
    textColor: "#1e2421",
    mutedColor: "#59615c",
    headingColor: "#1e2421",
  },
  sepia: {
    pageBg: "#efe2c8",
    pageColor: "#332518",
    cardBg: "#f7ecd6",
    cardBorder: "#d9c59e",
    textColor: "#332518",
    mutedColor: "#66503b",
    headingColor: "#2b1d11",
  },
  night: {
    pageBg: "#141816",
    pageColor: "#ece8df",
    cardBg: "#1d2320",
    cardBorder: "#2f3834",
    textColor: "#ece8df",
    mutedColor: "#b0b8b3",
    headingColor: "#f4f1ea",
  },
};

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

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "sepia" || saved === "night") {
        setTheme(saved);
      }
    } catch {
      // localStorage অনুপলব্ধ হলে নীরব থাকুন
    }
    return () => {
      document.documentElement.removeAttribute("data-reading-theme");
    };
  }, []);

  useEffect(() => {
    if (theme === "light") {
      document.documentElement.removeAttribute("data-reading-theme");
    } else {
      document.documentElement.setAttribute("data-reading-theme", theme);
    }
  }, [theme]);

  const handleSelectTheme = (next: ReadingTheme) => {
    setTheme(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // উপেক্ষা করুন
    }
  };

  const palette = THEME_INLINE_STYLES[theme];

  return (
    <div
      data-reading-theme={theme}
      style={{
        backgroundColor: palette.pageBg,
        color: palette.pageColor,
      }}
      className="reading-surface min-h-[75vh] transition-colors duration-200"
    >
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

            <h1
              style={{ color: palette.headingColor }}
              className="text-2xl sm:text-4xl font-serif-bn font-bold leading-[1.22]"
            >
              {article.title}
            </h1>

            <div
              style={{ borderColor: palette.cardBorder }}
              className="flex flex-wrap items-center justify-between gap-4 pt-2 pb-4 border-b"
            >
              <div className="space-y-1">
                <p
                  style={{ color: palette.headingColor }}
                  className="text-sm sm:text-base font-medium"
                >
                  {article.author}
                </p>
                <p
                  style={{ color: palette.mutedColor }}
                  className="text-xs flex flex-wrap items-center gap-x-3 gap-y-1"
                >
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
                  style={{
                    backgroundColor: palette.cardBg,
                    borderColor: palette.cardBorder,
                  }}
                  className="inline-flex items-center gap-0.5 border rounded-xl p-1"
                  role="group"
                  aria-label="পাঠের রঙের ধরন"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectTheme("light")}
                    aria-pressed={theme === "light"}
                    title="দিনের আলো"
                    style={
                      theme === "light"
                        ? { backgroundColor: "#f4ece6", color: "#8c2d2d" }
                        : { color: palette.mutedColor }
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer"
                  >
                    <Sun className="h-3.5 w-3.5" />
                    <span>আলো</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectTheme("sepia")}
                    aria-pressed={theme === "sepia"}
                    title="বইয়ের কাগজ (সেপিয়া)"
                    style={
                      theme === "sepia"
                        ? { backgroundColor: "#e2cea6", color: "#3b240d" }
                        : { color: palette.mutedColor }
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>সেপিয়া</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectTheme("night")}
                    aria-pressed={theme === "night"}
                    title="রাতের পাঠ"
                    style={
                      theme === "night"
                        ? { backgroundColor: "#2f3834", color: "#f4f1ea" }
                        : { color: palette.mutedColor }
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer"
                  >
                    <Moon className="h-3.5 w-3.5" />
                    <span>রাত</span>
                  </button>
                </div>

                <div
                  style={{
                    backgroundColor: palette.cardBg,
                    borderColor: palette.cardBorder,
                  }}
                  className="inline-flex items-center gap-1 border rounded-xl p-1"
                  aria-label="অক্ষরের আকার পরিবর্তন"
                >
                  <button
                    type="button"
                    onClick={() => setFontIdx((prev) => Math.max(0, prev - 1))}
                    disabled={fontIdx === 0}
                    aria-label="অক্ষর ছোট করুন"
                    style={{ color: palette.headingColor }}
                    className="px-2.5 py-1 rounded-lg text-sm font-serif-bn font-semibold hover:opacity-80 disabled:opacity-35 cursor-pointer transition-opacity"
                  >
                    অ-
                  </button>
                  <span
                    style={{ color: palette.mutedColor }}
                    className="text-xs px-1 select-none"
                  >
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
                    style={{ color: palette.headingColor }}
                    className="px-2.5 py-1 rounded-lg text-sm font-serif-bn font-semibold hover:opacity-80 disabled:opacity-35 cursor-pointer transition-opacity"
                  >
                    অ+
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* প্রচ্ছদ চিত্র */}
          <figure
            style={{
              backgroundColor: palette.cardBg,
              borderColor: palette.cardBorder,
            }}
            className="p-2 rounded-2xl border mb-8 transition-colors duration-200"
          >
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
            style={{
              fontSize: `${fontSize}px`,
              backgroundColor: palette.cardBg,
              borderColor: palette.cardBorder,
              color: palette.textColor,
            }}
            className={`rounded-2xl border p-6 sm:p-9 transition-colors duration-200 ${
              article.isPoetry ? "poetry-bn font-serif-bn" : "prose-bn"
            }`}
          >
            {article.content.map((para, idx) => (
              <p key={idx} className="last:mb-0">
                {para}
              </p>
            ))}

            {article.sourceNote && (
              <p
                style={{
                  borderColor: palette.cardBorder,
                  color: palette.mutedColor,
                }}
                className="mt-6 pt-4 border-t text-xs inline-flex items-center gap-1.5"
              >
                <BookMarked className="h-3.5 w-3.5 text-accent shrink-0" />
                <span>{article.sourceNote}</span>
              </p>
            )}
          </div>

          {/* প্রবন্ধে উল্লিখিত লুপ্তপ্রায় আঞ্চলিক শব্দকোষ (যদি থাকে) */}
          {article.regionalWords && article.regionalWords.length > 0 && (
            <section
              style={{
                backgroundColor: palette.cardBg,
                borderColor: palette.cardBorder,
              }}
              className="mt-7 rounded-2xl border p-5 sm:p-6 space-y-4 transition-colors duration-200"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  style={{ color: palette.headingColor }}
                  className="text-lg sm:text-xl font-serif-bn font-bold border-l-[3.5px] border-botanical pl-3 inline-flex items-center gap-2"
                >
                  <Languages className="h-4.5 w-4.5 text-botanical shrink-0" />
                  <span>প্রবন্ধে উল্লিখিত লুপ্তপ্রায় আঞ্চলিক শব্দকোষ</span>
                </h2>
                <span className="text-xs text-botanical bg-botanical-soft px-2.5 py-0.5 rounded-full">
                  মোট {toBengaliNumber(article.regionalWords.length)}টি শব্দ
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {article.regionalWords.map((entry) => (
                  <div
                    key={entry.regional}
                    style={{
                      backgroundColor: palette.pageBg,
                      borderColor: palette.cardBorder,
                    }}
                    className="rounded-xl border px-3.5 py-2.5 flex items-baseline justify-between gap-2 transition-colors duration-200"
                  >
                    <span className="font-serif-bn font-semibold text-sm text-accent">
                      {entry.regional}
                    </span>
                    <span
                      style={{ color: palette.mutedColor }}
                      className="text-xs text-right"
                    >
                      {entry.standard}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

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
                  style={{
                    backgroundColor: palette.cardBg,
                    borderColor: palette.cardBorder,
                  }}
                  className="group rounded-2xl border hover:border-accent/40 p-4 flex flex-col gap-1 transition-colors"
                >
                  <span
                    style={{ color: palette.mutedColor }}
                    className="inline-flex items-center gap-1 text-xs"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    পূর্ববর্তী লেখা
                  </span>
                  <span
                    style={{ color: palette.headingColor }}
                    className="text-sm sm:text-base font-serif-bn font-semibold group-hover:text-accent transition-colors line-clamp-2"
                  >
                    {prevArticle.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextArticle && (
                <Link
                  href={`/sahitya/${nextArticle.slug}`}
                  style={{
                    backgroundColor: palette.cardBg,
                    borderColor: palette.cardBorder,
                  }}
                  className="group rounded-2xl border hover:border-accent/40 p-4 flex flex-col items-start sm:items-end text-left sm:text-right gap-1 transition-colors"
                >
                  <span
                    style={{ color: palette.mutedColor }}
                    className="inline-flex items-center gap-1 text-xs"
                  >
                    পরবর্তী লেখা
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span
                    style={{ color: palette.headingColor }}
                    className="text-sm sm:text-base font-serif-bn font-semibold group-hover:text-accent transition-colors line-clamp-2"
                  >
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
            <h2
              style={{ color: palette.headingColor }}
              className="text-xl font-serif-bn font-bold border-l-[3.5px] border-accent pl-3"
            >
              সাহিত্য পাতার আরও লেখা
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/sahitya/${item.slug}`}
                  style={{
                    backgroundColor: palette.cardBg,
                    borderColor: palette.cardBorder,
                  }}
                  className="rounded-2xl border p-5 hover:border-accent/40 transition-colors space-y-2"
                >
                  <span className="inline-block text-xs text-accent bg-tint px-2.5 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <h3
                    style={{ color: palette.headingColor }}
                    className="text-base font-serif-bn font-bold leading-snug"
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: palette.mutedColor }} className="text-xs">
                    {item.author} · {item.readingTime}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
