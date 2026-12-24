export type GalleryAlbum =
  | "সব"
  | "৩য় প্রতিষ্ঠাবার্ষিকী"
  | "২য় প্রতিষ্ঠাবার্ষিকী"
  | "সাহিত্য আড্ডা ও প্রতিযোগিতা"
  | "সংবর্ধনা";

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  album: Exclude<GalleryAlbum, "সব">;
  dateBn: string;
  venue: string;
  isIllustration?: boolean;
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  category: string;
  dateBn: string;
  durationBn: string;
  description: string;
  thumbnail: string;
  externalUrl: string;
  sourceLabel: string;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "3rd-anniv-group",
    src: "/assets/hero/hero-main.jpg",
    title: "তৃতীয় প্রতিষ্ঠাবার্ষিকী মঞ্চে অতিথিবৃন্দ ও সদস্যগণ",
    caption:
      "০৪ ডিসেম্বর ২০২৬ শিবগঞ্জ সরকারি মডেল হাই স্কুল মাঠে তৃতীয় প্রতিষ্ঠাবার্ষিকী উদযাপনে সাহিত্য মঞ্চের সভাপতি শাহ নাওয়াজ গামা, অতিথিবৃন্দ ও সদস্যদের স্মরণীয় মুহূর্ত।",
    album: "৩য় প্রতিষ্ঠাবার্ষিকী",
    dateBn: "০৪ ডিসেম্বর ২০২৬",
    venue: "শিবগঞ্জ সরকারি মডেল হাই স্কুল মাঠ",
  },
  {
    id: "3rd-anniv-stage",
    src: "/assets/events/3rd-anniversary.webp",
    title: "তৃতীয় প্রতিষ্ঠাবার্ষিকীর আলোচনা সভা ও সংবর্ধনা মঞ্চ",
    caption:
      "প্রধান অতিথি অধ্যক্ষ ড. বিপ্লব কুমার মজুমদার, সভাপতি শাহ নাওয়াজ গামা ও সম্মানিত অতিথিদের উপস্থিতিতে আলোচনা এবং গুণীজন ও মেধাবী সংবর্ধনা পর্ব।",
    album: "সংবর্ধনা",
    dateBn: "০৪ ডিসেম্বর ২০২৬",
    venue: "শিবগঞ্জ সরকারি মডেল হাই স্কুল মাঠ",
  },
  {
    id: "2nd-anniv-book-launch",
    src: "/assets/events/2nd-anniversary.webp",
    title: "দ্বিতীয় প্রতিষ্ঠাবার্ষিকী ও ‘কাশবনে কুড়িয়ে পাওয়া কবিতা’ মোড়ক উন্মোচন",
    caption:
      "২৪ নভেম্বর ২০২৫ শিবগঞ্জ উপজেলা পরিষদের সভাকক্ষে ৯ গুণীজনকে সম্মাননা এবং কবি আমিনুল ইসলামের কাব্যগ্রন্থের মোড়ক উন্মোচন মুহূর্ত।",
    album: "২য় প্রতিষ্ঠাবার্ষিকী",
    dateBn: "২৪ নভেম্বর ২০২৫",
    venue: "শিবগঞ্জ উপজেলা পরিষদের সভাকক্ষ",
  },
  {
    id: "nazrul-smaran-2026",
    src: "/assets/events/nazrul-smaran.webp",
    title: "কথা আর গানে জাতীয় কবি কাজী নজরুল ইসলাম স্মরণ",
    caption:
      "আগস্ট ২০২৬-এ জাতীয় কবি কাজী নজরুল ইসলামের স্মরণে সাহিত্য মঞ্চের বিশেষ আলোচনা, কবিতা ও নজরুলসংগীতের আসর।",
    album: "সাহিত্য আড্ডা ও প্রতিযোগিতা",
    dateBn: "১৭ আগস্ট ২০২৬",
    venue: "শিবগঞ্জ, চাঁপাইনবাবগঞ্জ",
  },
  {
    id: "regional-language-2026",
    src: "/assets/events/regional-language.webp",
    title: "চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা সংরক্ষণ ও কবিতা প্রতিযোগিতা",
    caption:
      "শিবগঞ্জ উপজেলা প্রেসক্লাবে শেরশাবাদিয়া/চাঁপাই আঞ্চলিক ভাষা ও গম্ভীরা ঐতিহ্য সংরক্ষণ বিষয়ক আলোচনা এবং কবিতা প্রতিযোগিতার পুরস্কার বিতরণ।",
    album: "সাহিত্য আড্ডা ও প্রতিযোগিতা",
    dateBn: "মার্চ–এপ্রিল ২০২৬",
    venue: "শিবগঞ্জ উপজেলা প্রেসক্লাব",
  },
  {
    id: "cultural-music-illustration",
    src: "/assets/generated/cultural-instruments.webp",
    title: "বাংলার সংগীত ও লোকঐতিহ্যের প্রতীকী শিল্পকর্ম",
    caption:
      "দোতারা, হারমোনিয়াম ও তবলা — সাহিত্য মঞ্চের সংগীত ও সাংস্কৃতিক আয়োজনের প্রতীকী শিল্পচিত্র। (আসন্ন অনুষ্ঠানের বাস্তব ছবি এখানে যুক্ত হবে)",
    album: "সাহিত্য আড্ডা ও প্রতিযোগিতা",
    dateBn: "সংগ্রহশালা",
    venue: "সাহিত্য মঞ্চ, শিবগঞ্জ",
    isIllustration: true,
  },
  {
    id: "adda-illustration",
    src: "/assets/generated/upcoming-monthly-adda.webp",
    title: "মাসিক সাহিত্য আড্ডা ও পাঠচক্রের আবহ",
    caption:
      "মাটির ভাঁড়ে চা, বই ও শিউলি ফুল — সাহিত্য মঞ্চের নিয়মিত সাহিত্য আড্ডা ও পাঠচক্রের প্রতীকী শিল্পচিত্র।",
    album: "সাহিত্য আড্ডা ও প্রতিযোগিতা",
    dateBn: "সংগ্রহশালা",
    venue: "শিবগঞ্জ উপজেলা প্রেসক্লাব",
    isIllustration: true,
  },
  {
    id: "chapai-heritage-illustration",
    src: "/assets/generated/lit-ancholik.webp",
    title: "চাঁপাইনবাবগঞ্জের মাটি, আম ও ঐতিহ্যের প্রদীপ",
    caption:
      "চাঁপাইনবাবগঞ্জের ঐতিহ্য ও আঞ্চলিক সাহিত্যচর্চার প্রতীকী শিল্পকর্ম।",
    album: "সংবর্ধনা",
    dateBn: "সংগ্রহশালা",
    venue: "শিবগঞ্জ, চাঁপাইনবাবগঞ্জ",
    isIllustration: true,
  },
];

export const galleryVideos: GalleryVideoItem[] = [
  {
    id: "fb-3rd-anniversary-video",
    title: "তৃতীয় প্রতিষ্ঠাবার্ষিকীর সাংস্কৃতিক পর্ব ও সংবর্ধনা (ফেসবুক আর্কাইভ)",
    category: "প্রতিষ্ঠাবার্ষিকী",
    dateBn: "০৪ ডিসেম্বর ২০২৬",
    durationBn: "ভিডিও সংগ্রহ",
    description:
      "শিবগঞ্জ সরকারি মডেল হাই স্কুল মাঠে অনুষ্ঠিত গান, কবিতা, আবৃত্তি ও গুণীজন সংবর্ধনার ভিডিও ক্লিপ ও লাইভ সংরক্ষণ আমাদের অফিসিয়াল ফেসবুক পেজে দেখুন।",
    thumbnail: "/assets/hero/hero-main.jpg",
    externalUrl: "https://www.facebook.com/profile.php?id=61556522788726",
    sourceLabel: "ফেসবুক পেজে দেখুন",
  },
  {
    id: "fb-nazrul-smaran-video",
    title: "কথা আর গানে জাতীয় কবি স্মরণ — আবৃত্তি ও সংগীত পর্ব",
    category: "দিবস উদযাপন",
    dateBn: "১৭ আগস্ট ২০২৬",
    durationBn: "দৃশ্য-শ্রাব্য",
    description:
      "জাতীয় কবি কাজী নজরুল ইসলামের স্মরণে শিবগঞ্জ সাহিত্য মঞ্চের বিশেষ সংগীত ও আবৃত্তি আসরের মুহূর্তসমূহ।",
    thumbnail: "/assets/generated/cultural-instruments.webp",
    externalUrl: "https://www.facebook.com/profile.php?id=61556522788726",
    sourceLabel: "ফেসবুক পেজে দেখুন",
  },
  {
    id: "fb-2nd-anniversary-video",
    title: "দ্বিতীয় প্রতিষ্ঠাবার্ষিকী ও বইয়ের মোড়ক উন্মোচন পর্ব",
    category: "প্রতিষ্ঠাবার্ষিকী",
    dateBn: "২৪ নভেম্বর ২০২৫",
    durationBn: "ভিডিও সংগ্রহ",
    description:
      "শিবগঞ্জ উপজেলা পরিষদের সভাকক্ষে ৯ গুণীজন সম্মাননা ও ‘কাশবনে কুড়িয়ে পাওয়া কবিতা’ গ্রন্থের মোড়ক উন্মোচনের স্মরণীয় দৃশ্য।",
    thumbnail: "/assets/events/2nd-anniversary.webp",
    externalUrl: "https://www.facebook.com/profile.php?id=61556522788726",
    sourceLabel: "ফেসবুক পেজে দেখুন",
  },
];
