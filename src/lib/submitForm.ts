import { formatBanglaDateTime, generateBengaliCode } from "./bengali";

export type FormCategory =
  | "membership"
  | "competition"
  | "writing"
  | "contact";

export interface FormSubmissionResult {
  ok: boolean;
  mode: "remote" | "local";
  referenceCode: string;
  submittedAt: string;
  message: string;
}

const PREFIX_MAP: Record<FormCategory, string> = {
  membership: "SM-সদস্য",
  competition: "SM-প্রতিযোগিতা",
  writing: "SM-লেখা",
  contact: "SM-বার্তা",
};

/**
 * কেন্দ্রীয় ফর্ম সাবমিশন হ্যান্ডলার।
 * NEXT_PUBLIC_FORM_ENDPOINT কনফিগার করা থাকলে Formspree / Web3Forms / Google Apps Script-এ পাঠায়;
 * অন্যথায় নিরাপদ ক্লায়েন্ট-সাইড নিশ্চিতকরণ, প্রিন্টযোগ্য রসিদ ও শেয়ারযোগ্য সারাংশ তৈরি করে।
 */
export async function submitOrganizationForm(
  category: FormCategory,
  payload: Record<string, unknown>
): Promise<FormSubmissionResult> {
  const referenceCode = generateBengaliCode(PREFIX_MAP[category]);
  const submittedAt = formatBanglaDateTime(new Date());

  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          formCategory: category,
          referenceCode,
          submittedAt,
          ...payload,
        }),
      });

      if (response.ok) {
        return {
          ok: true,
          mode: "remote",
          referenceCode,
          submittedAt,
          message: "আপনার তথ্য সফলভাবে সাহিত্য মঞ্চের দপ্তরে জমা হয়েছে।",
        };
      }
    } catch {
      // নেটওয়ার্ক বা এন্ডপয়েন্ট ত্রুটি হলে নিরাপদে স্থানীয় নিশ্চিতকরণ মোডে ফলব্যাক
    }
  }

  // স্থানীয় সংরক্ষণ (ব্রাউজার সেশনে ব্যাকআপ হিসেবে)
  try {
    if (typeof window !== "undefined") {
      const key = `sahittomoncho_${category}_submissions`;
      const existing = JSON.parse(window.localStorage.getItem(key) || "[]");
      existing.unshift({ referenceCode, submittedAt, ...payload });
      window.localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
    }
  } catch {
    // localStorage অনুপলব্ধ হলে উপেক্ষা
  }

  return {
    ok: true,
    mode: "local",
    referenceCode,
    submittedAt,
    message:
      "আপনার আবেদনটি সংরক্ষিত হয়েছে। প্রিন্ট বা কপি করে সাহিত্য মঞ্চের ফেসবুক পেজ বা দপ্তরে পাঠিয়ে নিশ্চিত করতে পারেন।",
  };
}
