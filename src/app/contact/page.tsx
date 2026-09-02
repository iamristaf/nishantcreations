import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Nishant Creations for publishing enquiries.",
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="max-w-3xl">
        <p className="editorial-label mb-4">Get in Touch</p>
        <div className="section-rule mb-6" />
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-6">
          Contact Us
        </h1>
        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-12 max-w-xl">
          For general enquiries, submission questions, or any other communication, reach us at the address below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111] p-8">
            <p className="editorial-label mb-3">Email</p>
            <a
              href="mailto:nishanttcreations@gmail.com"
              className="font-serif text-lg text-ink dark:text-[#E8E6E1] hover:text-ink-muted dark:hover:text-[#6B7280] transition-colors"
            >
              nishanttcreations@gmail.com
            </a>
            <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans mt-2">
              We respond within 3 to 5 business days.
            </p>
          </div>

          <div className="border border-ink dark:border-[#E8E6E1] bg-ink dark:bg-[#E8E6E1] p-8">
            <p className="text-xs font-sans font-medium tracking-widest uppercase text-gray-400 dark:text-ink-muted mb-3" style={{ letterSpacing: "0.18em" }}>
              Free Publishing
            </p>
            <Link
              href="/submissions"
              className="font-serif text-lg text-white dark:text-ink hover:text-gray-300 dark:hover:text-ink-muted transition-colors"
            >
              Submit Your Story →
            </Link>
            <p className="text-xs text-gray-400 dark:text-ink-muted font-sans mt-2">
              Submit via our dedicated form. Selected stories are published for free.
            </p>
          </div>
        </div>

        <div className="border-t border-rule dark:border-[#1E1E1E] pt-8">
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed">
            <strong className="text-ink dark:text-[#E8E6E1] font-medium">Note:</strong> We do not accept story manuscripts via email. Please use the{" "}
            <Link href="/submissions" className="underline underline-offset-2 text-ink dark:text-[#E8E6E1] hover:text-ink-muted dark:hover:text-[#6B7280] transition-colors">
              submissions form
            </Link>{" "}
            for all story submissions.
          </p>
        </div>
      </div>
    </div>
  );
}
