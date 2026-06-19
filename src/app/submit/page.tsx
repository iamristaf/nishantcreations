import type { Metadata } from "next";
import { SubmissionForm } from "@/components/SubmissionForm";
import { DeadlineTimer } from "@/components/DeadlineTimer";

export const metadata: Metadata = {
  title: "Submit Your Story",
  description:
    "Submit your story, novella, or book idea to Nishant Creations for publishing consideration. We review every submission carefully.",
};

export default function SubmitPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">

      {/* Deadline Timer */}
      <DeadlineTimer />

      {/* Page Header */}
      <div className="mb-12 pb-10 border-b border-rule dark:border-[#1E1E1E]">
        <p className="editorial-label mb-4">Author Programme</p>
        <div className="section-rule mb-6" />
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-5">
          Submit Your Story
        </h1>
        <div className="max-w-2xl">
          <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-4">
            We review every submission carefully. If your story is shortlisted, you will receive an email from our team.
          </p>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed">
            If you do not receive any communication within{" "}
            <strong className="text-ink dark:text-[#E8E6E1] font-medium">20 days</strong>, please consider your submission unsuccessful for the current selection cycle.
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 mt-8">
          <div>
            <p className="font-serif text-3xl text-ink dark:text-[#E8E6E1] font-medium">3</p>
            <p className="text-xs editorial-label mt-1">Stories Selected Per Cycle</p>
          </div>
          <div>
            <p className="font-serif text-3xl text-ink dark:text-[#E8E6E1] font-medium">20</p>
            <p className="text-xs editorial-label mt-1">Days Response Time</p>
          </div>
          <div>
            <p className="font-serif text-3xl text-ink dark:text-[#E8E6E1] font-medium">95%</p>
            <p className="text-xs editorial-label mt-1">Max Royalty Earnings</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <SubmissionForm />
    </div>
  );
}