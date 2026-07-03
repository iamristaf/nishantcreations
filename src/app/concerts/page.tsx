import type { Metadata } from "next";
import Link from "next/link";
import { concerts } from "@/data/concerts";

export const metadata: Metadata = {
  title: "Concerts",
  description:
    "Upcoming events and concerts from Nishant Creations. Register free for online streams.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
    hour12: true,
  }) + " IST";
}

function statusColor(status: string) {
  if (status === "live") return "text-red-500 dark:text-red-400";
  if (status === "upcoming") return "text-green-600 dark:text-green-500";
  return "text-ink-light dark:text-[#4B5563]";
}

function statusLabel(status: string) {
  if (status === "live") return "Live Now";
  if (status === "upcoming") return "Upcoming";
  return "Ended";
}

export default function ConcertsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-14 pb-10 border-b border-rule dark:border-[#1E1E1E]">
        <p className="editorial-label mb-4">Events</p>
        <div className="section-rule mb-6" />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight">
            Concerts & Events
          </h1>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-sm leading-relaxed">
            Online streams and live events from Nishant Creations. All free, registration required for access.
          </p>
        </div>
      </div>

      {/* Listings */}
      {concerts.length === 0 ? (
        <div className="flex flex-col items-center text-center py-24 border border-rule dark:border-[#1E1E1E]">
          <p className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-2">
            No events yet
          </p>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans">
            Check back soon for upcoming concerts and events.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {concerts.map((concert) => (
            <Link
              key={concert.id}
              href={`/concerts/${concert.slug}`}
              className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111] p-8 flex flex-col hover:border-ink dark:hover:border-[#6B7280] transition-colors duration-200 group"
            >
              {/* Status + type row */}
              <div className="flex items-center justify-between mb-6">
                <span className="editorial-label">
                  {concert.eventType === "online-streaming"
                    ? "Online Streaming"
                    : concert.eventType === "in-person"
                    ? "In Person"
                    : "Hybrid"}
                </span>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      concert.status === "live"
                        ? "bg-red-500 animate-pulse"
                        : concert.status === "upcoming"
                        ? "bg-green-500"
                        : "bg-ink-light dark:bg-[#4B5563]"
                    }`}
                  />
                  <span className={`text-xs font-sans font-medium ${statusColor(concert.status)}`}>
                    {statusLabel(concert.status)}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h2 className="font-serif text-2xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-3 group-hover:text-ink-muted dark:group-hover:text-[#6B7280] transition-colors">
                {concert.title}
              </h2>

              <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-6">
                {concert.description}
              </p>

              {/* Meta */}
              <div className="mt-auto flex flex-col gap-2 pt-6 border-t border-rule dark:border-[#1E1E1E]">
                <div className="flex items-center gap-2">
                  <span className="editorial-label">Date</span>
                  <span className="text-xs font-sans text-ink-muted dark:text-[#6B7280]">
                    {formatDate(concert.date)} · {formatTime(concert.date)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="editorial-label">Price</span>
                  <span className="text-xs font-sans text-ink-muted dark:text-[#6B7280]">
                    {concert.price === "free" ? "Free" : `₹${concert.price}`}
                    {concert.requiresRegistration ? " · Registration Required" : ""}
                  </span>
                </div>
                {concert.platformLabel && (
                  <div className="flex items-center gap-2">
                    <span className="editorial-label">Platform</span>
                    <span className="text-xs font-sans text-ink-muted dark:text-[#6B7280]">
                      {concert.platformLabel}
                    </span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}