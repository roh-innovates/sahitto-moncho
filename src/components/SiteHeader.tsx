"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Calendar,
  MapPin,
  Menu,
  Search,
  X,
  ExternalLink,
  UserPlus,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { getBanglaCalendarDate, getGregorianDateBn } from "@/lib/bengali";
import { BrandLogo } from "./BrandLogo";
import { GlobalSearchModal } from "./GlobalSearchModal";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dates, setDates] = useState<{ bangla: string; gregorian: string }>({
    bangla: "",
    gregorian: "",
  });

  useEffect(() => {
    const now = new Date();
    setDates({
      bangla: getBanglaCalendarDate(now).formatted,
      gregorian: getGregorianDateBn(now),
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* ছায়ানট অনুপ্রাণিত সূক্ষ্ম বঙ্গাব্দ ও খ্রিস্টাব্দ তারিখ বার — স্ক্রল করলে স্বাভাবিকভাবে সরে যাবে */}
      <div className="bg-tint/90 border-b border-border-soft text-xs text-ink-muted no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-ink">
              <Calendar className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} />
              {dates.bangla ? (
                <>
                  <span>{dates.bangla}</span>
                  <span className="text-border-soft">|</span>
                  <span className="text-ink-muted">{dates.gregorian}</span>
                </>
              ) : (
                <span>{siteConfig.motto}</span>
              )}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-botanical" strokeWidth={1.6} />
              {siteConfig.fullLocation}
            </span>
            <a
              href={siteConfig.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent hover:text-accent-hover font-medium transition-colors"
            >
              <span>ফেসবুক পাতা</span>
              <ExternalLink className="h-3 w-3" strokeWidth={1.7} />
            </a>
          </div>
        </div>
      </div>

      {/* প্রধান নেভিগেশন বার — স্ক্রলের সময় শুধু এটিই উপরে স্থির থাকবে */}
      <header
        className={`sticky top-0 z-40 no-print bg-canvas/95 backdrop-blur-md border-b border-border-soft transition-shadow duration-200 ${
          scrolled ? "shadow-[0_4px_18px_rgba(30,36,33,0.07)]" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[68px] sm:h-[74px] flex items-center justify-between gap-2 sm:gap-4">
            <Link
              href="/"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
              aria-label="সাহিত্য মঞ্চ — নীড় পাতা"
            >
              <BrandLogo size="md" />
            </Link>

            {/* ডেস্কটপ নেভিগেশন (৭টি মূল লিংক) */}
            <nav
              aria-label="প্রধান নেভিগেশন"
              className="hidden xl:flex items-center gap-1"
            >
              {siteConfig.navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-[16.5px] font-medium transition-colors ${
                      active
                        ? "text-accent bg-tint/85 font-semibold"
                        : "text-ink/85 hover:text-accent hover:bg-tint/50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* ডানদিকের অনুসন্ধান, প্রধান CTA বাটন + মোবাইল মেনু টগল */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="সাইটে খুঁজুন"
                title="অনুসন্ধান করুন"
                className="inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg border border-border-soft bg-surface text-ink hover:text-accent hover:border-accent/40 transition-colors cursor-pointer shrink-0"
              >
                <Search className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} />
              </button>

              <Link
                href={siteConfig.ctaLink.href}
                className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0"
              >
                <UserPlus className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>{siteConfig.ctaLink.label}</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="xl:hidden inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg border border-border-soft bg-surface text-ink hover:text-accent hover:border-accent/40 transition-colors shrink-0"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" strokeWidth={1.7} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.7} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* মোবাইল ও ট্যাবলেট ড্রয়ার মেনু */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-border-soft bg-surface">
            <nav
              aria-label="মোবাইল নেভিগেশন"
              className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
            >
              {siteConfig.navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      active
                        ? "bg-tint text-accent font-semibold"
                        : "text-ink hover:bg-canvas hover:text-accent"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 pt-3 border-t border-border-soft flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-botanical" />
                  {siteConfig.fullLocation}
                </span>
                <a
                  href={siteConfig.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent font-semibold"
                >
                  <span>অফিসিয়াল ফেসবুক পাতা</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
