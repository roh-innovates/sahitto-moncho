"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Copy,
  Printer,
  RotateCcw,
  Send,
  Upload,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { events } from "@/data/events";
import { submitOrganizationForm } from "@/lib/submitForm";

const AGE_GROUPS = [
  "ক-বিভাগ: শিশু (অনূর্ধ্ব ১২ বছর / প্রাথমিক স্তর)",
  "খ-বিভাগ: কিশোর/শিক্ষার্থী (মাধ্যমিক ও উচ্চমাধ্যমিক)",
  "গ-বিভাগ: উন্মুক্ত (স্নাতক ও সর্বসাধারণ)",
];

const COMPETITION_TOPICS = [
  "কবিতা রচনা",
  "আবৃত্তি",
  "সংগীত",
  "প্রবন্ধ",
  "আঞ্চলিক ভাষার সাহিত্য",
];

interface RegistrationValues {
  program: string;
  participantName: string;
  guardianName: string;
  ageGroup: string;
  topic: string;
  institution: string;
  phone: string;
  address: string;
  submissionLink: string;
  attachmentName: string;
}

export function CompetitionRegistrationForm() {
  const searchParams = useSearchParams();
  const upcomingOptions = events
    .filter((e) => e.status === "upcoming")
    .map((e) => e.shortTitle);

  const [values, setValues] = useState<RegistrationValues>({
    program: upcomingOptions[0] ?? "একুশে সাহিত্য ও আবৃত্তি প্রতিযোগিতা",
    participantName: "",
    guardianName: "",
    ageGroup: AGE_GROUPS[1],
    topic: COMPETITION_TOPICS[0],
    institution: "",
    phone: "",
    address: "",
    submissionLink: "",
    attachmentName: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    submittedAt: string;
    message: string;
    data: RegistrationValues;
  } | null>(null);

  useEffect(() => {
    const requestedProgram = searchParams.get("program");
    if (requestedProgram && upcomingOptions.includes(requestedProgram)) {
      setValues((prev) => ({ ...prev, program: requestedProgram }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const validate = () => {
    const nextErrors: Partial<Record<keyof RegistrationValues, string>> = {};
    if (!values.participantName.trim()) {
      nextErrors.participantName = "অংশগ্রহণকারীর পূর্ণ নাম লিখুন।";
    }
    if (!values.guardianName.trim()) {
      nextErrors.guardianName = "পিতা বা মাতার নাম লিখুন।";
    }
    if (!values.institution.trim()) {
      nextErrors.institution = "শিক্ষাপ্রতিষ্ঠান বা পেশার নাম লিখুন।";
    }
    const digitsOnly = values.phone.replace(/[^\d০-৯]/g, "");
    if (!digitsOnly || digitsOnly.length < 11) {
      nextErrors.phone = "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।";
    }
    if (!values.address.trim()) {
      nextErrors.address = "বর্তমান ঠিকানা লিখুন।";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const result = await submitOrganizationForm("competition", {
      আয়োজন: values.program,
      অংশগ্রহণকারীর_নাম: values.participantName,
      পিতা_মাতার_নাম: values.guardianName,
      বিভাগ: values.ageGroup,
      প্রতিযোগিতার_বিষয়: values.topic,
      শিক্ষাপ্রতিষ্ঠান_পেশা: values.institution,
      মোবাইল: values.phone,
      ঠিকানা: values.address,
      লিংক: values.submissionLink,
      সংযুক্ত_ফাইল: values.attachmentName,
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

  const handleCopySummary = async () => {
    if (!confirmation) return;
    const text = [
      `${siteConfig.fullName} — প্রতিযোগিতা নিবন্ধন কার্ড`,
      `নিবন্ধন কোড: ${confirmation.referenceCode}`,
      `আয়োজন: ${confirmation.data.program}`,
      `অংশগ্রহণকারী: ${confirmation.data.participantName}`,
      `পিতা/মাতা: ${confirmation.data.guardianName}`,
      `বিভাগ: ${confirmation.data.ageGroup}`,
      `বিষয়: ${confirmation.data.topic}`,
      `শিক্ষাপ্রতিষ্ঠান/পেশা: ${confirmation.data.institution}`,
      `মোবাইল: ${confirmation.data.phone}`,
      `ঠিকানা: ${confirmation.data.address}`,
      `তারিখ: ${confirmation.submittedAt}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ক্লিপবোর্ড ব্যর্থ হলে নীরব থাকুন
    }
  };

  if (confirmation) {
    return (
      <div className="space-y-6">
        <div className="print-card bg-surface rounded-2xl border-2 border-accent/30 p-6 sm:p-8 shadow-xs">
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
                <p className="text-xs text-accent font-semibold">
                  প্রতিযোগিতা নিবন্ধন নিশ্চিতকরণ কার্ড
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-botanical bg-botanical-soft px-3 py-1 rounded-full">
                <CheckCircle2 className="h-3.5 w-3.5" />
                নিবন্ধন সম্পন্ন
              </span>
              <p className="text-sm font-serif-bn font-bold text-ink mt-1.5">
                কোড: {confirmation.referenceCode}
              </p>
            </div>
          </div>

          <p className="text-sm text-ink-muted bg-tint/70 rounded-xl px-4 py-3 my-5">
            {confirmation.message}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <div className="border-b border-border-soft/70 pb-2">
              <dt className="text-xs text-ink-muted">আয়োজন / প্রতিযোগিতা</dt>
              <dd className="font-semibold text-ink">{confirmation.data.program}</dd>
            </div>
            <div className="border-b border-border-soft/70 pb-2">
              <dt className="text-xs text-ink-muted">প্রতিযোগিতার বিষয়</dt>
              <dd className="font-semibold text-accent">{confirmation.data.topic}</dd>
            </div>
            <div className="border-b border-border-soft/70 pb-2">
              <dt className="text-xs text-ink-muted">অংশগ্রহণকারীর নাম</dt>
              <dd className="font-semibold text-ink">
                {confirmation.data.participantName}
              </dd>
            </div>
            <div className="border-b border-border-soft/70 pb-2">
              <dt className="text-xs text-ink-muted">পিতা/মাতার নাম</dt>
              <dd className="font-medium text-ink">
                {confirmation.data.guardianName}
              </dd>
            </div>
            <div className="border-b border-border-soft/70 pb-2">
              <dt className="text-xs text-ink-muted">বয়স/বিভাগ</dt>
              <dd className="font-medium text-ink">{confirmation.data.ageGroup}</dd>
            </div>
            <div className="border-b border-border-soft/70 pb-2">
              <dt className="text-xs text-ink-muted">শিক্ষাপ্রতিষ্ঠান / পেশা</dt>
              <dd className="font-medium text-ink">
                {confirmation.data.institution}
              </dd>
            </div>
            <div className="border-b border-border-soft/70 pb-2">
              <dt className="text-xs text-ink-muted">মোবাইল নম্বর</dt>
              <dd className="font-medium text-ink">{confirmation.data.phone}</dd>
            </div>
            <div className="border-b border-border-soft/70 pb-2">
              <dt className="text-xs text-ink-muted">ঠিকানা</dt>
              <dd className="font-medium text-ink">{confirmation.data.address}</dd>
            </div>
            {confirmation.data.attachmentName && (
              <div className="border-b border-border-soft/70 pb-2 sm:col-span-2">
                <dt className="text-xs text-ink-muted">সংযুক্ত ফাইল</dt>
                <dd className="font-medium text-ink">
                  {confirmation.data.attachmentName}
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-5 pt-4 border-t border-border-soft flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span>জমাদানের সময়: {confirmation.submittedAt}</span>
            <span>অনুষ্ঠানের দিন এই কার্ড বা কোডটি সঙ্গে রাখুন।</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>কার্ড প্রিন্ট / পিডিএফ সংরক্ষণ</span>
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 bg-surface hover:bg-tint text-ink border border-border-soft text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            <Copy className="h-4 w-4 text-botanical" />
            <span>{copied ? "তথ্য কপি হয়েছে!" : "তথ্য কপি করুন"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setValues((prev) => ({
                ...prev,
                participantName: "",
                guardianName: "",
                institution: "",
                phone: "",
                address: "",
                submissionLink: "",
                attachmentName: "",
              }));
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-accent px-3 py-2.5 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>আরেকজন নিবন্ধন করুন</span>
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
          <label
            htmlFor="comp-program"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            আসন্ন আয়োজন / প্রতিযোগিতা নির্বাচন করুন <span className="text-accent">*</span>
          </label>
          <select
            id="comp-program"
            value={values.program}
            onChange={(e) => setValues({ ...values, program: e.target.value })}
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {upcomingOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="comp-name"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            অংশগ্রহণকারীর নাম (বাংলায়) <span className="text-accent">*</span>
          </label>
          <input
            id="comp-name"
            type="text"
            value={values.participantName}
            onChange={(e) =>
              setValues({ ...values, participantName: e.target.value })
            }
            placeholder="যেমন: তানভীর আহমেদ"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.participantName && (
            <p className="text-xs text-accent mt-1">{errors.participantName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="comp-guardian"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            পিতা/মাতার নাম <span className="text-accent">*</span>
          </label>
          <input
            id="comp-guardian"
            type="text"
            value={values.guardianName}
            onChange={(e) =>
              setValues({ ...values, guardianName: e.target.value })
            }
            placeholder="পিতা অথবা মাতার পূর্ণ নাম"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.guardianName && (
            <p className="text-xs text-accent mt-1">{errors.guardianName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="comp-age-group"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            বয়স / বিভাগ <span className="text-accent">*</span>
          </label>
          <select
            id="comp-age-group"
            value={values.ageGroup}
            onChange={(e) => setValues({ ...values, ageGroup: e.target.value })}
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {AGE_GROUPS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="comp-topic"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            প্রতিযোগিতার বিষয় <span className="text-accent">*</span>
          </label>
          <select
            id="comp-topic"
            value={values.topic}
            onChange={(e) => setValues({ ...values, topic: e.target.value })}
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {COMPETITION_TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="comp-inst"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            শিক্ষাপ্রতিষ্ঠান / পেশা <span className="text-accent">*</span>
          </label>
          <input
            id="comp-inst"
            type="text"
            value={values.institution}
            onChange={(e) =>
              setValues({ ...values, institution: e.target.value })
            }
            placeholder="যেমন: শিবগঞ্জ সরকারি মডেল হাই স্কুল / শিক্ষার্থী"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
          {errors.institution && (
            <p className="text-xs text-accent mt-1">{errors.institution}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="comp-phone"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            মোবাইল নম্বর <span className="text-accent">*</span>
          </label>
          <input
            id="comp-phone"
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

        <div className="md:col-span-2">
          <label
            htmlFor="comp-address"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            ঠিকানা <span className="text-accent">*</span>
          </label>
          <input
            id="comp-address"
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

        <div>
          <label
            htmlFor="comp-link"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            লেখা / অডিও / ভিডিও লিংক (ঐচ্ছিক)
          </label>
          <input
            id="comp-link"
            type="url"
            value={values.submissionLink}
            onChange={(e) =>
              setValues({ ...values, submissionLink: e.target.value })
            }
            placeholder="গুগল ড্রাইভ বা অডিও লিংক (যদি থাকে)"
            className="w-full rounded-xl border border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="comp-file"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            লেখা বা অডিও ফাইল সংযুক্তি (ঐচ্ছিক)
          </label>
          <label
            htmlFor="comp-file"
            className="flex items-center gap-2 w-full rounded-xl border border-dashed border-border-soft bg-canvas px-4 py-2.5 text-sm text-ink-muted hover:border-accent/40 cursor-pointer transition-colors"
          >
            <Upload className="h-4 w-4 text-accent shrink-0" />
            <span className="truncate">
              {values.attachmentName || "পিডিএফ, ডক, ছবি বা অডিও নির্বাচন করুন"}
            </span>
          </label>
          <input
            id="comp-file"
            type="file"
            accept=".pdf,.doc,.docx,.txt,.mp3,.m4a,.wav,.jpg,.jpeg,.png"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setValues({ ...values, attachmentName: file ? file.name : "" });
            }}
          />
        </div>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-ink-muted">
          নিবন্ধন সম্পূর্ণ বিনামূল্যে। জমা দেওয়ার সাথে সাথেই নিশ্চিতকরণ কার্ড পাবেন।
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? "জমা হচ্ছে..." : "নিবন্ধন সম্পন্ন করুন"}</span>
        </button>
      </div>
    </form>
  );
}
