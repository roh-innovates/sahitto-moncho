import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { WritingSubmissionForm } from "@/components/WritingSubmissionForm";
import { buildPageOgImageUrl } from "@/lib/seo";

const submitOgImage = buildPageOgImageUrl({
  badge: "লেখা আহ্বান · সাহিত্য পাতা",
  title: "সাহিত্য পাতায় আপনার মৌলিক লেখা পাঠান",
  meta: "ইউনিকোড / অভ্র বাংলা অথবা .docx / .pdf পাণ্ডুলিপি",
  subtitle:
    "কবিতা, ছোটগল্প, প্রবন্ধ, বই আলোচনা ও চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষার লেখা অনলাইনে জমা দিন।",
  image: "/assets/generated/upcoming-monthly-adda.webp",
  tone: "botanical",
});

export const metadata: Metadata = {
  title: "লেখা পাঠান — সাহিত্য পাতা",
  description:
    "সাহিত্য মঞ্চ, শিবগঞ্জের অনলাইন সাহিত্য পাতায় প্রকাশের জন্য ইউনিকোড/অভ্র বাংলায় কবিতা, ছোটগল্প, প্রবন্ধ ও আঞ্চলিক ভাষার লেখা জমা দিন।",
  alternates: { canonical: "/sahitya/submit" },
  openGraph: {
    url: "/sahitya/submit",
    title: "লেখা পাঠান — সাহিত্য পাতা | সাহিত্য মঞ্চ, শিবগঞ্জ",
    description:
      "ইউনিকোড/অভ্র বাংলায় কবিতা, ছোটগল্প, প্রবন্ধ ও আঞ্চলিক ভাষার লেখা অনলাইনে জমা দিন।",
    images: [{ url: submitOgImage, width: 1200, height: 630, alt: "লেখা পাঠান — সাহিত্য পাতা" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [submitOgImage],
  },
};

const GUIDELINES = [
  "লেখাটি অবশ্যই লেখকের নিজস্ব ও মৌলিক হতে হবে।",
  "ইউনিকোড / অভ্র ফন্টে বাংলায় লিখে সরাসরি ফরমে অথবা .docx / .pdf আকারে পাঠান।",
  "চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা, লোকসংস্কৃতি ও গম্ভীরা বিষয়ক লেখাকে বিশেষ উৎসাহ দেওয়া হয়।",
  "সম্পাদকীয় পর্ষদের যাচাই-বাছাই শেষে নির্বাচিত লেখা সাহিত্য পাতায় প্রকাশ করা হবে।",
];

export default function SubmitWritingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="no-print space-y-4">
        <Link
          href="/sahitya"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>সাহিত্য পাতায় ফিরে যান</span>
        </Link>

        <h1 className="text-3xl sm:text-4xl font-serif-bn font-bold text-ink">
          সাহিত্য পাতায় লেখা পাঠান
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          আপনার স্বরচিত কবিতা, ছোটগল্প, প্রবন্ধ, বই আলোচনা বা আঞ্চলিক ভাষার লেখা নিচের
          ফরমের মাধ্যমে আমাদের সম্পাদকীয় বিভাগে পাঠিয়ে দিন।
        </p>

        <div className="bg-tint/65 border border-border-soft rounded-2xl p-5 space-y-2.5">
          <h2 className="text-sm font-serif-bn font-bold text-ink">
            লেখা পাঠানোর সংক্ষিপ্ত নির্দেশিকা
          </h2>
          <ul className="space-y-1.5 text-xs sm:text-sm text-ink-muted">
            {GUIDELINES.map((g) => (
              <li key={g} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-botanical mt-0.5 shrink-0" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <WritingSubmissionForm />
    </div>
  );
}
