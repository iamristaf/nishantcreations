"use client";

import { useEffect, useState } from "react";

const DEADLINE = new Date("2026-06-21T23:59:59+05:30");

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getTimeLeft() {
  const diff = DEADLINE.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function DeadlineTimer() {
  // Start as null — never render time values on the server
  const [timeLeft, setTimeLeft] = useState<ReturnType<typeof getTimeLeft> | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  // Render nothing until client has mounted — prevents hydration mismatch
  if (!mounted) {
    return (
      <div className="border border-rule dark:border-night-rule bg-paper-soft dark:bg-night-surface px-6 py-5 mb-10 animate-pulse">
        <div className="h-3 w-28 bg-rule dark:bg-night-rule rounded mb-4" />
        <div className="h-4 w-72 bg-rule dark:bg-night-rule rounded mb-4" />
        <div className="flex gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="w-[52px] h-10 bg-rule dark:bg-night-rule rounded" />
          ))}
        </div>
      </div>
    );
  }

  if (!timeLeft) {
    return (
      <div className="border border-rule dark:border-night-rule bg-paper-soft dark:bg-night-surface px-6 py-5 mb-10">
        <p className="text-sm font-sans font-medium text-ink dark:text-night-text">
          The 2026 submission cycle has closed.
        </p>
        <p className="text-xs text-ink-muted dark:text-night-muted font-sans mt-1">
          Check back for the next cycle opening date.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-rule dark:border-night-rule bg-paper-soft dark:bg-night-surface px-6 py-5 mb-10">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
        <p className="eyebrow text-green-600 dark:text-green-500">
          2026 Cycle Open
        </p>
      </div>

      <p className="text-sm font-sans text-ink dark:text-night-text font-medium mb-4">
        Submissions for the 2026 cycle are open until <strong>21 June 2026</strong>. Submit before the window closes.
      </p>

      <div className="flex items-end gap-4">
        {[
          { value: timeLeft.days, label: "Days" },
          { value: timeLeft.hours, label: "Hours" },
          { value: timeLeft.minutes, label: "Min" },
          { value: timeLeft.seconds, label: "Sec" },
        ].map((unit, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="bg-ink dark:bg-night-text px-3 py-2 min-w-[52px] flex items-center justify-center">
              <span className="font-sans text-2xl text-white dark:text-ink font-medium leading-none tabular-nums">
                {pad(unit.value)}
              </span>
            </div>
            <span className="text-[10px] font-sans text-ink-muted dark:text-night-muted mt-1.5 tracking-wider uppercase">
              {unit.label}
            </span>
          </div>
        ))}

        <div className="pb-5 hidden sm:block">
          <p className="text-xs text-ink-muted dark:text-night-muted font-sans leading-relaxed">
            Deadline: 21 June 2026, 11:59 PM IST
          </p>
        </div>
      </div>
    </div>
  );
}