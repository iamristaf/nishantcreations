"use client";

import Link from "next/link";
import Image from "next/image";

export function TopBar() {
  return (
    <header className="w-full bg-white/80 dark:bg-[#0A0A0A]/80 backdrop-blur-xl sticky top-0 z-40 border-b border-rule/60 dark:border-[#1E1E1E] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Nishant Creations Logo"
            width={32}
            height={32}
            className="h-8 w-8 object-contain dark:invert"
            priority
          />
          <span className="font-serif text-base font-semibold text-ink dark:text-[#E8E6E1] tracking-tight">
            Nishant Creations
          </span>
        </Link>
        <a
          href="https://stories.iamristaf.in"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 border border-rule dark:border-[#2A2A2A] text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] hover:border-ink dark:hover:border-[#6B7280] text-xs font-sans transition-colors duration-200"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="11" r="3" /><path d="M12 1a10 10 0 100 20M12 1a10 10 0 000 20" /><path d="M12 14v7M9 21h6" />
          </svg>
          Audio Stories
        </a>
      </div>
    </header>
  );
}
