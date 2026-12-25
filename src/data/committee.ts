export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  designationDetail?: string;
  group: "executive" | "advisor";
  /**
   * সদস্যের বাস্তব ছবি যোগ করতে `public/assets/committee/` বা `public/assets/committee/advisors/`
   * ফোল্ডারে `.webp` ফাইল রেখে এখানে পাথ দিন (যেমন: `/assets/committee/shah-nawaz-gama.webp`)।
   * খালি থাকলে স্বয়ংক্রিয়ভাবে বাংলা মনোগ্রাম অবতার প্রদর্শিত হবে।
   */
  photo?: string;
  bio: string;
}

export const executiveCommittee: CommitteeMember[] = [
  {
    id: "shah-nawaz-gama",
    name: "শাহ নাওয়াজ গামা",
    role: "সভাপতি",
    designationDetail: "সভাপতি, সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জ",
    group: "executive",
    photo: "/assets/committee/shah-nawaz-gama.webp",
    bio: "শিবগঞ্জে সাহিত্য ও সংস্কৃতি চর্চার অন্যতম সংগঠক। প্রতিষ্ঠালগ্ন থেকে সাহিত্য মঞ্চের সার্বিক নেতৃত্ব ও সাংস্কৃতিক উৎসব আয়োজনে অগ্রণী ভূমিকা পালন করছেন।",
  },
  {
    id: "saidur-rahman-dula",
    name: "ছড়াকার সাইদুর রহমান দুলা",
    role: "সহসভাপতি",
    designationDetail: "সহসভাপতি, সাহিত্য মঞ্চ, শিবগঞ্জ",
    group: "executive",
    photo: "/assets/committee/saidur-rahman-dula.webp",
    bio: "চাঁপাইনবাবগঞ্জের পরিচিত ছড়াকার ও সাংস্কৃতিক ব্যক্তিত্ব। শিশু-কিশোর সাহিত্যচর্চা, ছড়া ও সাংগঠনিক কর্মকাণ্ডে সক্রিয় অবদান রাখছেন।",
  },
  {
    id: "abdullah-al-mamun-sahed",
    name: "আব্দুল্লাহ আল মামুন সাহেদ",
    role: "সাধারণ সম্পাদক",
    designationDetail: "প্রাবন্ধিক ও কলাম লেখক",
    group: "executive",
    photo: "/assets/committee/abdullah-sahed.webp",
    bio: "প্রাবন্ধিক, কলাম লেখক ও সাংস্কৃতিক সংগঠক। আঞ্চলিক ভাষা সংরক্ষণ, সাহিত্য প্রতিযোগিতা ও নিয়মিত পাঠচক্র সমন্বয়ে গুরুত্বপূর্ণ দায়িত্ব পালন করছেন।",
  },
];

export const advisoryBoard: CommitteeMember[] = [
  {
    id: "dr-torit-kumar-saha",
    name: "ডা. তড়িৎ কুমার (সাহা)",
    role: "উপদেষ্টা",
    designationDetail: "উপদেষ্টামণ্ডলী, সাহিত্য মঞ্চ",
    group: "advisor",
    photo: "/assets/committee/advisors/dr-torit-kumar-saha.webp",
    bio: "চিকিৎসক ও সংস্কৃতি অনুরাগী। শিবগঞ্জের সুস্থ সাহিত্য-সংস্কৃতি ও মানবিক মূল্যবোধ বিকাশে সাহিত্য মঞ্চকে দিকনির্দেশনা দিয়ে আসছেন।",
  },
  {
    id: "principal-ataur-rahman",
    name: "অধ্যক্ষ আতাউর রহমান",
    role: "উপদেষ্টা",
    designationDetail: "শিক্ষাবিদ ও উপদেষ্টা, সাহিত্য মঞ্চ",
    group: "advisor",
    photo: undefined,
    bio: "বরেণ্য শিক্ষাবিদ। শিক্ষার্থী ও তরুণ প্রজন্মের মাঝে বইপড়া, আবৃত্তি ও মেধাচর্চা ছড়িয়ে দিতে মূল্যবান পরামর্শ প্রদান করছেন।",
  },
  {
    id: "prof-monirul-islam-moni",
    name: "অধ্যাপক মনিরুল ইসলাম মনি",
    role: "উপদেষ্টা",
    designationDetail: "শিক্ষাবিদ ও সংস্কৃতিজন",
    group: "advisor",
    photo: undefined,
    bio: "অধ্যাপক ও মননশীল সংস্কৃতিকর্মী। চাঁপাইনবাবগঞ্জের ঐতিহ্য, আঞ্চলিক ভাষা ও সাহিত্য আন্দোলনে সংগঠনের পাশে থেকে অনুপ্রেরণা জোগাচ্ছেন।",
  },
];
