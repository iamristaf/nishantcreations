import type { Metadata } from "next";
import Link from "next/link";
import { concerts } from "@/data/concerts";
import { getRegistrations } from "@/lib/concertRegistrations";
import { ConcertRegistrationSection } from "@/components/ConcertRegistrationSection";

export const metadata: Metadata = {
  title: "RISTAF FEST — Online Streaming Event",
  description:
    "RISTAF FEST is Nishant Creations' first online streaming event, live on YouTube. Free entry — register with your email to join.",
};

function formatFullDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function formatTime(iso: string) {
  return (
    new Date(iso).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
      hour12: true,
    }) + " IST"
  );
}

export default async function RistafFestPage() {
  const concert = concerts.find((c) => c.slug === "ristaf-fest");

  if (!concert) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="font-serif text-2xl text-ink dark:text-[#E8E6E1]">Event not found.</p>
      </div>
    );
  }

  // Fetch initial registrations server-side for instant render
  const initialRegistrations = await getRegistrations(concert.slug);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Back link */}
      <Link
        href="/concerts"
        className="inline-flex items-center gap-2 text-xs font-sans text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors mb-10"
      >
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
          <path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All Events
      </Link>

      {/* Header */}
      <div className="mb-14 pb-10 border-b border-rule dark:border-[#1E1E1E]">
        <div className="flex items-center gap-3 mb-4">
          <span className="editorial-label">Online Streaming</span>
          <span className="text-rule dark:text-[#2A2A2A]">·</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-xs font-sans font-medium text-green-600 dark:text-green-500">
              {concert.status === "upcoming" ? "Upcoming" : concert.status === "live" ? "Live Now" : "Ended"}
            </span>
          </div>
        </div>

        <div className="section-rule mb-6" />

        <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-5">
          {concert.title}
        </h1>

        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed max-w-2xl mb-8">
          {concert.longDescription || concert.description}
        </p>

        {/* Event meta tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Date", value: formatFullDate(concert.date) },
            { label: "Time", value: formatTime(concert.date) },
            { label: "Platform", value: concert.platformLabel || "Online" },
            { label: "Entry", value: concert.price === "free" ? "Free" : `₹${concert.price}` },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111] p-4"
            >
              <p className="editorial-label mb-1.5">{item.label}</p>
              <p className="text-sm font-sans text-ink dark:text-[#E8E6E1] font-medium leading-snug">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Important notice */}
      <div className="border border-amber-200 dark:border-[#3D2E00] bg-amber-50 dark:bg-[#1A1400] px-6 py-5 mb-14">
        <p className="text-sm font-sans text-amber-800 dark:text-amber-400 leading-relaxed">
          <strong className="font-medium">Please note:</strong> The email you register with must be the same Google account you use to join the YouTube Live stream. We use this to grant access to the private stream.
        </p>
      </div>

      {/* About section */}
      <div className="mb-14">
        <p className="editorial-label mb-4">About This Event</p>
        <div className="section-rule mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-rule dark:bg-[#1E1E1E]">
          {[
            {
              step: "01",
              title: "Register",
              desc: "Submit your email below. Use the same email as your YouTube / Google account.",
            },
            {
              step: "02",
              title: "Get Access",
              desc: "Your email will be added to the YouTube Live private stream access list.",
            },
            {
              step: "03",
              title: "Join Live",
              desc: "On 5 August 2026 at 12:30 PM IST, open YouTube and join the live stream.",
            },
          ].map((item) => (
            <div key={item.step} className="bg-white dark:bg-[#111111] p-7">
              <div className="w-6 h-6 border border-ink dark:border-[#E8E6E1] flex items-center justify-center mb-4">
                <span className="text-ink dark:text-[#E8E6E1] font-sans text-xs font-medium">
                  {item.step}
                </span>
              </div>
              <p className="font-sans text-sm text-ink dark:text-[#E8E6E1] font-medium mb-1.5">
                {item.title}
              </p>
              <p className="text-xs text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Registration + attendee list */}
      <div className="mb-8">
        <p className="editorial-label mb-4">Registration</p>
        <div className="section-rule mb-6" />
      </div>

      <ConcertRegistrationSection
        concertSlug={concert.slug}
        initialRegistrations={initialRegistrations}
      />
    </div>
  );
}