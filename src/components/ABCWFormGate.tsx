"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ABCWSubmissionForm } from "@/components/ABCWSubmissionForm";

// The exact moment the form unlocks — 17 July 2026, 12:00 AM IST
const FORM_OPEN_DATE = new Date("2026-07-17T00:00:00+05:30");

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getTimeLeft() {
  const diff = FORM_OPEN_DATE.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function LockIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  );
}

export function ABCWFormGate() {
  const [timeLeft, setTimeLeft] = useState<ReturnType<typeof getTimeLeft> | undefined>(undefined);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => {
      const t = getTimeLeft();
      setTimeLeft(t);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // SSR skeleton — renders nothing interactive until client mounts
  if (!mounted) {
    return (
      <div className="border border-rule dark:border-night-rule bg-paper-soft dark:bg-night-surface px-8 py-16 flex flex-col items-center text-center animate-pulse">
        <div className="w-12 h-12 bg-rule dark:bg-night-rule rounded-full mb-6" />
        <div className="h-4 w-64 bg-rule dark:bg-night-rule rounded mb-3" />
        <div className="h-3 w-48 bg-rule dark:bg-night-rule rounded" />
      </div>
    );
  }

  // Form is locked — show countdown
  if (timeLeft !== null && timeLeft !== undefined) {
    return (
      <div className="border border-rule dark:border-night-rule bg-paper-soft dark:bg-night-surface px-8 py-16 flex flex-col items-center text-center">
        <div className="text-ink-light dark:text-night-subtle mb-6">
          <LockIcon />
        </div>

        <p className="eyebrow mb-3">Form Opens On</p>
        <p className="font-sans text-2xl text-ink dark:text-night-text font-medium mb-2">
          17 July 2026
        </p>
        <p className="text-sm text-ink-muted dark:text-night-muted font-sans mb-10 max-w-sm leading-relaxed">
          The ABCW entry form is not yet open. It will unlock automatically on 17 July 2026 at 12:00 AM IST. Come back then to submit your entry.
        </p>

        {/* Countdown */}
        <div className="flex items-end gap-4 mb-10">
          {[
            { value: timeLeft.days, label: "Days" },
            { value: timeLeft.hours, label: "Hours" },
            { value: timeLeft.minutes, label: "Min" },
            { value: timeLeft.seconds, label: "Sec" },
          ].map((unit, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="bg-ink dark:bg-night-text px-3 py-2 min-w-[56px] flex items-center justify-center">
                <span className="font-sans text-2xl text-white dark:text-ink font-medium leading-none tabular-nums">
                  {pad(unit.value)}
                </span>
              </div>
              <span className="text-[10px] font-sans text-ink-muted dark:text-night-muted mt-1.5 tracking-wider uppercase">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <Link href="/contests/abcw" className="btn-secondary text-sm">
          View Contest Details
        </Link>
      </div>
    );
  }

  // Form is open — render the actual form
  return <ABCWSubmissionForm />;
}