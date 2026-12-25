const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBengaliNumber(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)] ?? d);
}

const BANGLA_MONTHS = [
  "বৈশাখ",
  "জ্যৈষ্ঠ",
  "আষাঢ়",
  "শ্রাবণ",
  "ভাদ্র",
  "আশ্বিন",
  "কার্তিক",
  "অগ্রহায়ণ",
  "পৌষ",
  "মাঘ",
  "ফাল্গুন",
  "চৈত্র",
];

const GREGORIAN_MONTHS_BN = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

const WEEKDAYS_BN = [
  "রবিবার",
  "সোমবার",
  "মঙ্গলবার",
  "বুধবার",
  "বৃহস্পতিবার",
  "শুক্রবার",
  "শনিবার",
];

function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * বাংলা একাডেমি সংশোধিত (২০১৯) বাংলাদেশের জাতীয় বঙ্গাব্দ পঞ্জিকা অনুযায়ী তারিখ নির্ণয়।
 */
export function getBanglaCalendarDate(date: Date = new Date()): {
  day: number;
  month: string;
  year: number;
  formatted: string;
} {
  const gYear = date.getFullYear();
  const gMonth = date.getMonth(); // 0-11
  const gDay = date.getDate();

  // বঙ্গাব্দের শুরু ১৪ এপ্রিল
  const isBeforeNewYear = gMonth < 3 || (gMonth === 3 && gDay < 14);
  const bYear = isBeforeNewYear ? gYear - 594 : gYear - 593;
  const startGregorianYear = isBeforeNewYear ? gYear - 1 : gYear;

  const newYearDate = new Date(startGregorianYear, 3, 14); // 14 April
  const currentNoon = new Date(gYear, gMonth, gDay, 12, 0, 0);
  const newYearNoon = new Date(
    newYearDate.getFullYear(),
    newYearDate.getMonth(),
    newYearDate.getDate(),
    12,
    0,
    0
  );

  let diffDays = Math.floor(
    (currentNoon.getTime() - newYearNoon.getTime()) / (1000 * 60 * 60 * 24)
  );

  // ফাল্গুন মাস পরের খ্রিস্টাব্দ বছরের ফেব্রুয়ারি-মার্চে পড়ে
  const falgunDays = isGregorianLeapYear(startGregorianYear + 1) ? 30 : 29;
  const monthLengths = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, falgunDays, 30];

  let bMonthIdx = 0;
  for (let i = 0; i < monthLengths.length; i++) {
    if (diffDays < monthLengths[i]) {
      bMonthIdx = i;
      break;
    }
    diffDays -= monthLengths[i];
  }

  const bDay = diffDays + 1;
  const monthName = BANGLA_MONTHS[bMonthIdx] ?? "বৈশাখ";

  return {
    day: bDay,
    month: monthName,
    year: bYear,
    formatted: `${toBengaliNumber(bDay)} ${monthName} ${toBengaliNumber(bYear)} বঙ্গাব্দ`,
  };
}

export function getGregorianDateBn(date: Date = new Date()): string {
  const day = toBengaliNumber(date.getDate());
  const month = GREGORIAN_MONTHS_BN[date.getMonth()];
  const year = toBengaliNumber(date.getFullYear());
  const weekday = WEEKDAYS_BN[date.getDay()];
  return `${weekday}, ${day} ${month} ${year}`;
}

/**
 * সম্পূর্ণ বাংলায় তারিখ ও সময় (ইংরেজি AM/PM ছাড়া)।
 */
export function formatBanglaDateTime(date: Date = new Date()): string {
  const day = toBengaliNumber(date.getDate());
  const month = GREGORIAN_MONTHS_BN[date.getMonth()];
  const year = toBengaliNumber(date.getFullYear());

  const hours24 = date.getHours();
  const minutes = toBengaliNumber(String(date.getMinutes()).padStart(2, "0"));
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  let period = "রাত";
  if (hours24 >= 4 && hours24 < 6) period = "ভোর";
  else if (hours24 >= 6 && hours24 < 12) period = "সকাল";
  else if (hours24 >= 12 && hours24 < 15) period = "দুপুর";
  else if (hours24 >= 15 && hours24 < 18) period = "বিকেল";
  else if (hours24 >= 18 && hours24 < 20) period = "সন্ধ্যা";

  return `${day} ${month} ${year}, ${period} ${toBengaliNumber(hours12)}:${minutes}`;
}

/**
 * ISO তারিখ (YYYY-MM-DD) সম্পূর্ণ বাংলায় রূপান্তর (যেমন: ১০ মার্চ ২০০১)।
 */
export function formatBanglaIsoDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return toBengaliNumber(isoDate);
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (
    Number.isNaN(year) ||
    Number.isNaN(day) ||
    monthIdx < 0 ||
    monthIdx >= GREGORIAN_MONTHS_BN.length
  ) {
    return toBengaliNumber(isoDate);
  }
  return `${toBengaliNumber(day)} ${GREGORIAN_MONTHS_BN[monthIdx]} ${toBengaliNumber(year)}`;
}

export function generateBengaliCode(prefix: string): string {
  const now = new Date();
  const year = toBengaliNumber(now.getFullYear());
  const num = Math.floor(100 + Math.random() * 900);
  return `${prefix}-${year}-${toBengaliNumber(num)}`;
}

/**
 * বাংলা নাম থেকে রুচিশীল মনোগ্রাম আদ্যক্ষর তৈরি করে (উপাধি বাদ দিয়ে)।
 */
export function getBanglaInitials(fullName: string): string {
  const prefixes = [
    "ড.",
    "ডা.",
    "অধ্যক্ষ",
    "অধ্যাপক",
    "কবি",
    "ছড়াকার",
    "প্রাবন্ধিক",
    "জনাব",
    "মোঃ",
    "মোহা.",
  ];
  const parts = fullName
    .replace(/[()]/g, " ")
    .split(/\s+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0 && !prefixes.includes(p));

  if (parts.length === 0) {
    return fullName.trim().slice(0, 1) || "সা";
  }
  if (parts.length === 1) {
    return Array.from(parts[0])[0] ?? "সা";
  }
  const firstGrapheme = Array.from(parts[0])[0] ?? "";
  const lastGrapheme = Array.from(parts[parts.length - 1])[0] ?? "";
  return `${firstGrapheme}${lastGrapheme}`;
}
