import { getContent } from "@/lib/content/server";
import { getCatalog } from "@/lib/catalog/store";
import { siteMetadata } from "@/lib/site-metadata";
import Link from "next/link";

export async function generateMetadata() {
  const { concerts: page } = await getContent("pages");
  return siteMetadata(page.title, page.description, "/concerts");
}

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
  return "text-ink-light dark:text-night-subtle";
}

function statusLabel(status: string) {
  if (status === "live") return "Live Now";
  if (status === "upcoming") return "Upcoming";
  return "Ended";
}

export default async function ConcertsPage() {
  const { concerts: page } = await getContent("pages");
  const concerts = await getCatalog("events");
  return (
    <div className="studio-container studio-content">
      <header className="studio-page-heading">
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </header>

      {/* Listings */}
      {concerts.length < 1 ? (
        <div className="flex flex-col items-center text-center py-24 border border-rule dark:border-night-rule">
          <p className="font-sans text-xl text-ink dark:text-night-text font-medium mb-2">
            No events yet
          </p>
          <p className="text-sm text-ink-muted dark:text-night-muted font-sans">
            Check back soon for upcoming concerts and events.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {concerts.map((concert) => (
            <Link
              key={concert.slug}
              href={`/concerts/${concert.slug}`}
              className="rounded-2xl border border-rule dark:border-night-rule bg-white dark:bg-night-surface p-8 flex flex-col hover:border-ink dark:hover:border-night-muted transition-colors duration-200 group"
            >
              {/* Status + type row */}
              <div className="flex items-center justify-between mb-6">
                <span className="eyebrow">
                  {concert.type === "live" ? "In Person" : "Online Streaming"}
                </span>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      concert.status === "live"
                        ? "bg-red-500 animate-pulse"
                        : concert.status === "upcoming"
                        ? "bg-green-500"
                        : "bg-ink-light dark:bg-night-subtle"
                    }`}
                  />
                  <span className={`text-xs font-sans font-medium ${statusColor(concert.status)}`}>
                    {statusLabel(concert.status)}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h2 className="font-sans text-2xl text-ink dark:text-night-text font-medium leading-tight mb-3 group-hover:text-ink-muted dark:group-hover:text-night-muted transition-colors">
                {concert.title}
              </h2>

              <p className="text-sm text-ink-muted dark:text-night-muted font-sans leading-relaxed mb-6">
                {concert.description}
              </p>

              {/* Meta */}
              <div className="mt-auto flex flex-col gap-2 pt-6 border-t border-rule dark:border-night-rule">
                <div className="flex items-center gap-2">
                  <span className="eyebrow">Date</span>
                  <span className="text-xs font-sans text-ink-muted dark:text-night-muted">
                    {formatDate(concert.date)} · {formatTime(concert.date)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="eyebrow">Price</span>
                  <span className="text-xs font-sans text-ink-muted dark:text-night-muted">
                    {concert.type === "live"
                      ? `From ₹${concert.tiers.length ? Math.min(...concert.tiers.map((t) => t.price)) : 0}`
                      : concert.price ? `₹${concert.price}` : "Free"}
                    {concert.requiresRegistration ? " · Registration Required" : ""}
                  </span>
                </div>
                {concert.platformLabel && (
                  <div className="flex items-center gap-2">
                    <span className="eyebrow">Platform</span>
                    <span className="text-xs font-sans text-ink-muted dark:text-night-muted">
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