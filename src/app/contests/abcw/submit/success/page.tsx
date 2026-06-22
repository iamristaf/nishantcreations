import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Entry Received — ABCW",
  description: "Your ABCW contest entry has been received.",
  robots: { index: false, follow: false },
};

export default function ABCWSuccessPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24 flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-ink dark:bg-[#E8E6E1] flex items-center justify-center mb-8">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M6 14l6 6 10-12" stroke="white" className="dark:stroke-ink" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <p className="editorial-label mb-4">Entry Submitted</p>
      <div className="section-rule mx-auto mb-6" />

      <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-6">
        Entry Received
      </h1>

      <div className="max-w-lg">
        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-4">
          Thank you for entering Any Body Can Write.
        </p>
        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-4">
          Our editorial team will review every entry according to the contest timeline.
        </p>
        <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed border-l-2 border-rule dark:border-[#2A2A2A] pl-4 mt-6">
          Follow the contest page for updates on the review process, top 10 selections, and final results.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-10">
        <Link href="/contests/abcw" className="btn-primary">View Contest Timeline</Link>
        <Link href="/" className="btn-secondary">Return Home</Link>
      </div>
    </div>
  );
}