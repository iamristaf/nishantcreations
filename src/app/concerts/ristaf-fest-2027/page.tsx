import type { Metadata } from "next";
import Link from "next/link";
import { liveEvents } from "@/data/liveEvents";
import { TicketPurchaseForm } from "@/components/TicketPurchaseForm";

export const metadata: Metadata = {
  title: "RISTAF FEST 2027 — KRB Cineplex, Bahadurgarh",
  description:
    "RISTAF FEST goes live at KRB Cineplex, Bahadurgarh on 5 August 2027. Get your VIP ticket now — General Admission sale opens 1 January 2027.",
};

export default function RistafFest2027Page() {
  const event = liveEvents.find((e) => e.slug === "ristaf-fest-2027");

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="font-serif text-2xl text-ink dark:text-[#E8E6E1]">Event not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Back */}
      <Link
        href="/concerts"
        className="inline-flex items-center gap-2 text-xs font-sans text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors mb-10"
      >
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
          <path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All Events
      </Link>

      {/* Header */}
      <div className="mb-14 pb-10 border-b border-rule dark:border-[#1E1E1E]">
        <div className="flex items-center gap-3 mb-4">
          <span className="editorial-label">In-Person Event</span>
          <span className="text-rule dark:text-[#2A2A2A]">·</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-xs font-sans font-medium text-green-600 dark:text-green-500">
              VIP Tickets Available
            </span>
          </div>
        </div>

        <div className="section-rule mb-6" />

        <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-2">
          {event.title}
        </h1>
        {event.subtitle && (
          <p className="font-serif text-xl text-ink-muted dark:text-[#6B7280] font-normal italic mb-5">
            {event.subtitle}
          </p>
        )}
        <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed max-w-2xl mb-8">
          {event.longDescription}
        </p>

        {/* Meta tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Date", value: "5 August 2027" },
            { label: "Venue", value: event.venue },
            { label: "City", value: event.city },
            { label: "VIP Price", value: "₹499" },
          ].map((item) => (
            <div key={item.label} className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111] p-4">
              <p className="editorial-label mb-1.5">{item.label}</p>
              <p className="text-sm font-sans text-ink dark:text-[#E8E6E1] font-medium leading-snug">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Normal ticket notice */}
      <div className="border border-amber-200 dark:border-[#3D2E00] bg-amber-50 dark:bg-[#1A1400] px-6 py-5 mb-14">
        <p className="text-sm font-sans text-amber-800 dark:text-amber-400 leading-relaxed">
          <strong className="font-medium">General Admission tickets</strong> (₹199) go on sale from <strong className="font-medium">1 January 2027</strong>. VIP tickets are available now at ₹499 — get yours before they sell out.
        </p>
      </div>

      {/* Purchase form */}
      <div className="mb-14">
        <p className="editorial-label mb-4">Get Tickets</p>
        <div className="section-rule mb-6" />
        <TicketPurchaseForm event={event} />
      </div>

      {/* How it works */}
      <div>
        <p className="editorial-label mb-4">How It Works</p>
        <div className="section-rule mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-px bg-rule dark:bg-[#1E1E1E]">
          {[
            { step: "01", title: "Choose Ticket", desc: "Select VIP or General Admission (when available)." },
            { step: "02", title: "Pay Securely", desc: "One-time payment via Razorpay — UPI, cards, net banking all accepted." },
            { step: "03", title: "Get E-Ticket", desc: "Your ticket with QR code is shown instantly. Download or screenshot it." },
            { step: "04", title: "Enter at Venue", desc: "Show your QR at KRB Cineplex on 5 August 2027. It is scanned once for entry." },
          ].map((item) => (
            <div key={item.step} className="bg-white dark:bg-[#111111] p-7">
              <div className="w-6 h-6 border border-ink dark:border-[#E8E6E1] flex items-center justify-center mb-4">
                <span className="text-ink dark:text-[#E8E6E1] font-sans text-xs font-medium">{item.step}</span>
              </div>
              <p className="font-sans text-sm text-ink dark:text-[#E8E6E1] font-medium mb-1.5">{item.title}</p>
              <p className="text-xs text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}