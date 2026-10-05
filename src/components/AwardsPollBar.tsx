"use client";

import { useState } from "react";

export const AWARDS_POLL_URL = "https://polls.iamristaf.in";

// Dismissal is intentionally kept in memory only, so the bar returns on every refresh.
export function AwardsPollBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Awards voting announcement"
      className="relative w-full bg-ink dark:bg-[#E8E6E1] text-white dark:text-ink border-b border-ink dark:border-[#E8E6E1]"
    >
      <div className="max-w-6xl mx-auto pl-6 pr-14 py-2.5 flex items-center justify-center gap-3 text-center">
        <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-white dark:bg-ink animate-pulse" aria-hidden="true" />
        <p className="text-xs font-sans font-light tracking-wide leading-snug">
          <span className="font-medium uppercase" style={{ letterSpacing: "0.16em" }}>
            Voting is open
          </span>
          <span className="mx-2 opacity-40">|</span>
          Cast your vote for the Book of the Year, Best Cover and more.{" "}
          <a
            href={AWARDS_POLL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4 decoration-white/40 dark:decoration-ink/40 hover:decoration-current whitespace-nowrap"
          >
            Vote now &rarr;
          </a>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss voting announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-white/70 dark:text-ink/70 hover:text-white dark:hover:text-ink transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
