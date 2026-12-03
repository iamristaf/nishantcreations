"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ETicket } from "@/components/ETicket";
import { getTicketByIdClient, type Ticket } from "@/lib/tickets";

export default function TicketPage() {
  const params = useParams();
  const ticketId = params?.ticketId as string;

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [rawToken, setRawToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ticketId) return;

    // Grab raw token from sessionStorage — only available if user just paid
    const storedToken = sessionStorage.getItem(`ticket_token_${ticketId}`);
    setRawToken(storedToken);

    getTicketByIdClient(ticketId).then((t) => {
      if (!t) setError("Ticket not found. If you just paid, please wait a moment and refresh.");
      else setTicket(t);
      setLoading(false);
    });
  }, [ticketId]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 flex flex-col items-center">
        <div className="w-8 h-8 border-2 border-ink dark:border-night-text border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-sans text-ink-muted dark:text-night-muted">Loading your ticket...</p>
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="font-sans text-2xl text-ink dark:text-night-text mb-4">
          {error || "Ticket not found."}
        </p>
        <Link href="/concerts" className="btn-secondary text-sm">Back to Events</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      {/* Success header */}
      <div className="text-center mb-10">
        <div className="w-14 h-14 bg-green-600 flex items-center justify-center mx-auto mb-5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <p className="eyebrow mb-3">Booking Confirmed</p>
        <h1 className="font-sans text-3xl md:text-4xl font-medium text-ink dark:text-night-text leading-tight mb-3">
          Your Ticket is Ready
        </h1>
        <p className="text-sm text-ink-muted dark:text-night-muted font-sans leading-relaxed max-w-md mx-auto">
          Download or screenshot your ticket below. The QR code is your entry pass — keep it safe and do not share it.
        </p>
      </div>

      {!rawToken && (
        <div className="border border-amber-200 dark:border-[#3D2E00] bg-amber-50 dark:bg-[#1A1400] px-5 py-4 mb-6">
          <p className="text-xs font-sans text-amber-800 dark:text-amber-400 leading-relaxed">
            QR code is only generated on the page where you first arrive after payment. If you revisited this page later, the QR may not show. Your ticket is still valid — contact us with your Payment ID (<strong>{ticket.razorpay_payment_id}</strong>) at the venue for manual verification.
          </p>
        </div>
      )}

      <ETicket ticket={ticket} rawToken={rawToken} />

      <div className="mt-8 text-center">
        <Link href="/concerts" className="text-sm font-sans text-ink-muted dark:text-night-muted hover:text-ink dark:hover:text-night-text transition-colors underline underline-offset-2">
          Back to all events
        </Link>
      </div>
    </div>
  );
}