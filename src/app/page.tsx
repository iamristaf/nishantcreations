import type { Metadata } from "next";
import Link from "next/link";
import { PartnersSection } from "@/components/PartnersSection";

export const metadata: Metadata = {
  title: "Nishant Creations — A New Home for Writers and Readers",
  description: "Submit your story for publishing consideration or download the Nishant Creations app.",
};

const benefits = [
  "Publishing Support",
  "Up to 95% Royalty Earnings",
  "Professional Human-Designed Cover",
  "eBook Distribution",
  "Amazon Publishing Assistance",
  "Additional Publishing Guidance",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="max-w-3xl">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-ink dark:text-[#E8E6E1] leading-[1.08] tracking-tight mb-6">
            A New Home<br />
            <em className="not-italic text-ink-muted dark:text-[#6B7280]">for Writers</em><br />
            and Readers.
          </h1>
          <p className="text-base md:text-lg text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed max-w-xl mb-12">
            Submit your story for a chance to get published or download the Nishant Creations app.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Primary card — inverts in dark mode */}
            <div className="border border-ink dark:border-[#E8E6E1] bg-ink dark:bg-[#E8E6E1] p-8 flex flex-col gap-4">
              <div>
                <p className="text-xs font-sans font-medium tracking-widest uppercase text-gray-400 dark:text-ink-muted mb-3" style={{ letterSpacing: "0.18em" }}>
                  Author Programme
                </p>
                <h2 className="font-serif text-2xl text-white dark:text-ink font-medium leading-tight mb-3">
                  Submit Your Story
                </h2>
                <p className="text-sm text-gray-300 dark:text-ink-muted font-sans font-light leading-relaxed">
                  Have a unique story, short story, novella, or book idea? Submit it for review and get a chance to become a published author.
                </p>
              </div>
              <Link
                href="/submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-ink text-ink dark:text-white text-sm font-sans font-medium tracking-wide hover:bg-paper-soft dark:hover:bg-ink-muted transition-colors duration-200 w-fit mt-auto"
              >
                Submit Story
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            {/* Secondary card */}
            <div className="border border-rule dark:border-[#1E1E1E] bg-paper-warm dark:bg-[#111111] p-8 flex flex-col gap-4">
              <div>
                <p className="editorial-label mb-3">Mobile App</p>
                <h2 className="font-serif text-2xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-3">
                  Download the App
                </h2>
                <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed">
                  Read books, discover stories, and access exclusive content through our Android application.
                </p>
              </div>
              <a
                href="https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs py-2.5 px-5 w-fit mt-auto"
              >
                Download APK
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 2v8M3 7l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-rule dark:border-[#1E1E1E]" />

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <p className="editorial-label mb-4">About Us</p>
            <div className="section-rule mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight">
              About Nishant Creations
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-loose">
              Nishant Creations is an independent publishing initiative focused on discovering unique stories and helping new authors reach readers worldwide.
            </p>
            <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-loose mt-4">
              We believe every original voice deserves an audience. Our editorial team reads every submission personally — no automated filters, no algorithmic gatekeeping. Just readers who love stories.
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-rule dark:border-[#1E1E1E]" />

      {/* Selection Process */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-12">
          <p className="editorial-label mb-4">What We Offer</p>
          <div className="section-rule mb-6" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight max-w-sm">
              Author Submission Programme
            </h2>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-md leading-relaxed">
              Only <strong className="text-ink dark:text-[#E8E6E1] font-medium">3 outstanding submissions</strong> will be selected from all entries received in each cycle.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-rule dark:bg-[#1E1E1E]">
          {benefits.map((benefit, i) => (
            <div key={i} className="bg-white dark:bg-[#0A0A0A] p-7">
              <div className="w-6 h-6 border border-ink dark:border-[#E8E6E1] flex items-center justify-center mb-4">
                <span className="text-ink dark:text-[#E8E6E1] font-sans text-xs font-medium">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="font-sans text-sm text-ink dark:text-[#E8E6E1] font-medium leading-snug">
                {benefit}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-start">
          <Link href="/submit" className="btn-primary">
            Apply Now
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/contact" className="btn-secondary">
            Ask a Question
          </Link>
        </div>
      </section>

      <div className="border-t border-rule dark:border-[#1E1E1E]" />

      <PartnersSection />

      <div className="border-t border-rule dark:border-[#1E1E1E]" />

      {/* CTA Banner */}
      <section className="bg-ink dark:bg-[#E8E6E1] py-16 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs font-sans font-medium tracking-widest uppercase text-gray-500 dark:text-ink-muted mb-2" style={{ letterSpacing: "0.18em" }}>
              Ready?
            </p>
            <h2 className="font-serif text-3xl text-white dark:text-ink font-medium">
              Your story could be next.
            </h2>
          </div>
          <Link
            href="/submit"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-ink text-ink dark:text-white text-sm font-sans font-medium tracking-wide hover:bg-paper-soft dark:hover:bg-ink-muted transition-colors duration-200 flex-shrink-0"
          >
            Submit Your Story
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}