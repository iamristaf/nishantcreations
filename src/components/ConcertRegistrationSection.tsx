"use client";

import { useState, useEffect, useCallback } from "react";
import { ConcertRegistrationForm } from "@/components/ConcertRegistrationForm";
import { getRegistrations, maskEmail, type Registration } from "@/lib/concertRegistrations";

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function ConcertRegistrationSection({
  concertSlug,
  initialRegistrations,
}: {
  concertSlug: string;
  initialRegistrations: Registration[];
}) {
  const [registered, setRegistered] = useState(false);
  const [registrations, setRegistrations] = useState<Registration[]>(initialRegistrations);
  const [refreshing, setRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    const latest = await getRegistrations(concertSlug);
    setRegistrations(latest);
    setRefreshing(false);
  }, [concertSlug]);

  // Auto-refresh attendee list every 30 seconds
  useEffect(() => {
    const id = setInterval(refresh, 30_000);
    return () => clearInterval(id);
  }, [refresh]);

  const handleSuccess = async () => {
    setRegistered(true);
    await refresh();
  };

  return (
    <div>
      {/* Registration form / success */}
      <div className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111] p-8 mb-10">
        <p className="editorial-label mb-4">Register for Free</p>
        <div className="section-rule mb-6" />

        {registered ? (
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-green-600 flex items-center justify-center flex-shrink-0 text-white">
              <CheckIcon />
            </div>
            <div>
              <p className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-1">
                You are registered.
              </p>
              <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed">
                Your spot is confirmed. Join the YouTube Live stream using the same email on <strong className="text-ink dark:text-[#E8E6E1]">5 August 2026 at 12:30 PM IST</strong>. The stream link will be shared here once the event goes live.
              </p>
            </div>
          </div>
        ) : (
          <>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed mb-6 max-w-xl">
              This event is free. Register with the email you will use to join the YouTube Live stream. Your registration confirms your spot in the attendee list.
            </p>
            <ConcertRegistrationForm
              concertSlug={concertSlug}
              onSuccess={handleSuccess}
            />
          </>
        )}
      </div>

      {/* Public attendee list */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="editorial-label">
            Registered Attendees ({registrations.length})
          </p>
          <button
            onClick={refresh}
            disabled={refreshing}
            className="text-xs font-sans text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors disabled:opacity-50"
          >
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
        <div className="section-rule mb-6" />

        {registrations.length === 0 ? (
          <div className="border border-rule dark:border-[#1E1E1E] bg-paper-soft dark:bg-[#111111] px-6 py-10 text-center">
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans">
              No registrations yet. Be the first to register.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-rule dark:bg-[#1E1E1E]">
            {registrations.map((reg, i) => (
              <div
                key={reg.id}
                className="bg-white dark:bg-[#111111] px-5 py-4 flex items-center gap-3"
              >
                <div className="w-7 h-7 bg-paper-soft dark:bg-[#1A1A1A] border border-rule dark:border-[#2A2A2A] flex items-center justify-center flex-shrink-0">
                  <span className="text-[10px] font-sans text-ink-muted dark:text-[#6B7280] font-medium tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-sans font-medium text-ink dark:text-[#E8E6E1] truncate">
                    {reg.name}
                  </p>
                  <p className="text-xs font-sans text-ink-muted dark:text-[#6B7280] truncate">
                    {maskEmail(reg.email)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}