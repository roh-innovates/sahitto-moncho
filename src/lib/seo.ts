import { siteConfig } from "@/data/siteConfig";
import type { EventItem } from "@/data/events";
import type { WritingItem } from "@/data/writings";

export function getSiteUrl(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL.trim()}` : "");

  const raw = fromEnv || "https://sahitto-moncho.vercel.app";
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return normalized.replace(/\/+$/, "");
}

export function buildPageOgImageUrl(params: {
  badge: string;
  title: string;
  subtitle?: string;
  meta?: string;
  image?: string;
  tone?: "accent" | "botanical";
}): string {
  const qs = new URLSearchParams();
  qs.set("badge", params.badge);
  qs.set("title", params.title);
  if (params.subtitle) qs.set("subtitle", params.subtitle);
  if (params.meta) qs.set("meta", params.meta);
  if (params.image) qs.set("image", params.image);
  if (params.tone) qs.set("tone", params.tone);
  return `/api/og?${qs.toString()}`;
}

export function getOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.fullName,
    alternateName: [siteConfig.name, "শিবগঞ্জ সাহিত্য মঞ্চ", "সাহিত্য মঞ্চ, শিবগঞ্জ"],
    description: siteConfig.description,
    url: siteUrl,
    logo: `${siteUrl}${siteConfig.logoPath}`,
    foundingDate: "2023",
    sameAs: [siteConfig.contact.facebookUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: "শিবগঞ্জ",
      addressRegion: "চাঁপাইনবাবগঞ্জ",
      addressCountry: "BD",
    },
  };
}

export function getWebsiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.fullName,
    alternateName: siteConfig.name,
    url: siteUrl,
    inLanguage: "bn-BD",
    description: siteConfig.description,
  };
}

export function getArticleJsonLd(article: WritingItem) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/sahitya/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    inLanguage: "bn-BD",
    articleSection: article.category,
    image: `${url}/opengraph-image`,
    url,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.fullName,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}${siteConfig.logoPath}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function getEventJsonLd(ev: EventItem) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/events/${ev.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: ev.title,
    description: ev.summary,
    inLanguage: "bn-BD",
    url,
    image: `${url}/opengraph-image`,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: ev.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: "শিবগঞ্জ",
        addressRegion: "চাঁপাইনবাবগঞ্জ",
        addressCountry: "BD",
      },
    },
    organizer: {
      "@type": "Organization",
      name: siteConfig.fullName,
      url: siteUrl,
    },
  };
}
