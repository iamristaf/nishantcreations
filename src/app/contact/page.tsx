import type { Metadata } from "next";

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
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink leading-tight mb-6">
          Contact Us
        </h1>
        <p className="text-base text-ink-muted font-sans font-light leading-relaxed mb-12 max-w-xl">
          For general enquiries, submission questions, or any other communication, reach us at the address below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="card-bordered">
            <p className="editorial-label mb-3">Email</p>
            <a
              href="mailto:entrocomedy@gmail.com"
              className="font-serif text-lg text-ink hover:text-ink-muted transition-colors"
            >
              nishanttcreations@gmail.com
            </a>
            <p className="text-xs text-ink-light font-sans mt-2">
              We respond within 3–5 business days.
            </p>
          </div>

          <div className="card-bordered">
            <p className="editorial-label mb-3">Submissions</p>
            <a
              href="/submit"
              className="font-serif text-lg text-ink hover:text-ink-muted transition-colors"
            >
              Use the submission form →
            </a>
            <p className="text-xs text-ink-light font-sans mt-2">
              For story submissions, please use our dedicated form.
            </p>
          </div>
        </div>

        <div className="border-t border-rule pt-8">
          <p className="text-sm text-ink-muted font-sans leading-relaxed">
            <strong className="text-ink font-medium">Note:</strong> We do not accept story manuscripts via email. Please use the{" "}
            <a href="/submit" className="underline underline-offset-2 text-ink hover:text-ink-muted transition-colors">
              submission form
            </a>{" "}
            for all story submissions.
          </p>
        </div>
      </div>
    </div>
  );
}
