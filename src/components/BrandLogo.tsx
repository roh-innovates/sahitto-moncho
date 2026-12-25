"use client";

import { useState } from "react";
import { siteConfig } from "@/data/siteConfig";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
}

export function BrandLogo({
  size = "md",
  showSubtitle = true,
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  const boxSize =
    size === "sm"
      ? "h-10 w-10 p-0.5"
      : size === "lg"
      ? "h-14 w-14 p-1"
      : "h-12 w-12 p-0.5";

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${boxSize} rounded-xl bg-white border border-border-soft shadow-[0_1px_3px_rgba(30,36,33,0.06)] flex items-center justify-center shrink-0 overflow-hidden`}
      >
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={siteConfig.logoPath}
            alt="সাহিত্য মঞ্চের প্রতীক"
            className="h-full w-full object-contain mix-blend-multiply"
            onError={() => setImgError(true)}
          />
        ) : (
          <svg
            viewBox="0 0 40 40"
            className="h-full w-full text-accent"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 10C12 10 17 12 20 15C23 12 28 10 34 10V30C28 30 23 32 20 35C17 32 12 30 6 30V10Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="M20 15V35" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        )}
      </div>

      <div className="leading-tight">
        <span
          className={`block font-serif-bn font-bold tracking-tight text-ink ${
            size === "lg"
              ? "text-xl sm:text-2xl"
              : size === "sm"
              ? "text-base"
              : "text-lg sm:text-[1.22rem]"
          }`}
        >
          {siteConfig.name}
        </span>
        {showSubtitle && (
          <span className="block text-[11.5px] sm:text-xs text-ink-muted mt-0.5">
            {siteConfig.shortLocation}
          </span>
        )}
      </div>
    </div>
  );
}
