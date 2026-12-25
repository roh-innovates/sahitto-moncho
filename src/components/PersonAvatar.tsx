"use client";

import { useState } from "react";
import { getBanglaInitials } from "@/lib/bengali";

interface PersonAvatarProps {
  name: string;
  photo?: string;
  size?: "sm" | "md" | "lg";
  variant?: "accent" | "botanical";
}

export function PersonAvatar({
  name,
  photo,
  size = "md",
  variant = "accent",
}: PersonAvatarProps) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === "sm"
      ? "h-12 w-12 text-base"
      : size === "lg"
      ? "h-20 w-20 text-2xl"
      : "h-16 w-16 text-xl";

  const colorClasses =
    variant === "botanical"
      ? "bg-botanical-soft text-botanical border-botanical/20"
      : "bg-tint text-accent border-accent/20";

  if (photo && !failed) {
    return (
      <div
        className={`${dims} rounded-full overflow-hidden border border-border-soft ring-2 ring-surface shadow-xs bg-tint shrink-0`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={name}
          className="h-full w-full object-cover object-top"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`${dims} ${colorClasses} rounded-full border flex items-center justify-center font-serif-bn font-semibold shrink-0 select-none`}
      aria-label={name}
    >
      {getBanglaInitials(name)}
    </div>
  );
}
