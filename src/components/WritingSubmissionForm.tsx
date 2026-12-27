"use client";

import { useState } from "react";
import { CheckCircle2, Copy, Printer, RotateCcw, Send, Upload } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { submitOrganizationForm } from "@/lib/submitForm";
import type { WritingCategory } from "@/data/writings";

const CATEGORIES: WritingCategory[] = [
  "কবিতা",
  "ছোটগল্প",
  "প্রবন্ধ",
  "সাক্ষাৎকার",
  "আঞ্চলিক ভাষা ও গম্ভীরা",
  "বই আলোচনা",
];

interface WritingFormState {
  title: string;
  category: WritingCategory;
  authorName: string;
  authorBio: string;
  phone: string;
  email: string;
  bodyText: string;
  fileName: string;
}

export function WritingSubmissionForm() {
  const [values, setValues] = useState<WritingFormState>({
    title: "",
    category: "কবিতা",
    authorName: "",
    authorBio: "",
    phone: "",
    email: "",
    bodyText: "",
    fileName: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof WritingFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [receipt, setReceipt] = useState<{
    referenceCode: string;
    submittedAt: string;
    message: string;
    data: WritingFormState;
  } | null>(null);

  const validate = () => {
    const next: Partial<Record<keyof WritingFormState, string>> = {};
    if (!values.title.trim()) next.title = "লেখার শিরোনাম লিখুন।";
    if (!values.authorName.trim()) next.authorName = "লেখকের নাম লিখুন।";
    const digits = values.phone.replace(/[^\d০-৯]/g, "");
    if (!digits || digits.length < 11) {
      next.phone = "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।";
    }
    if (!values.bodyText.trim() && !values.fileName) {
      next.bodyText =
        "অনুগ্রহ করে নিচে ইউনিকোড বাংলায় লেখাটি দিন অথবা ডক/পিডিএফ ফাইল সংযুক্ত করুন।";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const result = await submitOrganizationForm("writing", {
      শিরোনাম: values.title,
      বিভাগ: values.category,
      লেখকের_নাম: values.authorName,
      পরিচিতি: values.authorBio,
      মোবাইল: values.phone,
      ইমেইল: values.email,
      মূল_লেখা: values.bodyText,
      সংযুক্ত_ফাইল: values.fileName,
    });
    setSubmitting(false);

    if (result.ok) {
      setReceipt({
        referenceCode: result.referenceCode,
        submittedAt: result.submittedAt,
        message: result.message,
        data: { ...values },
      });
    }
  };

  const handleCopy = async () => {
    if (!receipt) return;
    const summary = [
      `${siteConfig.fullName} — সাহিত্য পাতায় লেখা জমাদান`,
      `ট্র্যাকিং কোড: ${receipt.referenceCode}`,
      `শিরোনাম: ${receipt.data.title}`,
      `বিভাগ: ${receipt.data.category}`,
      `লেখক: ${receipt.data.authorName}`,
      `মোবাইল: ${receipt.data.phone}`,
      receipt.data.bodyText ? `\n--- লেখা ---\n${receipt.data.bodyText}` : "",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  if (receipt) {
    return (
      <div className="space-y-6">
        <div className="print-card bg-surface rounded-2xl border-2 border-botanical/30 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-soft">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-botanical bg-botanical-soft px-3 py-1 rounded-full">
                <CheckCircle2 className="h-3.5 w-3.5" />
                পাণ্ডুলিপি গৃহীত হয়েছে
              </span>
              <h2 className="text-xl font-serif-bn font-bold text-ink mt-2">
                {receipt.data.title}
              </h2>
            </div>
            <p className="text-sm font-serif-bn font-bold text-accent">
              কোড: {receipt.referenceCode}
            </p>
          </div>

          <p className="text-sm text-ink-muted bg-tint/70 rounded-xl px-4 py-3">
            {receipt.message} সম্পাদকীয় পর্ষদের পর্যালোচনা শেষে নির্বাচিত লেখা সাহিত্য পাতায়
            প্রকাশ করা হবে।
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-xs text-ink-muted">বিভাগ</dt>
              <dd className="font-semibold text-ink">{receipt.data.category}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">লেখকের নাম</dt>
              <dd className="font-semibold text-ink">{receipt.data.authorName}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">মোবাইল</dt>
              <dd className="font-medium text-ink">{receipt.data.phone}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">জমাদানের সময়</dt>
              <dd className="font-medium text-ink">{receipt.submittedAt}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>রসিদ প্রিন্ট করুন</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 bg-surface hover:bg-tint text-ink border border-border-soft text-sm font-semibold px-4 py-2.5 rounded-xl cursor-pointer"
          >
            <Copy className="h-4 w-4 text-botanical" />
            <span>{copied ? "কপি হয়েছে!" : "লেখা ও তথ্য কপি করুন"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              setValues({
                title: "",
                category: "কবিতা",
                authorName: "",
                authorBio: "",
                phone: "",
                email: "",
                bodyText: "",
                fileName: "",
              });
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-accent px-3 py-2 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>আরেকটি লেখা পাঠান</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface rounded-2xl border border-border-soft p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label htmlFor="wr-title" className="block text-sm font-semibold text-ink mb-1.5">
            লেখার শিরোনাম <span className="text-accent">*</span>
          </label>
          <input
            id="wr-title"
            type="text"
            value={values.title}
            onChange={(e) => setValues({ ...values, title: e.target.value })}
            placeholder="আপনার কবিতা, গল্প বা প্রবন্ধের শিরোনাম"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.title && <p className="text-xs text-accent mt-1">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="wr-cat" className="block text-sm font-semibold text-ink mb-1.5">
            বিভাগ <span className="text-accent">*</span>
          </label>
          <select
            id="wr-cat"
            value={values.category}
            onChange={(e) =>
              setValues({ ...values, category: e.target.value as WritingCategory })
            }
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="wr-author" className="block text-sm font-semibold text-ink mb-1.5">
            লেখকের নাম <span className="text-accent">*</span>
          </label>
          <input
            id="wr-author"
            type="text"
            value={values.authorName}
            onChange={(e) => setValues({ ...values, authorName: e.target.value })}
            placeholder="বাংলায় আপনার পূর্ণ নাম"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.authorName && (
            <p className="text-xs text-accent mt-1">{errors.authorName}</p>
          )}
        </div>

        <div>
          <label htmlFor="wr-phone" className="block text-sm font-semibold text-ink mb-1.5">
            মোবাইল নম্বর <span className="text-accent">*</span>
          </label>
          <input
            id="wr-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="০১৭XXXXXXXX"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.phone && <p className="text-xs text-accent mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="wr-email" className="block text-sm font-semibold text-ink mb-1.5">
            ইমেইল (ঐচ্ছিক)
          </label>
          <input
            id="wr-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="example@email.com"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="wr-bio" className="block text-sm font-semibold text-ink mb-1.5">
            সংক্ষিপ্ত লেখক পরিচিতি
          </label>
          <input
            id="wr-bio"
            type="text"
            value={values.authorBio}
            onChange={(e) => setValues({ ...values, authorBio: e.target.value })}
            placeholder="যেমন: শিক্ষার্থী, শিবগঞ্জ, চাঁপাইনবাবগঞ্জ / শিক্ষক ও কবি"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="wr-body" className="block text-sm font-semibold text-ink mb-1.5">
            মূল লেখা (ইউনিকোড / অভ্র বাংলা)
          </label>
          <textarea
            id="wr-body"
            rows={9}
            value={values.bodyText}
            onChange={(e) => setValues({ ...values, bodyText: e.target.value })}
            placeholder="আপনার কবিতা, গল্প, প্রবন্ধ বা আঞ্চলিক ভাষার রচনা এখানে ইউনিকোড বাংলায় লিখুন বা পেস্ট করুন..."
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-3 text-sm text-ink leading-relaxed placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.bodyText && (
            <p className="text-xs text-accent mt-1">{errors.bodyText}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="wr-file" className="block text-sm font-semibold text-ink mb-1.5">
            অথবা পাণ্ডুলিপি ফাইল আপলোড করুন (.docx / .pdf)
          </label>
          <label
            htmlFor="wr-file"
            className="flex items-center gap-2.5 w-full rounded-xl border border-dashed border-border-soft bg-canvas px-4 py-3 text-sm text-ink-muted hover:border-accent/40 cursor-pointer"
          >
            <Upload className="h-4 w-4 text-accent shrink-0" />
            <span className="truncate">
              {values.fileName || "ডকুমেন্ট ফাইল নির্বাচন করুন (.doc, .docx, .pdf)"}
            </span>
          </label>
          <input
            id="wr-file"
            type="file"
            accept=".doc,.docx,.pdf,.txt"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setValues({ ...values, fileName: file ? file.name : "" });
            }}
          />
        </div>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-ink-muted">
          অনুগ্রহ করে মৌলিক ও ইউনিকোড বাংলায় লেখা পাঠান।
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? "পাঠানো হচ্ছে..." : "লেখা জমা দিন"}</span>
        </button>
      </div>
    </form>
  );
}
