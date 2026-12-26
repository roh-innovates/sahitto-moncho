import type { EventItem } from "@/data/events";

/**
 * আসন্ন অনুষ্ঠানের জন্য পূর্ব-পূরণকৃত Google Calendar লিংক তৈরি করে।
 */
const EVENT_ISO_DATES: Record<
  string,
  { start: string; end: string }
> = {
  "ekushey-sahitya-o-abritti-protijogita-2027": {
    start: "20270221T033000Z", // সকাল ৯:৩০ (UTC+6)
    end: "20270221T103000Z", // বিকেল ৪:৩০ (UTC+6)
  },
  "monthly-sahitya-adda-magh-1433": {
    start: "20270115T100000Z", // বিকেল ৪:০০ (UTC+6)
    end: "20270115T123000Z", // সন্ধ্যা ৬:৩০ (UTC+6)
  },
  "bosonto-boron-sangeet-o-ancholik-bhasha-kormoshala-2027": {
    start: "20270214T093000Z", // বিকেল ৩:৩০ (UTC+6)
    end: "20270214T130000Z", // সন্ধ্যা ৭:০০ (UTC+6)
  },
};

export function buildGoogleCalendarUrl(ev: EventItem): string | null {
  const slot = EVENT_ISO_DATES[ev.slug];
  if (!slot) return null;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${ev.title} — সাহিত্য মঞ্চ, শিবগঞ্জ`,
    dates: `${slot.start}/${slot.end}`,
    details: `${ev.summary}\n\nআয়োজনে: সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জ`,
    location: `${ev.venue}, শিবগঞ্জ, চাঁপাইনবাবগঞ্জ`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
