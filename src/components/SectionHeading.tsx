import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionHref?: string;
  actionLabel?: string;
  centered?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionHref,
  actionLabel,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-3 mb-8 sm:mb-10 ${
        centered
          ? "items-center text-center max-w-2xl mx-auto"
          : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={centered ? "space-y-2" : "space-y-2 max-w-2xl"}>
        {eyebrow && (
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-accent bg-tint/90 border border-accent/15 px-3 py-1 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {eyebrow}
          </span>
        )}
        <h2
          className={`text-2xl sm:text-3xl font-serif-bn font-bold text-ink tracking-tight ${
            centered ? "" : "border-l-[3.5px] border-accent pl-3.5"
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {actionHref && actionLabel && !centered && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors group shrink-0 self-start sm:self-end"
        >
          <span>{actionLabel}</span>
          <ArrowLeft className="h-4 w-4 rotate-180 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
