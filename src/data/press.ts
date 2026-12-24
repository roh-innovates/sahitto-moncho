export interface PressArticle {
  id: string;
  title: string;
  outlet: string;
  dateBn: string;
  banglaDate: string;
  excerpt: string;
  url: string;
  image: string;
  tag: string;
}

export const pressArticles: PressArticle[] = [
  {
    id: "gourbangla-3rd-anniversary",
    title: "নানা আয়োজনে শিবগঞ্জ সাহিত্য মঞ্চের প্রতিষ্ঠাবার্ষিকী উদযাপন",
    outlet: "দৈনিক গৌড় বাংলা",
    dateBn: "০৪ ডিসেম্বর ২০২৬",
    banglaDate: "১৯ অগ্রহায়ণ ১৪৩৩",
    excerpt:
      "শিবগঞ্জ সরকারি মডেল হাই স্কুল মাঠে গান, কবিতা, আবৃত্তি, আলোচনা সভা, নারী উদ্যোক্তাদের পণ্য প্রদর্শনী এবং গুণীজন ও মেধাবী সংবর্ধনার মধ্য দিয়ে সাহিত্য মঞ্চের তৃতীয় প্রতিষ্ঠাবার্ষিকী উদযাপিত হয়েছে।",
    url: "https://gourbangla.com/article/2967",
    image: "/assets/events/3rd-anniversary.webp",
    tag: "তৃতীয় প্রতিষ্ঠাবার্ষিকী",
  },
  {
    id: "gourbangla-nazrul-smaran",
    title: "কথা আর গানে জাতীয় কবিকে স্মরণ করল শিবগঞ্জ সাহিত্য মঞ্চ",
    outlet: "দৈনিক গৌড় বাংলা",
    dateBn: "১৭ আগস্ট ২০২৬",
    banglaDate: "২ ভাদ্র ১৪৩৩",
    excerpt:
      "জাতীয় কবি কাজী নজরুল ইসলামের স্মরণে শিবগঞ্জ সাহিত্য মঞ্চের উদ্যোগে অনুষ্ঠিত হলো 'কথা আর গানে জাতীয় কবিকে স্মরণ' শীর্ষক বিশেষ সাহিত্য ও সংগীত সন্ধ্যা।",
    url: "https://gourbangla.com/article/1587",
    image: "/assets/events/nazrul-smaran.webp",
    tag: "দিবস উদযাপন",
  },
  {
    id: "sonardesh-regional-language",
    title: "চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা নিয়ে আলোচনা ও কিছু সিদ্ধান্ত",
    outlet: "দৈনিক সোনার দেশ",
    dateBn: "০৩ এপ্রিল ২০২৬",
    banglaDate: "২০ চৈত্র ১৪৩২",
    excerpt:
      "শিবগঞ্জ উপজেলা প্রেসক্লাবে চাঁপাইনবাবগঞ্জের আঞ্চলিক ভাষা (শেরশাবাদিয়া ও গম্ভীরা ঐতিহ্য) সংরক্ষণ বিষয়ক আলোচনা সভা এবং আঞ্চলিক ভাষায় কবিতা লেখা প্রতিযোগিতার পুরস্কার বিতরণ অনুষ্ঠিত হয়।",
    url: "https://www.dailysonardesh.com/index.php/top-news/14718",
    image: "/assets/events/regional-language.webp",
    tag: "আঞ্চলিক ভাষা",
  },
  {
    id: "janotarkhobor-2nd-anniversary",
    title: "চাঁপাইনবাবগঞ্জের শিবগঞ্জে সাহিত্য মঞ্চের দ্বিতীয় প্রতিষ্ঠাবার্ষিকী উদযাপন",
    outlet: "দৈনিক জনতার খবর",
    dateBn: "২৪ নভেম্বর ২০২৫",
    banglaDate: "৯ অগ্রহায়ণ ১৪৩২",
    excerpt:
      "শিবগঞ্জ উপজেলা পরিষদের সভাকক্ষে সাহিত্য ও সংস্কৃতির বিভিন্ন শাখায় অবদানের জন্য জেলার ৯ জন গুণীজনকে সম্মাননা, আবৃত্তি, সংগীত ও কবি আমিনুল ইসলামের ‘কাশবনে কুড়িয়ে পাওয়া কবিতা’ গ্রন্থের মোড়ক উন্মোচন অনুষ্ঠিত হয়।",
    url: "https://dainikjanotarkhobor.com/9489/%E0%A6%9A%E0%A6%BE%E0%A6%81%E0%A6%AA%E0%A6%BE%E0%A6%87%E0%A6%A8%E0%A6%AC%E0%A6%BE%E0%A6%AC%E0%A6%97%E0%A6%9E%E0%A7%8D%E0%A6%9C%E0%A7%87%E0%A6%B0-%E0%A6%B6%E0%A6%BF%E0%A6%AC%E0%A6%97%E0%A6%9E%E0%A7%8D%E0%A6%9C%E0%A7%87-%E0%A6%B8%E0%A6%BE%E0%A6%B9%E0%A6%BF%E0%A6%A4%E0%A7%8D%E0%A6%AF-%E0%A6%AE%E0%A6%9E%E0%A7%8D%E0%A6%9A%E0%A7%87%E0%A6%B0-%E0%A6%A6%E0%A7%8D%E0%A6%AC%E0%A6%BF%E0%A6%A4%E0%A7%80%E0%A6%AF%E0%A6%BC-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A4%E0%A6%BF%E0%A6%B7%E0%A7%8D%E0%A6%A0%E0%A6%BE%E0%A6%AC%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%B7%E0%A6%BF%E0%A6%95%E0%A7%80-%E0%A6%89%E0%A6%A6%E0%A6%AF%E0%A6%BE%E0%A6%AA%E0%A6%A8",
    image: "/assets/events/2nd-anniversary.webp",
    tag: "দ্বিতীয় প্রতিষ্ঠাবার্ষিকী",
  },
];
