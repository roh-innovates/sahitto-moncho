import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  PenLine,
  Calendar,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { BrandLogo } from "./BrandLogo";
import { AlponaDivider } from "./AlponaDivider";

export function SiteFooter() {
  return (
    <footer className="bg-surface border-t border-border-soft mt-16 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10">
          {/* কলাম ১: পরিচিতি */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="lg" />
            <p className="text-sm text-ink-muted leading-relaxed">
              {siteConfig.description}
            </p>
            <p className="text-sm font-serif-bn italic text-accent/90 border-l-2 border-accent/40 pl-3">
              “{siteConfig.bannerSlogan}”
            </p>
            <div className="pt-1 flex flex-wrap gap-2.5">
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-accent text-white hover:bg-accent-hover px-3.5 py-2 rounded-lg transition-colors"
              >
                সদস্য হোন
              </Link>
              <Link
                href="/sahitya/submit"
                className="inline-flex items-center gap-1.5 text-xs font-semibold border border-border-soft bg-canvas text-ink hover:border-accent/40 hover:text-accent px-3.5 py-2 rounded-lg transition-colors"
              >
                <PenLine className="h-3.5 w-3.5" />
                লেখা পাঠান
              </Link>
            </div>
          </div>

          {/* কলাম ২: দ্রুত লিংক */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-base font-serif-bn font-semibold text-ink">
              পাতা ও বিভাগ
            </h3>
            <ul className="space-y-2 text-sm text-ink-muted">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* কলাম ৩: অংশগ্রহণ ও কার্যক্রম */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-base font-serif-bn font-semibold text-ink">
              অংশগ্রহণ
            </h3>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link
                  href="/events#registration-form"
                  className="hover:text-accent transition-colors"
                >
                  প্রতিযোগিতা নিবন্ধন
                </Link>
              </li>
              <li>
                <Link
                  href="/sahitya/submit"
                  className="hover:text-accent transition-colors"
                >
                  সাহিত্য পাতায় লেখা পাঠান
                </Link>
              </li>
              <li>
                <Link
                  href="/membership"
                  className="hover:text-accent transition-colors"
                >
                  অনলাইন সদস্যপদ ফরম
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#notice-board"
                  className="hover:text-accent transition-colors"
                >
                  বিজ্ঞপ্তি বোর্ড
                </Link>
              </li>
              <li>
                <Link
                  href="/press"
                  className="hover:text-accent transition-colors"
                >
                  সংবাদপত্রে সাহিত্য মঞ্চ
                </Link>
              </li>
            </ul>
          </div>

          {/* কলাম ৪: যোগাযোগ */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-base font-serif-bn font-semibold text-ink">
              যোগাযোগ ও দপ্তর
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-accent mt-1 shrink-0" strokeWidth={1.6} />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-accent mt-1 shrink-0" strokeWidth={1.6} />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-accent mt-1 shrink-0" strokeWidth={1.6} />
                <span className="break-all">{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Calendar className="h-4 w-4 text-botanical mt-1 shrink-0" strokeWidth={1.6} />
                <span>প্রতিষ্ঠাকাল: {siteConfig.foundedYear}</span>
              </li>
            </ul>

            <a
              href={siteConfig.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 text-xs font-semibold text-botanical bg-botanical-soft hover:bg-botanical hover:text-white px-3.5 py-2 rounded-lg transition-colors"
            >
              <span>অফিসিয়াল ফেসবুক পেজ</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <AlponaDivider className="my-4" />

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-muted text-center sm:text-left">
          <p>
            © {siteConfig.foundedYear}–২০২৬ {siteConfig.fullName}। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p>বাংলা সাহিত্য, সংস্কৃতি ও আঞ্চলিক ঐতিহ্যের সেবায় নিবেদিত।</p>
        </div>
      </div>
    </footer>
  );
}
