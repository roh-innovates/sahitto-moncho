export const siteConfig = {
  name: "সাহিত্য মঞ্চ",
  fullName: "সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জ",
  shortLocation: "শিবগঞ্জ, চাঁপাইনবাবগঞ্জ",
  fullLocation: "শিবগঞ্জ, চাঁপাইনবাবগঞ্জ, বাংলাদেশ",
  motto: "শিবগঞ্জের সাহিত্য, সংস্কৃতি ও শেকড়ের মঞ্চ",
  bannerSlogan: "সাহিত্য ও সংস্কৃতি হোক মানবিক মূল্যবোধ উন্নয়নের পথ",
  description:
    "শিবগঞ্জ, চাঁপাইনবাবগঞ্জের সাহিত্য, কবিতা, আবৃত্তি, সংগীত ও আঞ্চলিক সংস্কৃতি চর্চার প্রাণবন্ত নাগরিক ও সাংস্কৃতিক সংগঠন।",
  foundedYear: "২০২৩",
  logoPath: "/assets/brand/logo.jpg",
  heroImagePath: "/assets/hero/hero-main.jpg",

  // সহজেই হালনাগাদযোগ্য যোগাযোগের তথ্য (১০ সেকেন্ডে পরিবর্তনযোগ্য)
  contact: {
    phone: "[ফোন নম্বর যুক্ত করুন]",
    email: "[ইমেইল ঠিকানা যুক্ত করুন]",
    address: "শিবগঞ্জ, চাঁপাইনবাবগঞ্জ [বিস্তারিত ঠিকানা যুক্ত করুন]",
    officeHours: "শুক্রবার ও শনিবার — বিকেল ৪:০০টা থেকে সন্ধ্যা ৭:০০টা",
    facebookUrl: "https://www.facebook.com/profile.php?id=61556522788726",
    facebookHandle: "সাহিত্য মঞ্চ, শিবগঞ্জ",
    // শিবগঞ্জ, চাঁপাইনবাবগঞ্জ গুগল ম্যাপ এম্বেড
    mapEmbedUrl:
      "https://www.google.com/maps?q=Shibganj,+Chapainawabganj,+Bangladesh&output=embed",
  },

  notableVenues: [
    "শিবগঞ্জ সরকারি মডেল হাই স্কুল মাঠ",
    "শিবগঞ্জ উপজেলা পরিষদের সভাকক্ষ",
    "শিবগঞ্জ উপজেলা প্রেসক্লাব",
  ],

  navigation: [
    { label: "নীড়", href: "/" },
    { label: "আমাদের সম্পর্কে", href: "/about" },
    { label: "অনুষ্ঠান ও প্রতিযোগিতা", href: "/events" },
    { label: "সাহিত্য পাতা", href: "/sahitya" },
    { label: "সম্মাননা ও সংবাদ", href: "/press" },
    { label: "গ্যালারি", href: "/gallery" },
    { label: "যোগাযোগ", href: "/contact" },
  ],
  ctaLink: {
    label: "সদস্য হোন",
    href: "/membership",
  },
} as const;
