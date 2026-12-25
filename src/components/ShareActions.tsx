"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  MessageCircle,
  Share2,
  X,
} from "lucide-react";

interface ShareActionsProps {
  /** সাইটের আপেক্ষিক পাথ, যেমন: "/events/ekushey-sahitya-o-abritti-protijogita-2027" */
  path: string;
  title: string;
  subtitle?: string;
  /** ডাউনলোডযোগ্য 1200x630 বাংলা OG কার্ডের পাথ */
  ogImagePath?: string;
  downloadName?: string;
  heading?: string;
  variant?: "bar" | "compact" | "sidebar";
}

export function ShareActions({
  path,
  title,
  subtitle,
  ogImagePath,
  downloadName = "sahitto-moncho-card.png",
  heading = "অন্যদের সঙ্গে শেয়ার করুন:",
  variant = "bar",
}: ShareActionsProps) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  const getAbsoluteUrl = () => {
    if (typeof window === "undefined") return path;
    return `${window.location.origin}${path.startsWith("/") ? path : `/${path}`}`;
  };

  const handleFacebookShare = () => {
    const url = getAbsoluteUrl();
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      url
    )}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=640,height=520");
  };

  const handleWhatsAppShare = () => {
    const url = getAbsoluteUrl();
    const text = subtitle
      ? `${title}\n${subtitle}\n${url}`
      : `${title}\n${url}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getAbsoluteUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ক্লিপবোর্ড অনুপলব্ধ হলে নীরব থাকুন
    }
  };

  if (variant === "compact") {
    return (
      <div className="w-full pt-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-ink-muted">আয়োজনটি শেয়ার করুন</span>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={`${title} — শেয়ার অপশন`}
            className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
              open
                ? "bg-tint text-accent border-accent/30"
                : "bg-canvas text-ink-muted border-border-soft hover:text-accent hover:border-accent/35"
            }`}
          >
            {open ? (
              <>
                <X className="h-3.5 w-3.5" />
                <span>বন্ধ</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span>শেয়ার</span>
              </>
            )}
          </button>
        </div>

        {open && (
          <div className="mt-2.5 p-2.5 rounded-xl bg-canvas border border-border-soft flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleFacebookShare}
              className="inline-flex items-center gap-1 text-[11px] bg-accent hover:bg-accent-hover text-white px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <Share2 className="h-3 w-3" />
              <span>ফেসবুক</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="inline-flex items-center gap-1 text-[11px] bg-botanical-soft hover:bg-botanical text-botanical hover:text-white px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <MessageCircle className="h-3 w-3" />
              <span>হোয়াটসঅ্যাপ</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 text-[11px] bg-surface hover:bg-tint text-ink border border-border-soft px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-botanical" />
                  <span>কপি হয়েছে</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 text-ink-muted" />
                  <span>লিংক কপি</span>
                </>
              )}
            </button>

            {ogImagePath && (
              <a
                href={ogImagePath}
                download={downloadName}
                className="inline-flex items-center gap-1 text-[11px] bg-surface hover:bg-tint text-accent border border-border-soft px-2.5 py-1.5 rounded-lg transition-colors"
              >
                <Download className="h-3 w-3" />
                <span>কার্ড (PNG)</span>
              </a>
            )}
          </div>
        )}
      </div>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="pt-3 border-t border-border-soft space-y-2.5">
        <p className="text-xs text-ink-muted">{heading}</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleFacebookShare}
            className="inline-flex items-center justify-center gap-1.5 text-xs bg-tint hover:bg-accent text-accent hover:text-white border border-accent/20 px-3 py-2 rounded-lg transition-colors cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 shrink-0" />
            <span>ফেসবুক</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="inline-flex items-center justify-center gap-1.5 text-xs bg-botanical-soft hover:bg-botanical text-botanical hover:text-white px-3 py-2 rounded-lg transition-colors cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>হোয়াটসঅ্যাপ</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-1.5 text-xs bg-canvas hover:bg-tint text-ink border border-border-soft px-3 py-2 rounded-lg transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-botanical shrink-0" />
                <span>কপি হয়েছে</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                <span>লিংক কপি</span>
              </>
            )}
          </button>

          {ogImagePath && (
            <a
              href={ogImagePath}
              download={downloadName}
              className="inline-flex items-center justify-center gap-1.5 text-xs bg-canvas hover:bg-tint text-accent border border-border-soft px-3 py-2 rounded-lg transition-colors"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>কার্ড (PNG)</span>
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-surface rounded-2xl border border-border-soft p-4 sm:p-5">
      <p className="text-sm font-medium text-ink">{heading}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleFacebookShare}
          className="inline-flex items-center gap-1.5 text-xs bg-accent hover:bg-accent-hover text-white px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span>ফেসবুকে শেয়ার</span>
        </button>

        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex items-center gap-1.5 text-xs bg-botanical-soft hover:bg-botanical text-botanical hover:text-white px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>হোয়াটসঅ্যাপ</span>
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 text-xs bg-canvas hover:bg-tint text-ink border border-border-soft px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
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

        {ogImagePath && (
          <a
            href={ogImagePath}
            download={downloadName}
            className="inline-flex items-center gap-1.5 text-xs bg-canvas hover:bg-tint text-accent border border-border-soft px-3.5 py-2 rounded-lg transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>শেয়ার কার্ড (PNG)</span>
          </a>
        )}
      </div>
    </div>
  );
}
