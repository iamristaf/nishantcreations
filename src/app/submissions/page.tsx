import type { Metadata } from "next";
import { SubmissionForm } from "@/components/SubmissionForm";

export const metadata: Metadata = {
  title: "Submissions",
  description:
    "Submit your story to Nishant Creations. We review every submission personally — selected stories are published for free with full copyright retained by you.",
};

export default function SubmitStoryPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">

      {/* Page Header */}
      <div className="mb-12 pb-10 border-b border-rule dark:border-[#1E1E1E]">
        <p className="editorial-label mb-4">Free Publishing</p>
        <div className="section-rule mb-6" />
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-5">
          Submit Your Story
        </h1>
        <div className="max-w-2xl">
          <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-4">
            Submit your novel, poem, book, or short story. Our team reviews every submission personally — no automated filters, no algorithmic gatekeeping.
          </p>
          <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-4">
            Selected stories are published for free through Nishant Creations, with full copyright retained by you.
          </p>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed border-l-2 border-rule dark:border-[#2A2A2A] pl-4">
            If your story is shortlisted, you will receive an email from our team. If you do not hear from us within{" "}
            <strong className="text-ink dark:text-[#E8E6E1] font-medium">20 days</strong>, please consider your submission unsuccessful for this cycle.
          </p>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-rule dark:bg-[#1E1E1E] mt-10">
          {[
            { value: "Free", label: "Publishing Cost" },
            { value: "100%", label: "Your Copyright" },
            { value: "20 days", label: "Response Time" },
            { value: "Personal", label: "Every Review" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-[#0A0A0A] px-6 py-5">
              <p className="font-serif text-2xl text-ink dark:text-[#E8E6E1] font-medium">{stat.value}</p>
              <p className="text-xs editorial-label mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <SubmissionForm />
    </div>
  );
}
