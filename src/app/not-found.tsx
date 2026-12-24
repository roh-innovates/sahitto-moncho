import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
      <p className="text-5xl font-serif-bn font-bold text-accent">৪০৪</p>
      <h1 className="text-2xl sm:text-3xl font-serif-bn font-bold text-ink">
        পাতাটি খুঁজে পাওয়া যায়নি
      </h1>
      <p className="text-sm sm:text-base text-ink-muted">
        আপনি যে ঠিকানাটি খুঁজছেন তা হয়তো পরিবর্তিত হয়েছে অথবা বর্তমানে উপলব্ধ নেই।
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>নীড় পাতায় ফিরে যান</span>
        </Link>
      </div>
    </div>
  );
}
