"use client";

import { useEffect, useState } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  MapPin,
  Play,
  X,
} from "lucide-react";
import {
  galleryPhotos,
  galleryVideos,
  type GalleryAlbum,
} from "@/data/gallery";
import { toBengaliNumber } from "@/lib/bengali";

const ALBUMS: GalleryAlbum[] = [
  "সব",
  "৩য় প্রতিষ্ঠাবার্ষিকী",
  "২য় প্রতিষ্ঠাবার্ষিকী",
  "সাহিত্য আড্ডা ও প্রতিযোগিতা",
  "সংবর্ধনা",
];

export function GalleryView() {
  const [mediaTab, setMediaTab] = useState<"photos" | "videos">("photos");
  const [album, setAlbum] = useState<GalleryAlbum>("সব");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredPhotos =
    album === "সব"
      ? galleryPhotos
      : galleryPhotos.filter((p) => p.album === album);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, filteredPhotos.length]);

  const activePhoto =
    lightboxIdx !== null ? filteredPhotos[lightboxIdx] ?? null : null;

  return (
    <div className="space-y-8">
      {/* মূল মিডিয়া ট্যাব (স্থিরচিত্র / দৃশ্য-শ্রাব্য) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-soft pb-4">
        <div className="inline-flex rounded-xl bg-surface border border-border-soft p-1">
          <button
            type="button"
            onClick={() => {
              setMediaTab("photos");
              setLightboxIdx(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              mediaTab === "photos"
                ? "bg-accent text-white"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <Camera className="h-4 w-4" />
            <span>স্থিরচিত্র সম্ভার ({toBengaliNumber(galleryPhotos.length)})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMediaTab("videos");
              setLightboxIdx(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              mediaTab === "videos"
                ? "bg-accent text-white"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <Film className="h-4 w-4" />
            <span>দৃশ্য-শ্রাব্য সম্ভার ({toBengaliNumber(galleryVideos.length)})</span>
          </button>
        </div>
      </div>

      {mediaTab === "photos" ? (
        <div className="space-y-6">
          {/* অ্যালবাম ফিল্টার */}
          <div className="flex flex-wrap gap-2">
            {ALBUMS.map((alb) => {
              const active = album === alb;
              return (
                <button
                  key={alb}
                  type="button"
                  onClick={() => {
                    setAlbum(alb);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-botanical text-white"
                      : "bg-surface text-ink-muted border border-border-soft hover:border-botanical/40 hover:text-botanical"
                  }`}
                >
                  {alb}
                </button>
              );
            })}
          </div>

          {/* ছবির গ্রিড */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group text-left bg-surface rounded-2xl border border-border-soft overflow-hidden hover:border-accent/40 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="relative aspect-[16/10] bg-tint overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 text-[11px] font-medium bg-surface/95 text-ink border border-border-soft px-2.5 py-0.5 rounded-full">
                    {photo.album}
                  </span>
                </div>
                <div className="p-4 space-y-1.5">
                  <h3 className="text-base font-serif-bn font-bold text-ink group-hover:text-accent transition-colors leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-ink-muted line-clamp-2">
                    {photo.caption}
                  </p>
                  <div className="pt-1 flex items-center justify-between text-[11px] text-ink-muted">
                    <span>{photo.dateBn}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-botanical" />
                      {photo.venue}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* দৃশ্য-শ্রাব্য সম্ভার */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryVideos.map((vid) => (
            <article
              key={vid.id}
              className="bg-surface rounded-2xl border border-border-soft overflow-hidden flex flex-col hover:border-accent/40 transition-colors"
            >
              <a
                href={vid.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[16/10] bg-tint overflow-hidden block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-ink/35 flex items-center justify-center group-hover:bg-ink/45 transition-colors">
                  <span className="h-12 w-12 rounded-full bg-surface/95 text-accent flex items-center justify-center shadow-md">
                    <Play className="h-5 w-5 fill-current mr-[-2px]" />
                  </span>
                </div>
                <span className="absolute bottom-3 left-3 text-[11px] font-semibold bg-ink/75 text-white px-2.5 py-0.5 rounded-full">
                  {vid.durationBn}
                </span>
              </a>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-accent bg-tint px-2.5 py-0.5 rounded-full">
                      {vid.category}
                    </span>
                    <span className="text-ink-muted">{vid.dateBn}</span>
                  </div>
                  <h3 className="text-base font-serif-bn font-bold text-ink leading-snug">
                    {vid.title}
                  </h3>
                  <p className="text-sm text-ink-muted">{vid.description}</p>
                </div>

                <a
                  href={vid.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-botanical hover:text-accent pt-2 border-t border-border-soft"
                >
                  <span>{vid.sourceLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* লাইটবক্স মডাল (কীবোর্ড নেভিগেশনসহ) */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-surface rounded-2xl overflow-hidden shadow-2xl border border-border-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-border-soft">
              <p className="text-xs sm:text-sm font-medium text-ink-muted">
                ছবি {toBengaliNumber(lightboxIdx + 1)} /{" "}
                {toBengaliNumber(filteredPhotos.length)} · {activePhoto.album}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="ছবি বন্ধ করুন"
                className="h-8 w-8 rounded-lg border border-border-soft flex items-center justify-center text-ink hover:text-accent cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative bg-ink/95 flex items-center justify-center max-h-[65vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[65vh] w-auto object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    aria-label="পূর্ববর্তী ছবি"
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-surface/90 hover:bg-surface text-ink flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % filteredPhotos.length)
                    }
                    aria-label="পরবর্তী ছবি"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-surface/90 hover:bg-surface text-ink flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 space-y-1.5">
              <h3 className="text-lg font-serif-bn font-bold text-ink">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-ink-muted">{activePhoto.caption}</p>
              <p className="text-xs text-ink-muted pt-1">
                {activePhoto.dateBn} · {activePhoto.venue}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
