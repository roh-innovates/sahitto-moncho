import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { notices } from "@/data/notices";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { AlponaDivider } from "@/components/AlponaDivider";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageOgImageUrl } from "@/lib/seo";

const contactOgImage = buildPageOgImageUrl({
  badge: "দপ্তর ও বিজ্ঞপ্তি বোর্ড",
  title: "যোগাযোগ ও সর্বশেষ বিজ্ঞপ্তি — সাহিত্য মঞ্চ",
  meta: "শিবগঞ্জ, চাঁপাইনবাবগঞ্জ · অফিসিয়াল ফেসবুক পেজ · বার্তা ফরম",
  subtitle:
    "প্রতিযোগিতা, মাসিক সাহিত্য আড্ডা ও সদস্যপদ সংক্রান্ত বিজ্ঞপ্তি দেখুন এবং আমাদের সাথে যোগাযোগ করুন।",
  image: "/assets/events/regional-language.webp",
  tone: "accent",
});

export const metadata: Metadata = {
  title: "যোগাযোগ ও বিজ্ঞপ্তি বোর্ড",
  description:
    "সাহিত্য মঞ্চ, শিবগঞ্জ, চাঁপাইনবাবগঞ্জের বিজ্ঞপ্তি বোর্ড, যোগাযোগের ঠিকানা, অফিসিয়াল ফেসবুক পেজ ও মানচিত্র অবস্থান।",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "যোগাযোগ ও বিজ্ঞপ্তি বোর্ড | সাহিত্য মঞ্চ, শিবগঞ্জ",
    description:
      "বিজ্ঞপ্তি বোর্ড, যোগাযোগের ঠিকানা, অফিসিয়াল ফেসবুক পেজ ও মানচিত্র অবস্থান।",
    images: [{ url: contactOgImage, width: 1200, height: 630, alt: "যোগাযোগ ও বিজ্ঞপ্তি বোর্ড" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [contactOgImage],
  },
};

export default function ContactPage() {
  return (
    <div>
      <section className="editorial-paper-bg border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs
            className="mb-4"
            items={[{ label: "নীড়", href: "/" }, { label: "যোগাযোগ" }]}
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-surface border border-accent/20 px-3 py-1 rounded-full">
              দপ্তর ও ঘোষণা
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif-bn font-bold text-ink">
              যোগাযোগ ও বিজ্ঞপ্তি বোর্ড
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              সাহিত্য মঞ্চের সর্বশেষ বিজ্ঞপ্তি জানুন এবং যেকোনো প্রয়োজনে আমাদের সাথে সরাসরি
              যোগাযোগ করুন।
            </p>
          </div>
        </div>
      </section>

      {/* বিজ্ঞপ্তি বোর্ড */}
      <section
        id="notice-board"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-24"
      >
        <SectionHeading
          eyebrow="সাম্প্রতিক ঘোষণা"
          title="বিজ্ঞপ্তি বোর্ড"
          subtitle="প্রতিযোগিতা, মাসিক সাহিত্য আড্ডা, লেখা আহ্বান ও সদস্যপদ সংক্রান্ত সকল আনুষ্ঠানিক বিজ্ঞপ্তি।"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {notices.map((notice) => (
            <div
              key={notice.id}
              className="bg-surface rounded-2xl border border-border-soft p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-accent/35 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-botanical bg-botanical-soft px-2.5 py-0.5 rounded-full">
                    <Bell className="h-3 w-3" />
                    {notice.category}
                  </span>
                  <span className="text-ink-muted">
                    {notice.dateBn} · {notice.banglaDate}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-serif-bn font-bold text-ink leading-snug">
                  {notice.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {notice.summary}
                </p>
              </div>
              <div className="pt-2 border-t border-border-soft">
                <Link
                  href={notice.href}
                  className="text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  {notice.ctaLabel} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AlponaDivider />

      {/* যোগাযোগের তথ্য, ফেসবুক, ফরম ও ম্যাপ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* যোগাযোগের কার্ড */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-surface rounded-2xl border border-border-soft p-6 space-y-5">
              <h2 className="text-xl font-serif-bn font-bold text-ink">
                যোগাযোগের তথ্য
              </h2>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="h-9 w-9 rounded-lg bg-tint text-accent flex items-center justify-center shrink-0">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-ink-muted">কার্যালয়ের ঠিকানা</p>
                    <p className="font-medium text-ink">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="h-9 w-9 rounded-lg bg-tint text-accent flex items-center justify-center shrink-0">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-ink-muted">ফোন নম্বর</p>
                    <p className="font-medium text-ink">
                      {siteConfig.contact.phone}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="h-9 w-9 rounded-lg bg-tint text-accent flex items-center justify-center shrink-0">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-ink-muted">ইমেইল ঠিকানা</p>
                    <p className="font-medium text-ink break-all">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="h-9 w-9 rounded-lg bg-botanical-soft text-botanical flex items-center justify-center shrink-0">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-ink-muted">সাক্ষাৎ ও পাঠচক্র সময়</p>
                    <p className="font-medium text-ink">
                      {siteConfig.contact.officeHours}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* অফিসিয়াল ফেসবুক পেজ কার্ড */}
            <div className="bg-tint/70 rounded-2xl border border-border-soft p-6 space-y-3">
              <h3 className="text-lg font-serif-bn font-bold text-ink">
                অফিসিয়াল ফেসবুক পেজ
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                সাহিত্য মঞ্চের নিয়মিত ছবি, লাইভ অনুষ্ঠান ও তাৎক্ষণিক আপডেট পেতে আমাদের
                অফিসিয়াল ফেসবুক পেজে যুক্ত থাকুন।
              </p>
              <a
                href={siteConfig.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-botanical hover:bg-botanical/90 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
              >
                <span>{siteConfig.contact.facebookHandle}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* বার্তা ফরম */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        {/* মানচিত্র (শিবগঞ্জ, চাঁপাইনবাবগঞ্জ) */}
        <div className="mt-10 bg-surface rounded-2xl border border-border-soft p-3">
          <div className="aspect-[16/7] min-h-[280px] w-full rounded-xl overflow-hidden bg-tint">
            <iframe
              title="শিবগঞ্জ, চাঁপাইনবাবগঞ্জ মানচিত্র"
              src={siteConfig.contact.mapEmbedUrl}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0 w-full h-full"
            />
          </div>
          <div className="pt-2.5 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <p>অবস্থান: {siteConfig.fullLocation}</p>
            <a
              href={siteConfig.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-hover transition-colors"
            >
              <span>গুগল ম্যাপে বড় করে দেখুন</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
