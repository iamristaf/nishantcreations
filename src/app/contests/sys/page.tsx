import type { Metadata } from "next";
import Link from "next/link";
import { contests } from "@/data/contests";
import { ContestTimer } from "@/components/ContestTimer";
import { ContestTimeline } from "@/components/ContestTimeline";

export const metadata: Metadata = {
  title: "Submit Your Story (SYS)",
  description:
    "Submit Your Story is Nishant Creations' yearly writing contest. Compete across novel, poem, book, and short story categories for cash prizes and publishing opportunities.",
};

export default function SYSPage() {
  const contest = contests.find((c) => c.slug === "sys");

  if (!contest) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="font-serif text-2xl text-ink dark:text-[#E8E6E1]">Contest not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Back link */}
      <Link
        href="/contests"
        className="inline-flex items-center gap-2 text-xs font-sans text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors mb-10"
      >
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
          <path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All Contests
      </Link>

      {/* Timer */}
      <ContestTimer startDate={contest.startDate} />

      {/* Header */}
      <div className="mb-14 pb-10 border-b border-rule dark:border-[#1E1E1E]">
        <p className="editorial-label mb-4">{contest.shortName} · Writing Contest</p>
        <div className="section-rule mb-6" />
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-5">
          {contest.title}
        </h1>
        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed max-w-2xl">
          {contest.description}
        </p>

        {contest.submissionUrl && (
          <Link href={contest.submissionUrl} className="btn-primary mt-8 text-sm">
            Submit Your Story
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        )}
      </div>

      {/* Categories */}
      <div className="mb-14">
        <p className="editorial-label mb-4">Categories</p>
        <div className="section-rule mb-6" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {contest.categories.map((cat, i) => (
            <div
              key={cat}
              className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111] p-5 flex flex-col gap-2"
            >
              <span className="text-xs font-sans text-ink-light dark:text-[#4B5563] font-medium">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-lg text-ink dark:text-[#E8E6E1] font-medium">
                {cat}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <ContestTimeline phases={contest.timeline} overrideId={contest.currentPhaseOverride} />

      {/* Prizes */}
      <div className="mb-14">
        <p className="editorial-label mb-4">Prizes</p>
        <div className="section-rule mb-6" />

        <div className="flex flex-col gap-4">
          {contest.prizes.map((prize, i) => (
            <div
              key={prize.place}
              className={`border p-7 flex flex-col sm:flex-row sm:items-center gap-4 ${
                i === 0
                  ? "border-ink dark:border-[#E8E6E1] bg-ink dark:bg-[#E8E6E1]"
                  : "border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111]"
              }`}
            >
              <div
                className={`w-12 h-12 flex items-center justify-center flex-shrink-0 border ${
                  i === 0
                    ? "border-white/30 dark:border-ink/30"
                    : "border-ink dark:border-[#E8E6E1]"
                }`}
              >
                <span
                  className={`font-serif text-lg font-medium ${
                    i === 0 ? "text-white dark:text-ink" : "text-ink dark:text-[#E8E6E1]"
                  }`}
                >
                  {i + 1}
                </span>
              </div>

              <div className="flex-1">
                <p
                  className={`text-xs font-sans font-medium tracking-widest uppercase mb-1.5 ${
                    i === 0 ? "text-gray-400 dark:text-ink-muted" : "text-ink-light dark:text-[#4B5563]"
                  }`}
                  style={{ letterSpacing: "0.12em" }}
                >
                  {prize.place}
                </p>
                <p
                  className={`font-serif text-lg font-medium mb-2 ${
                    i === 0 ? "text-white dark:text-ink" : "text-ink dark:text-[#E8E6E1]"
                  }`}
                >
                  {prize.reward}
                </p>
                {prize.note && (
                  <p
                    className={`text-sm font-sans font-light leading-relaxed ${
                      i === 0 ? "text-gray-300 dark:text-ink-muted" : "text-ink-muted dark:text-[#6B7280]"
                    }`}
                  >
                    {prize.note}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="mb-14">
        <p className="editorial-label mb-4">How It Works</p>
        <div className="section-rule mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-rule dark:bg-[#1E1E1E]">
          {[
            {
              step: "01",
              title: "Choose a Category",
              desc: "Pick from novel, poem, book, or short story.",
            },
            {
              step: "02",
              title: "Submit Your Entry",
              desc: "Fill out the submission form with your story details.",
            },
            {
              step: "03",
              title: "Get Reviewed",
              desc: "Our editorial team reads and scores every entry.",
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

      {/* CTA */}
      <div className="border border-rule dark:border-[#1E1E1E] bg-paper-soft dark:bg-[#111111] px-8 py-10 text-center">
        {contest.submissionUrl ? (
          <>
            <p className="font-serif text-2xl text-ink dark:text-[#E8E6E1] font-medium mb-3">
              Ready to submit your story?
            </p>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-md mx-auto leading-relaxed mb-6">
              The submission form is open now. Fill it out with your story details to enter this contest.
            </p>
            <Link href={contest.submissionUrl} className="btn-primary text-sm">
              Submit Your Story
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </>
        ) : (
          <>
            <p className="font-serif text-2xl text-ink dark:text-[#E8E6E1] font-medium mb-3">
              Submission form launching soon.
            </p>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-md mx-auto leading-relaxed mb-6">
              We are putting the finishing touches on the entry form for this contest. Check back shortly, or follow our updates to be the first to know.
            </p>
            <Link href="/contests" className="btn-secondary text-sm">
              Browse Other Contests
            </Link>
          </>
        )}
      </div>
    </div>
  );
}