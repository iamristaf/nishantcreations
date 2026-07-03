import type { Metadata } from "next";
import Link from "next/link";
import { PartnersSection } from "@/components/PartnersSection";

export const metadata: Metadata = {
  title: "Nishant Creations — A New Home for Writers and Readers",
  description: "Enter the Any Body Can Write contest, attend RISTAF FEST, or download the Nishant Creations app.",
};

const prizes = [
  "Free Publishing with Full Copyright",
  "Cash Prizes for Top 3 Entries",
  "Open to Novel, Poem, Book & Short Story",
  "No Entry Fee, Open to Everyone",
  "Reviewed by Our Editorial Team",
  "Results Declared Publicly",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="max-w-4xl">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-ink dark:text-[#E8E6E1] leading-[1.08] tracking-tight mb-6">
            A New Home<br />
            <em className="not-italic text-ink-muted dark:text-[#6B7280]">for Writers</em><br />
            and Readers.
          </h1>
          <p className="text-base md:text-lg text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed max-w-xl mb-12">
            Enter our Any Body Can Write contest, join RISTAF FEST live on YouTube, or download the Nishant Creations app.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* ABCW Card */}
            <div className="border border-ink dark:border-[#E8E6E1] bg-ink dark:bg-[#E8E6E1] p-7 flex flex-col gap-4">
              <div>
                <p className="text-xs font-sans font-medium tracking-widest uppercase text-gray-400 dark:text-ink-muted mb-3" style={{ letterSpacing: "0.18em" }}>
                  Open Now · ABCW Contest
                </p>
                <h2 className="font-serif text-xl text-white dark:text-ink font-medium leading-tight mb-3">
                  Any Body Can Write
                </h2>
                <p className="text-sm text-gray-300 dark:text-ink-muted font-sans font-light leading-relaxed">
                  Submit your novel, poem, book, or short story and compete for publishing and cash prizes.
                </p>
              </div>
              <Link
                href="/contests/abcw"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-ink text-ink dark:text-white text-xs font-sans font-medium tracking-wide hover:bg-paper-soft dark:hover:bg-ink-muted transition-colors duration-200 w-fit mt-auto"
              >
                View Contest
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            {/* RISTAF FEST Card */}
            <div className="border border-rule dark:border-[#1E1E1E] bg-paper-warm dark:bg-[#111111] p-7 flex flex-col gap-4">
              <div>
                <p className="editorial-label mb-3">5 Aug 2026 · YouTube Live</p>
                <h2 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-3">
                  RISTAF FEST
                </h2>
                <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed">
                  Our first online streaming event, live on YouTube. Free entry — register your email to join.
                </p>
              </div>
              <Link
                href="/concerts/ristaf-fest"
                className="btn-secondary text-xs py-2.5 px-4 w-fit mt-auto"
              >
                Register Free
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            {/* Download App Card */}
            <div className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#0A0A0A] p-7 flex flex-col gap-4">
              <div>
                <p className="editorial-label mb-3">Mobile App</p>
                <h2 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-3">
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
                className="btn-secondary text-xs py-2.5 px-4 w-fit mt-auto"
              >
                Download APK
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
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
              We believe every original voice deserves an audience. Our editorial team reads every entry personally — no automated filters, no algorithmic gatekeeping. Just readers who love stories.
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-rule dark:border-[#1E1E1E]" />

      {/* ABCW Contest Highlights */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-12">
          <p className="editorial-label mb-4">Open Contest</p>
          <div className="section-rule mb-6" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight max-w-sm">
              Any Body Can Write
            </h2>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-md leading-relaxed">
              A contest open to every kind of writer, at every stage of their journey. No experience required.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-rule dark:bg-[#1E1E1E]">
          {prizes.map((item, i) => (
            <div key={i} className="bg-white dark:bg-[#0A0A0A] p-7">
              <div className="w-6 h-6 border border-ink dark:border-[#E8E6E1] flex items-center justify-center mb-4">
                <span className="text-ink dark:text-[#E8E6E1] font-sans text-xs font-medium">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="font-sans text-sm text-ink dark:text-[#E8E6E1] font-medium leading-snug">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-start">
          <Link href="/contests/abcw" className="btn-primary">
            Enter ABCW Contest
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/contests" className="btn-secondary">All Contests</Link>
        </div>
      </section>

      <div className="border-t border-rule dark:border-[#1E1E1E]" />

      {/* Browser Memory Extension */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <p className="editorial-label mb-4">Also From Us</p>
            <div className="section-rule mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-5">
              Browser Memory
            </h2>
            <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-4 max-w-xl">
              A privacy-first Chrome extension that tracks your browsing activity entirely on your device. Nothing is sent to a server, nothing is sold — your history stays yours.
            </p>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed mb-8 max-w-xl">
              See where your time online actually goes with a clean, visual dashboard. Upgrade to Pro for unlimited history, advanced insights, and lifetime access with a one-time payment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/browser-memory/pro" className="btn-primary text-sm">
                Get Browser Memory Pro
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="border border-rule dark:border-[#1E1E1E] bg-paper-warm dark:bg-[#111111] p-8">
              <p className="editorial-label mb-5">Why Browser Memory</p>
              <div className="flex flex-col gap-4">
                {[
                  "100% on-device — no data ever leaves your browser",
                  "Visual dashboard of your browsing history",
                  "One-time payment, lifetime access to Pro",
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 border border-ink dark:border-[#E8E6E1] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-ink dark:text-[#E8E6E1] font-sans text-[10px] font-medium">{i + 1}</span>
                    </div>
                    <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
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
              Your entry could be next.
            </h2>
          </div>
          <Link
            href="/contests/abcw"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-ink text-ink dark:text-white text-sm font-sans font-medium tracking-wide hover:bg-paper-soft dark:hover:bg-ink-muted transition-colors duration-200 flex-shrink-0"
          >
            Enter ABCW Contest
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}