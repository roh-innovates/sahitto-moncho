"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Printer,
  RotateCcw,
  Upload,
  UserPlus,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { formatBanglaIsoDate } from "@/lib/bengali";
import { submitOrganizationForm } from "@/lib/submitForm";

const INTEREST_OPTIONS = [
  "কবিতা/লেখালেখি",
  "আবৃত্তি",
  "সংগীত",
  "সাংগঠনিক কাজ",
  "আঞ্চলিক ভাষা গবেষণা",
  "অন্যান্য",
];

interface MembershipValues {
  fullName: string;
  guardianName: string;
  dob: string;
  phone: string;
  email: string;
  address: string;
  occupation: string;
  interests: string[];
  bio: string;
  photoPreview: string;
  photoName: string;
}

const INITIAL_VALUES: MembershipValues = {
  fullName: "",
  guardianName: "",
  dob: "",
  phone: "",
  email: "",
  address: "",
  occupation: "",
  interests: [],
  bio: "",
  photoPreview: "",
  photoName: "",
};

export function MembershipForm() {
  const [values, setValues] = useState<MembershipValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<
    Partial<Record<keyof MembershipValues, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    submittedAt: string;
    message: string;
    data: MembershipValues;
  } | null>(null);

  const toggleInterest = (option: string) => {
    setValues((prev) => {
      const exists = prev.interests.includes(option);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((item) => item !== option)
          : [...prev.interests, option],
      };
    });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setValues((prev) => ({ ...prev, photoPreview: "", photoName: "" }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setValues((prev) => ({
        ...prev,
        photoPreview: typeof reader.result === "string" ? reader.result : "",
        photoName: file.name,
      }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const next: Partial<Record<keyof MembershipValues, string>> = {};
    if (!values.fullName.trim()) next.fullName = "আপনার পূর্ণ নাম বাংলায় লিখুন।";
    if (!values.guardianName.trim()) {
      next.guardianName = "পিতা বা মাতার নাম লিখুন।";
    }
    if (!values.dob) next.dob = "জন্ম তারিখ নির্বাচন করুন।";
    const digits = values.phone.replace(/[^\d০-৯]/g, "");
    if (!digits || digits.length < 11) {
      next.phone = "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।";
    }
    if (!values.address.trim()) {
      next.address = "বর্তমান ঠিকানা (গ্রাম/মহল্লা, উপজেলা, জেলা) লিখুন।";
    }
    if (!values.occupation.trim()) {
      next.occupation = "পেশা অথবা শিক্ষাপ্রতিষ্ঠানের নাম লিখুন।";
    }
    if (values.interests.length === 0) {
      next.interests = "অন্তত একটি আগ্রহ বা দক্ষতার ক্ষেত্র নির্বাচন করুন।";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const result = await submitOrganizationForm("membership", {
      পূর্ণ_নাম: values.fullName,
      পিতা_মাতার_নাম: values.guardianName,
      জন্ম_তারিখ: values.dob,
      মোবাইল: values.phone,
      ইমেইল: values.email,
      ঠিকানা: values.address,
      পেশা_শিক্ষাপ্রতিষ্ঠান: values.occupation,
      আগ্রহের_ক্ষেত্র: values.interests.join(", "),
      সংক্ষিপ্ত_পরিচিতি: values.bio,
      ছবির_ফাইল: values.photoName,
    });
    setSubmitting(false);

    if (result.ok) {
      setConfirmation({
        referenceCode: result.referenceCode,
        submittedAt: result.submittedAt,
        message: result.message,
        data: { ...values },
      });
    }
  };

  const handleCopy = async () => {
    if (!confirmation) return;
    const text = [
      `${siteConfig.fullName} — সদস্যপদ আবেদন সারাংশ`,
      `আবেদন কোড: ${confirmation.referenceCode}`,
      `পূর্ণ নাম: ${confirmation.data.fullName}`,
      `পিতা/মাতা: ${confirmation.data.guardianName}`,
      `জন্ম তারিখ: ${formatBanglaIsoDate(confirmation.data.dob)}`,
      `মোবাইল: ${confirmation.data.phone}`,
      confirmation.data.email ? `ইমেইল: ${confirmation.data.email}` : "",
      `ঠিকানা: ${confirmation.data.address}`,
      `পেশা/শিক্ষাপ্রতিষ্ঠান: ${confirmation.data.occupation}`,
      `আগ্রহ ও দক্ষতা: ${confirmation.data.interests.join(", ")}`,
      confirmation.data.bio
        ? `সংক্ষিপ্ত পরিচিতি: ${confirmation.data.bio}`
        : "",
      `জমাদানের সময়: ${confirmation.submittedAt}`,
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  if (confirmation) {
    return (
      <div className="space-y-6">
        <div className="print-card bg-surface rounded-2xl border-2 border-accent/30 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-border-soft">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.logoPath}
                alt="সাহিত্য মঞ্চ"
                className="h-12 w-12 rounded-lg border border-border-soft p-0.5 bg-white object-contain mix-blend-multiply"
              />
              <div>
                <p className="font-serif-bn font-bold text-lg text-ink">
                  {siteConfig.fullName}
                </p>
                <p className="text-xs font-semibold text-accent">
                  সদস্যপদ আবেদন নিশ্চিতকরণ সারাংশ
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-botanical bg-botanical-soft px-3 py-1 rounded-full">
                <CheckCircle2 className="h-3.5 w-3.5" />
                আবেদন গৃহীত হয়েছে
              </span>
              <p className="text-sm font-serif-bn font-bold text-ink mt-1.5">
                কোড: {confirmation.referenceCode}
              </p>
            </div>
          </div>

          <p className="text-sm text-ink-muted bg-tint/70 rounded-xl px-4 py-3">
            {confirmation.message} আমাদের কার্যকরী পরিষদের প্রতিনিধি শীঘ্রই আপনার সাথে
            যোগাযোগ করবেন।
          </p>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {confirmation.data.photoPreview && (
              <div className="h-24 w-24 rounded-xl overflow-hidden border border-border-soft bg-tint shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={confirmation.data.photoPreview}
                  alt={confirmation.data.fullName}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm flex-1 w-full">
              <div className="border-b border-border-soft/70 pb-2">
                <dt className="text-xs text-ink-muted">পূর্ণ নাম</dt>
                <dd className="font-semibold text-ink">
                  {confirmation.data.fullName}
                </dd>
              </div>
              <div className="border-b border-border-soft/70 pb-2">
                <dt className="text-xs text-ink-muted">পিতা/মাতার নাম</dt>
                <dd className="font-medium text-ink">
                  {confirmation.data.guardianName}
                </dd>
              </div>
              <div className="border-b border-border-soft/70 pb-2">
                <dt className="text-xs text-ink-muted">জন্ম তারিখ</dt>
                <dd className="font-medium text-ink">
                  {formatBanglaIsoDate(confirmation.data.dob)}
                </dd>
              </div>
              <div className="border-b border-border-soft/70 pb-2">
                <dt className="text-xs text-ink-muted">মোবাইল নম্বর</dt>
                <dd className="font-medium text-ink">{confirmation.data.phone}</dd>
              </div>
              {confirmation.data.email && (
                <div className="border-b border-border-soft/70 pb-2">
                  <dt className="text-xs text-ink-muted">ইমেইল</dt>
                  <dd className="font-medium text-ink break-all">
                    {confirmation.data.email}
                  </dd>
                </div>
              )}
              <div className="border-b border-border-soft/70 pb-2">
                <dt className="text-xs text-ink-muted">পেশা / শিক্ষাপ্রতিষ্ঠান</dt>
                <dd className="font-medium text-ink">
                  {confirmation.data.occupation}
                </dd>
              </div>
              <div className="border-b border-border-soft/70 pb-2 sm:col-span-2">
                <dt className="text-xs text-ink-muted">বর্তমান ঠিকানা</dt>
                <dd className="font-medium text-ink">
                  {confirmation.data.address}
                </dd>
              </div>
              <div className="border-b border-border-soft/70 pb-2 sm:col-span-2">
                <dt className="text-xs text-ink-muted">আগ্রহ ও দক্ষতার ক্ষেত্র</dt>
                <dd className="font-medium text-botanical">
                  {confirmation.data.interests.join(" · ")}
                </dd>
              </div>
              {confirmation.data.bio && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-ink-muted">সংক্ষিপ্ত পরিচিতি</dt>
                  <dd className="text-ink/90 mt-0.5">{confirmation.data.bio}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="pt-4 border-t border-border-soft flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span>জমাদানের সময়: {confirmation.submittedAt}</span>
            <span>{siteConfig.fullLocation}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>আবেদন সারাংশ প্রিন্ট / সংরক্ষণ</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 bg-surface hover:bg-tint text-ink border border-border-soft text-sm font-semibold px-4 py-2.5 rounded-xl cursor-pointer"
          >
            <Copy className="h-4 w-4 text-botanical" />
            <span>{copied ? "তথ্য কপি হয়েছে!" : "তথ্য কপি করুন"}</span>
          </button>
          <a
            href={siteConfig.contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-botanical bg-botanical-soft hover:bg-botanical hover:text-white px-4 py-2.5 rounded-xl transition-colors"
          >
            <span>ফেসবুক পেজে বার্তা দিন</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setValues(INITIAL_VALUES);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-accent px-3 py-2 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>নতুন আবেদন</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface rounded-2xl border border-border-soft p-6 sm:p-8 space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="mem-name"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            পূর্ণ নাম (বাংলায়) <span className="text-accent">*</span>
          </label>
          <input
            id="mem-name"
            type="text"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            placeholder="আপনার পূর্ণ নাম বাংলায় লিখুন"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.fullName && (
            <p className="text-xs text-accent mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="mem-guardian"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            পিতা/মাতার নাম <span className="text-accent">*</span>
          </label>
          <input
            id="mem-guardian"
            type="text"
            value={values.guardianName}
            onChange={(e) =>
              setValues({ ...values, guardianName: e.target.value })
            }
            placeholder="পিতা বা মাতার নাম"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.guardianName && (
            <p className="text-xs text-accent mt-1">{errors.guardianName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="mem-dob"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            জন্ম তারিখ <span className="text-accent">*</span>
          </label>
          <input
            id="mem-dob"
            type="date"
            value={values.dob}
            onChange={(e) => setValues({ ...values, dob: e.target.value })}
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
          {errors.dob && (
            <p className="text-xs text-accent mt-1">{errors.dob}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="mem-phone"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            মোবাইল নম্বর <span className="text-accent">*</span>
          </label>
          <input
            id="mem-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="০১৭XXXXXXXX"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.phone && (
            <p className="text-xs text-accent mt-1">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="mem-email"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            ইমেইল (ঐচ্ছিক)
          </label>
          <input
            id="mem-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="example@email.com"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="mem-occupation"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            পেশা / শিক্ষাপ্রতিষ্ঠান <span className="text-accent">*</span>
          </label>
          <input
            id="mem-occupation"
            type="text"
            value={values.occupation}
            onChange={(e) =>
              setValues({ ...values, occupation: e.target.value })
            }
            placeholder="যেমন: শিক্ষক / শিক্ষার্থী, শিবগঞ্জ সরকারি কলেজ"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.occupation && (
            <p className="text-xs text-accent mt-1">{errors.occupation}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="mem-address"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            বর্তমান ঠিকানা (গ্রাম/মহল্লা, উপজেলা, জেলা){" "}
            <span className="text-accent">*</span>
          </label>
          <input
            id="mem-address"
            type="text"
            value={values.address}
            onChange={(e) => setValues({ ...values, address: e.target.value })}
            placeholder="গ্রাম/মহল্লা, ইউনিয়ন/পৌরসভা, শিবগঞ্জ, চাঁপাইনবাবগঞ্জ"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.address && (
            <p className="text-xs text-accent mt-1">{errors.address}</p>
          )}
        </div>

        {/* আগ্রহ ও দক্ষতার ক্ষেত্র (একাধিক নির্বাচন) */}
        <div className="md:col-span-2">
          <span className="block text-sm font-semibold text-ink mb-2">
            আগ্রহ ও দক্ষতার ক্ষেত্র (একাধিক নির্বাচন করা যাবে){" "}
            <span className="text-accent">*</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((option) => {
              const selected = values.interests.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleInterest(option)}
                  aria-pressed={selected}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                    selected
                      ? "bg-botanical text-white border-botanical"
                      : "bg-canvas text-ink-muted border-border-soft hover:border-botanical/40 hover:text-botanical"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {errors.interests && (
            <p className="text-xs text-accent mt-1.5">{errors.interests}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="mem-bio"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            সংক্ষিপ্ত পরিচিতি ও সাহিত্য-সংস্কৃতি ভাবনা (ঐচ্ছিক)
          </label>
          <textarea
            id="mem-bio"
            rows={4}
            value={values.bio}
            onChange={(e) => setValues({ ...values, bio: e.target.value })}
            placeholder="আপনার লেখালেখি, আবৃত্তি, সংগীত বা সাংগঠনিক আগ্রহ সম্পর্কে দুই-তিন বাক্যে লিখুন..."
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="mem-photo"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            প্রোফাইল ছবি আপলোড (ঐচ্ছিক)
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <label
              htmlFor="mem-photo"
              className="inline-flex items-center gap-2 rounded-xl border border-dashed border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink-muted hover:border-accent/40 cursor-pointer"
            >
              <Upload className="h-4 w-4 text-accent" />
              <span>{values.photoName || "পাসপোর্ট বা প্রতিকৃতি ছবি নির্বাচন করুন"}</span>
            </label>
            <input
              id="mem-photo"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={handlePhotoChange}
            />
            {values.photoPreview && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={values.photoPreview}
                alt="নির্বাচিত ছবি"
                className="h-12 w-12 rounded-lg object-cover border border-border-soft"
              />
            )}
          </div>
        </div>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border-soft">
        <p className="text-xs text-ink-muted">
          আবেদন জমা দেওয়ার পর আপনি একটি প্রিন্টযোগ্য নিশ্চিতকরণ সারাংশ পাবেন।
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer"
        >
          <UserPlus className="h-4 w-4" />
          <span>{submitting ? "জমা হচ্ছে..." : "সদস্যপদের আবেদন জমা দিন"}</span>
        </button>
      </div>
    </form>
  );
}
