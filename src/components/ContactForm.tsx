"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, Send } from "lucide-react";
import { submitOrganizationForm } from "@/lib/submitForm";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("সাধারণ জিজ্ঞাসা");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentInfo, setSentInfo] = useState<{
    referenceCode: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError("অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং বার্তা পূরণ করুন।");
      return;
    }
    setError("");
    setSubmitting(true);
    const res = await submitOrganizationForm("contact", {
      নাম: name,
      মোবাইল_বা_ইমেইল: phone,
      বিষয়: subject,
      বার্তা: message,
    });
    setSubmitting(false);
    if (res.ok) {
      setSentInfo({
        referenceCode: res.referenceCode,
        message: res.message,
      });
    }
  };

  if (sentInfo) {
    return (
      <div className="bg-surface rounded-2xl border border-botanical/30 p-6 sm:p-8 space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-botanical bg-botanical-soft px-3 py-1 rounded-full">
          <CheckCircle2 className="h-3.5 w-3.5" />
          বার্তা গৃহীত হয়েছে
        </span>
        <h3 className="text-xl font-serif-bn font-bold text-ink">
          ধন্যবাদ, {name}! আপনার বার্তাটি আমাদের কাছে পৌঁছেছে।
        </h3>
        <p className="text-sm text-ink-muted">
          রেফারেন্স কোড: <strong className="text-ink">{sentInfo.referenceCode}</strong> —{" "}
          {sentInfo.message}
        </p>
        <button
          type="button"
          onClick={() => {
            setSentInfo(null);
            setName("");
            setPhone("");
            setMessage("");
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>নতুন বার্তা পাঠান</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface rounded-2xl border border-border-soft p-6 sm:p-7 space-y-4"
    >
      <h2 className="text-xl font-serif-bn font-bold text-ink">
        সরাসরি বার্তা পাঠান
      </h2>
      <p className="text-sm text-ink-muted">
        অনুষ্ঠান, প্রতিযোগিতা, সদস্যপদ কিংবা যেকোনো পরামর্শের জন্য আমাদের লিখে জানান।
      </p>

      {error && (
        <p className="text-xs font-medium text-accent bg-tint px-3.5 py-2.5 rounded-xl">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="ct-name"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            আপনার নাম <span className="text-accent">*</span>
          </label>
          <input
            id="ct-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="বাংলায় পূর্ণ নাম"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="ct-phone"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            মোবাইল নম্বর / ইমেইল <span className="text-accent">*</span>
          </label>
          <input
            id="ct-phone"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="০১৭XXXXXXXX"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="ct-subject"
          className="block text-sm font-semibold text-ink mb-1.5"
        >
          বার্তার বিষয়
        </label>
        <select
          id="ct-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
        >
          <option value="সাধারণ জিজ্ঞাসা">সাধারণ জিজ্ঞাসা</option>
          <option value="প্রতিযোগিতা ও অনুষ্ঠান সংক্রান্ত">
            প্রতিযোগিতা ও অনুষ্ঠান সংক্রান্ত
          </option>
          <option value="সদস্যপদ সংক্রান্ত">সদস্যপদ সংক্রান্ত</option>
          <option value="সাহিত্য পাতা ও প্রকাশনা">সাহিত্য পাতা ও প্রকাশনা</option>
          <option value="পরামর্শ ও সহযোগিতা">পরামর্শ ও সহযোগিতা</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="ct-msg"
          className="block text-sm font-semibold text-ink mb-1.5"
        >
          আপনার বার্তা <span className="text-accent">*</span>
        </label>
        <textarea
          id="ct-msg"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="এখানে বিস্তারিত লিখুন..."
          className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer"
      >
        <Send className="h-4 w-4" />
        <span>{submitting ? "পাঠানো হচ্ছে..." : "বার্তা পাঠান"}</span>
      </button>
    </form>
  );
}
