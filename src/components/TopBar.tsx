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

        <Link
          href="/contests/abcw"
          className="hidden md:inline-flex items-center px-5 py-2 bg-ink dark:bg-[#E8E6E1] text-white dark:text-ink text-xs font-sans font-medium tracking-wide hover:bg-ink-muted dark:hover:bg-white transition-colors duration-200"
        >
          ABCW Contest
        </Link>
      </div>
    </header>
  );
}