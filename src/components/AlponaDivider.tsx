export function AlponaDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-2 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-border-soft" />
      <svg
        width="36"
        height="16"
        viewBox="0 0 36 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-accent/70 shrink-0"
      >
        <path
          d="M18 2C19.8 5.2 22.8 6.8 26 8C22.8 9.2 19.8 10.8 18 14C16.2 10.8 13.2 9.2 10 8C13.2 6.8 16.2 5.2 18 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="rgba(140, 45, 45, 0.08)"
        />
        <circle cx="4" cy="8" r="1.5" fill="currentColor" opacity="0.6" />
        <circle cx="32" cy="8" r="1.5" fill="currentColor" opacity="0.6" />
        <circle cx="18" cy="8" r="1.4" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-border-soft" />
    </div>
  );
}
