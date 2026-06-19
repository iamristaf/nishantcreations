import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Submission Received",
  description: "Your story submission has been received by Nishant Creations.",
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24 flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-ink dark:bg-[#E8E6E1] flex items-center justify-center mb-8">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M6 14l6 6 10-12" stroke="white" className="dark:stroke-ink" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <p className="editorial-label mb-4">Submitted Successfully</p>
      <div className="section-rule mx-auto mb-6" />

      <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-6">
        Submission Received
      </h1>

      <div className="max-w-lg">
        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-4">
          Thank you for your submission.
        </p>
        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-4">
          Our editorial team reviews every entry carefully.
        </p>
        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-4">
          If your story is shortlisted, you will receive an email from our team.
        </p>
        <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed border-l-2 border-rule dark:border-[#2A2A2A] pl-4 mt-6">
          If you do not receive any communication within <strong className="text-ink dark:text-[#E8E6E1] font-medium">20 days</strong>, please consider your submission unsuccessful for the current selection cycle.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-10">
        <Link href="/" className="btn-primary">Return Home</Link>
        <Link href="/contact" className="btn-secondary">Contact Us</Link>
      </div>
    </div>
  );
}