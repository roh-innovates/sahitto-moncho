"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Copy,
  Share2,
} from "lucide-react";
import type { WritingItem } from "@/data/writings";
import { AlponaDivider } from "./AlponaDivider";
import { toBengaliNumber } from "@/lib/bengali";

const FONT_STEPS = [16, 18, 20, 22] as const;

export function ArticleReader({
  article,
  related,
}: {
  article: WritingItem;
  related: WritingItem[];
}) {
  const [fontIdx, setFontIdx] = useState(1); // ডিফল্ট ১৮px
  const [copied, setCopied] = useState(false);

  const fontSize = FONT_STEPS[fontIdx];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ক্লিপবোর্ড অনুপলব্ধ
    }
  };

  const handleFacebookShare = () => {
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      window.location.href
    )}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=640,height=480");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Link
        href="/sahitya"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-accent mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>সাহিত্য পাতায় ফিরে যান</span>
      </Link>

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

          <h1 className="text-2xl sm:text-4xl font-serif-bn font-bold text-ink leading-[1.35]">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 pb-4 border-b border-border-soft">
            <div className="space-y-0.5">
              <p className="text-sm sm:text-base font-semibold text-ink">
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

            {/* পাঠকের ফন্ট সাইজ নিয়ন্ত্রণ (অ- / অ+) */}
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
              <span className="text-[11px] text-ink-muted px-1.5 select-none">
                {toBengaliNumber(fontSize)}
              </span>
              <button
                type="button"
                onClick={() =>
                  setFontIdx((prev) => Math.min(FONT_STEPS.length - 1, prev + 1))
                }
                disabled={fontIdx === FONT_STEPS.length - 1}
                aria-label="অক্ষর বড় করুন"
                className="px-2.5 py-1 rounded-lg text-sm font-serif-bn font-semibold text-ink hover:bg-tint disabled:opacity-40 cursor-pointer transition-colors"
              >
                অ+
              </button>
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

        {/* মূল রচনা (মনোযোগী পাঠক স্তম্ভ) */}
        <div
          style={{ fontSize: `${fontSize}px` }}
          className={
            article.isPoetry
              ? "poetry-bn font-serif-bn text-ink bg-surface rounded-2xl border border-border-soft p-6 sm:p-10"
              : "prose-bn text-ink/95"
          }
        >
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <AlponaDivider className="my-8" />

        {/* শেয়ার বার */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-surface rounded-2xl border border-border-soft p-4 sm:p-5">
          <p className="text-sm font-medium text-ink">
            লেখাটি ভালো লাগলে অন্যদের সঙ্গে শেয়ার করুন:
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleFacebookShare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>ফেসবুকে শেয়ার</span>
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-canvas hover:bg-tint text-ink border border-border-soft px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-botanical" />
                  <span>লিংক কপি হয়েছে</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-ink-muted" />
                  <span>লিংক কপি করুন</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>

      {/* সম্পর্কিত লেখা */}
      {related.length > 0 && (
        <section className="mt-12 space-y-5">
          <h2 className="text-xl font-serif-bn font-bold text-ink">
            সাহিত্য পাতার আরও লেখা
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/sahitya/${item.slug}`}
                className="bg-surface rounded-2xl border border-border-soft p-5 hover:border-accent/40 transition-colors space-y-2"
              >
                <span className="inline-block text-[11px] font-semibold text-accent bg-tint px-2.5 py-0.5 rounded-full">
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
  );
}
