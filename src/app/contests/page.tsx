import type { Metadata } from "next";
import Link from "next/link";
import { contests } from "@/data/contests";

export const metadata: Metadata = {
  title: "Contests",
  description:
    "Explore writing contests hosted by Nishant Creations. Compete across categories like novels, poems, and short stories for prizes and publishing opportunities.",
};

function statusLabel(status: string) {
  if (status === "open") return "Open Now";
  if (status === "upcoming") return "Coming Soon";
  return "Closed";
}

function statusColor(status: string) {
  if (status === "open") return "text-green-600 dark:text-green-500";
  if (status === "upcoming") return "text-amber-600 dark:text-amber-500";
  return "text-ink-light dark:text-[#4B5563]";
}

export default function ContestsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Page Header */}
      <div className="mb-14 pb-10 border-b border-rule dark:border-[#1E1E1E]">
        <p className="editorial-label mb-4">Compete & Win</p>
        <div className="section-rule mb-6" />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight">
            Contests
          </h1>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-sm leading-relaxed">
            Writing contests open to everyone, across every category, with prizes and publishing opportunities.
          </p>
        </div>
      </div>

      {/* Contests Grid */}
      {contests.length === 0 ? (
        <div className="flex flex-col items-center text-center py-24 border border-rule dark:border-[#1E1E1E]">
          <p className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-2">
            No contests running right now
          </p>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans">
            Check back soon for our next writing contest.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {contests.map((contest) => (
            <Link
              key={contest.id}
              href={`/contests/${contest.slug}`}
              className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111] p-8 flex flex-col hover:border-ink dark:hover:border-[#6B7280] transition-colors duration-200 group"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="editorial-label">{contest.shortName}</span>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      contest.status === "open"
                        ? "bg-green-500"
                        : contest.status === "upcoming"
                        ? "bg-amber-500"
                        : "bg-ink-light dark:bg-[#4B5563]"
                    }`}
                  />
                  <span className={`text-xs font-sans font-medium ${statusColor(contest.status)}`}>
                    {statusLabel(contest.status)}
                  </span>
                </div>
              </div>

              <h2 className="font-serif text-2xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-3 group-hover:text-ink-muted dark:group-hover:text-[#6B7280] transition-colors">
                {contest.title}
              </h2>

              <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-6">
                {contest.tagline}
              </p>

              <div className="mt-auto">
                <p className="editorial-label mb-2">Categories</p>
                <div className="flex flex-wrap gap-2">
                  {contest.categories.map((cat) => (
                    <span
                      key={cat}
                      className="text-xs font-sans text-ink-muted dark:text-[#6B7280] border border-rule dark:border-[#2A2A2A] px-2.5 py-1"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-6 pt-6 border-t border-rule dark:border-[#1E1E1E] text-sm font-sans text-ink dark:text-[#E8E6E1] font-medium">
                View Contest Details
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}