export interface NoticeItem {
  id: string;
  title: string;
  dateBn: string;
  banglaDate: string;
  category: "প্রতিযোগিতা" | "আয়োজন" | "সদস্যপদ" | "বিজ্ঞপ্তি";
  summary: string;
  href: string;
  ctaLabel: string;
  pinned?: boolean;
}

export const notices: NoticeItem[] = [
  {
    id: "ekushey-competition-2027",
    title: "আন্তর্জাতিক মাতৃভাষা দিবস উপলক্ষে সাহিত্য ও আবৃত্তি প্রতিযোগিতা ২০২৭ — নিবন্ধন চলছে",
    dateBn: "১৫ ফেব্রুয়ারি ২০২৭ পর্যন্ত",
    banglaDate: "২ ফাল্গুন ১৪৩৩",
    category: "প্রতিযোগিতা",
    summary:
      "শিশু, কিশোর/শিক্ষার্থী ও উন্মুক্ত বিভাগে কবিতা রচনা, আবৃত্তি, প্রবন্ধ ও আঞ্চলিক ভাষার সাহিত্য প্রতিযোগিতায় অনলাইন নিবন্ধন উন্মুক্ত রয়েছে।",
    href: "/events#registration-form",
    ctaLabel: "নিবন্ধন করুন",
    pinned: true,
  },
  {
    id: "monthly-adda-poush-1433",
    title: "মাসিক সাহিত্য আড্ডা ও স্বরচিত কবিতা পাঠ — মাঘের প্রথম আসর",
    dateBn: "১৫ জানুয়ারি ২০২৭",
    banglaDate: "১ মাঘ ১৪৩৩",
    category: "আয়োজন",
    summary:
      "শিবগঞ্জ উপজেলা প্রেসক্লাব মিলনায়তনে বিকেল ৪টায় নিয়মিত মাসিক পাঠচক্র, স্বরচিত লেখা পাঠ ও আঞ্চলিক ভাষা নিয়ে মুক্ত আলোচনা অনুষ্ঠিত হবে।",
    href: "/events/monthly-sahitya-adda-magh-1433",
    ctaLabel: "বিস্তারিত দেখুন",
    pinned: true,
  },
  {
    id: "open-membership-2027",
    title: "সাহিত্য মঞ্চের সাধারণ ও সহযোগী সদস্যপদ গ্রহণ অব্যাহত রয়েছে",
    dateBn: "সারা বছর উন্মুক্ত",
    banglaDate: "১৪৩৩ বঙ্গাব্দ",
    category: "সদস্যপদ",
    summary:
      "বাংলা সাহিত্য, কবিতা, সংগীত, আবৃত্তি ও চাঁপাইনবাবগঞ্জের আঞ্চলিক সংস্কৃতিতে আগ্রহী যে কেউ অনলাইনে সদস্যপদের জন্য আবেদন করতে পারবেন।",
    href: "/membership",
    ctaLabel: "সদস্য হোন",
    pinned: true,
  },
  {
    id: "writing-submission-call",
    title: "সাহিত্য পাতার নতুন সংখ্যার জন্য কবিতা, ছোটগল্প, প্রবন্ধ ও আঞ্চলিক ভাষার লেখা আহ্বান",
    dateBn: "চলমান",
    banglaDate: "পৌষ–মাঘ ১৪৩৩",
    category: "বিজ্ঞপ্তি",
    summary:
      "ইউনিকোড/অভ্র ফন্টে আপনার মৌলিক রচনা অনলাইন ফর্মের মাধ্যমে জমা দিন। নির্বাচিত লেখা সাহিত্য মঞ্চের অনলাইন সাহিত্য পাতায় প্রকাশিত হবে।",
    href: "/sahitya/submit",
    ctaLabel: "লেখা পাঠান",
  },
];
