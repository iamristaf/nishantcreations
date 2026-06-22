import type { Metadata } from "next";
import Link from "next/link";
import { contests } from "@/data/contests";
import { ContestTimer } from "@/components/ContestTimer";
import { ABCWFormGate } from "@/components/ABCWFormGate";

export const metadata: Metadata = {
  title: "Submit Your Entry — ABCW",
  description:
    "Submit your entry to the Any Body Can Write (ABCW) contest. Categories include novel, poem, book, and short story. Form opens 17 July 2026.",
};

export default function ABCWSubmitPage() {
  const contest = contests.find((c) => c.slug === "abcw");

  if (!contest) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="font-serif text-2xl text-ink dark:text-[#E8E6E1]">Contest not found.</p>
      </div>
    );
  }

  if (contest.submissionsClosed) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="editorial-label mb-4">Entries Closed</p>
        <h1 className="font-serif text-3xl md:text-4xl text-ink dark:text-[#E8E6E1] font-medium mb-5">
          ABCW entries are closed for this cycle.
        </h1>
        <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-md mx-auto leading-relaxed mb-8">
          Thank you to everyone who entered. Results will be announced according to the contest timeline.
        </p>
        <Link href="/contests" className="btn-secondary text-sm">
          Browse Other Contests
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Back link */}
      <Link
        href="/contests/abcw"
        className="inline-flex items-center gap-2 text-xs font-sans text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors mb-10"
      >
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
          <path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        ABCW Contest Details
      </Link>

      {/* Timer */}
      <ContestTimer startDate={contest.startDate} />

      {/* Page Header */}
      <div className="mb-12 pb-10 border-b border-rule dark:border-[#1E1E1E]">
        <p className="editorial-label mb-4">ABCW Contest Entry</p>
        <div className="section-rule mb-6" />
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-5">
          Submit Your Entry
        </h1>
        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed max-w-2xl">
          The entry form opens on <strong className="text-ink dark:text-[#E8E6E1] font-medium">17 July 2026</strong>. Make sure your writing file is ready to upload when submissions open.
        </p>
      </div>

      {/* Form Gate — shows countdown or live form depending on date */}
      <ABCWFormGate />
    </div>
  );
}