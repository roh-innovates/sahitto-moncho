"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="পাতার উপরে ফিরুন"
      title="উপরে ফিরুন"
      className="fixed bottom-5 right-5 z-30 h-11 w-11 rounded-full bg-surface/95 hover:bg-accent text-ink hover:text-white border border-border-soft hover:border-accent shadow-[0_6px_20px_rgba(30,36,33,0.12)] flex items-center justify-center transition-all duration-200 cursor-pointer no-print"
    >
      <ArrowUp className="h-4.5 w-4.5" strokeWidth={1.9} />
    </button>
  );
}
