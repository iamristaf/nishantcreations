"use client";

import { useEffect, useState } from "react";

function pad(n: number) {
  return String(Math.abs(n)).padStart(2, "0");
}

function getElapsed(startDate: string) {
  const start = new Date(startDate).getTime();
  const diff = Date.now() - start;
  const isFuture = diff < 0;
  const abs = Math.abs(diff);

  return {
    isFuture,
    days: Math.floor(abs / (1000 * 60 * 60 * 24)),
    hours: Math.floor((abs / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((abs / (1000 * 60)) % 60),
    seconds: Math.floor((abs / 1000) % 60),
  };
}

export function ContestTimer({ startDate }: { startDate: string }) {
  const [elapsed, setElapsed] = useState<ReturnType<typeof getElapsed> | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setElapsed(getElapsed(startDate));
    const id = setInterval(() => setElapsed(getElapsed(startDate)), 1000);
    return () => clearInterval(id);
  }, [startDate]);

  const formattedDate = new Date(startDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (!mounted || !elapsed) {
    return (
      <div className="border border-rule dark:border-night-rule bg-paper-soft dark:bg-night-surface px-6 py-5 mb-10 animate-pulse">
        <div className="h-3 w-32 bg-rule dark:bg-night-rule rounded mb-4" />
        <div className="h-4 w-72 bg-rule dark:bg-night-rule rounded mb-4" />
        <div className="flex gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="w-[52px] h-10 bg-rule dark:bg-night-rule rounded" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="border border-rule dark:border-night-rule bg-paper-soft dark:bg-night-surface px-6 py-5 mb-10">
      <div className="flex items-center gap-2 mb-4">
        <div
          className={`w-1.5 h-1.5 rounded-full ${
            elapsed.isFuture ? "bg-amber-500" : "bg-green-500"
          } animate-pulse`}
        />
        <p
          className={`eyebrow ${
            elapsed.isFuture
              ? "text-amber-600 dark:text-amber-500"
              : "text-green-600 dark:text-green-500"
          }`}
        >
          {elapsed.isFuture ? "Contest Opens Soon" : "Contest Open"}
        </p>
      </div>

      <p className="text-sm font-sans text-ink dark:text-night-text font-medium mb-4">
        {elapsed.isFuture ? (
          <>This contest opens on <strong>{formattedDate}</strong>.</>
        ) : (
          <>This contest has been running since <strong>{formattedDate}</strong>.</>
        )}
      </p>

      <div className="flex items-end gap-4">
        {[
          { value: elapsed.days, label: "Days" },
          { value: elapsed.hours, label: "Hours" },
          { value: elapsed.minutes, label: "Min" },
          { value: elapsed.seconds, label: "Sec" },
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
            {elapsed.isFuture ? "Time remaining until launch" : "Time since this contest opened"}
          </p>
        </div>
      </div>
    </div>
  );
}