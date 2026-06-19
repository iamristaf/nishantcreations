"use client";

import { useEffect, useState } from "react";
import type { TimelinePhase } from "@/data/contests";

type PhaseState = "done" | "current" | "upcoming";

function getPhaseStates(
  phases: TimelinePhase[],
  overrideId?: string
): { state: PhaseState; phase: TimelinePhase }[] {
  const now = Date.now();

  return phases.map((phase) => {
    if (overrideId) {
      const overrideIndex = phases.findIndex((p) => p.id === overrideId);
      const thisIndex = phases.findIndex((p) => p.id === phase.id);
      if (thisIndex < overrideIndex) return { state: "done" as const, phase };
      if (thisIndex === overrideIndex) return { state: "current" as const, phase };
      return { state: "upcoming" as const, phase };
    }

    const start = new Date(phase.startDate).getTime();
    const end = new Date(phase.endDate).getTime();

    if (now > end) return { state: "done" as const, phase };
    if (now >= start && now <= end) return { state: "current" as const, phase };
    return { state: "upcoming" as const, phase };
  });
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
      <path d="M2.5 7l3 3 6-6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ContestTimeline({
  phases,
  overrideId,
}: {
  phases: TimelinePhase[];
  overrideId?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [states, setStates] = useState<{ state: PhaseState; phase: TimelinePhase }[]>([]);

  useEffect(() => {
    setMounted(true);
    setStates(getPhaseStates(phases, overrideId));
    const id = setInterval(() => setStates(getPhaseStates(phases, overrideId)), 60_000);
    return () => clearInterval(id);
  }, [phases, overrideId]);

  if (!mounted) {
    return (
      <div className="mb-14">
        <p className="editorial-label mb-4">Contest Timeline</p>
        <div className="section-rule mb-6" />
        <div className="h-32 bg-paper-soft dark:bg-[#111111] border border-rule dark:border-[#1E1E1E] animate-pulse" />
      </div>
    );
  }

  const currentIndex = states.findIndex((s) => s.state === "current");
  const completedCount = states.filter((s) => s.state === "done").length;
  const progressPercent =
    currentIndex >= 0
      ? ((completedCount + 0.5) / states.length) * 100
      : (completedCount / states.length) * 100;

  return (
    <div className="mb-14">
      <div className="flex items-center justify-between mb-4">
        <p className="editorial-label">Contest Timeline</p>
        {currentIndex >= 0 && (
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-sans font-medium text-green-600 dark:text-green-500">
              {states[currentIndex].phase.label} — In Progress
            </span>
          </div>
        )}
      </div>
      <div className="section-rule mb-6" />

      {/* Desktop: horizontal progress bar */}
      <div className="hidden md:block">
        <div className="relative mb-3">
          <div className="h-1 bg-rule dark:bg-[#1E1E1E] rounded-full overflow-hidden">
            <div
              className="h-full bg-ink dark:bg-[#E8E6E1] rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${states.length}, 1fr)` }}>
          {states.map(({ state, phase }, i) => (
            <div key={phase.id} className="flex flex-col gap-2">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${
                  state === "done"
                    ? "bg-ink dark:bg-[#E8E6E1] border-ink dark:border-[#E8E6E1] text-white dark:text-ink"
                    : state === "current"
                    ? "bg-white dark:bg-[#0A0A0A] border-ink dark:border-[#E8E6E1] text-ink dark:text-[#E8E6E1] ring-4 ring-ink/10 dark:ring-[#E8E6E1]/10"
                    : "bg-white dark:bg-[#0A0A0A] border-rule dark:border-[#2A2A2A] text-ink-light dark:text-[#4B5563]"
                }`}
              >
                {state === "done" ? (
                  <CheckIcon />
                ) : (
                  <span className="text-[10px] font-sans font-medium">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
              </div>
              <div>
                <p
                  className={`text-xs font-sans font-medium leading-tight mb-1 ${
                    state === "current"
                      ? "text-ink dark:text-[#E8E6E1]"
                      : state === "done"
                      ? "text-ink-muted dark:text-[#6B7280]"
                      : "text-ink-light dark:text-[#4B5563]"
                  }`}
                >
                  {phase.label}
                </p>
                <p className="text-[10px] text-ink-light dark:text-[#4B5563] font-sans">
                  {formatDate(phase.startDate)} – {formatDate(phase.endDate)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: vertical timeline */}
      <div className="md:hidden flex flex-col">
        {states.map(({ state, phase }, i) => (
          <div key={phase.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-colors duration-300 ${
                  state === "done"
                    ? "bg-ink dark:bg-[#E8E6E1] border-ink dark:border-[#E8E6E1] text-white dark:text-ink"
                    : state === "current"
                    ? "bg-white dark:bg-[#0A0A0A] border-ink dark:border-[#E8E6E1] text-ink dark:text-[#E8E6E1] ring-4 ring-ink/10 dark:ring-[#E8E6E1]/10"
                    : "bg-white dark:bg-[#0A0A0A] border-rule dark:border-[#2A2A2A] text-ink-light dark:text-[#4B5563]"
                }`}
              >
                {state === "done" ? (
                  <CheckIcon />
                ) : (
                  <span className="text-[10px] font-sans font-medium">{String(i + 1).padStart(2, "0")}</span>
                )}
              </div>
              {i < states.length - 1 && (
                <div
                  className={`w-px flex-1 my-1 ${
                    state === "done" ? "bg-ink dark:bg-[#E8E6E1]" : "bg-rule dark:bg-[#1E1E1E]"
                  }`}
                  style={{ minHeight: "28px" }}
                />
              )}
            </div>
            <div className="pb-6">
              <p
                className={`text-sm font-sans font-medium mb-1 ${
                  state === "current"
                    ? "text-ink dark:text-[#E8E6E1]"
                    : state === "done"
                    ? "text-ink-muted dark:text-[#6B7280]"
                    : "text-ink-light dark:text-[#4B5563]"
                }`}
              >
                {phase.label}
                {state === "current" && (
                  <span className="ml-2 text-[10px] text-green-600 dark:text-green-500 font-medium">● Now</span>
                )}
              </p>
              <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans">
                {formatDate(phase.startDate)} – {formatDate(phase.endDate)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}