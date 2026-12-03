"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CatalogItem } from "@/lib/catalog/store";

type LiveEvent = CatalogItem<"events">;
type TicketTier = LiveEvent["tiers"][number];

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-script")) return resolve(true);
    const script = document.createElement("script");
    script.id = "razorpay-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function isTierAvailable(tier: TicketTier): boolean {
  return Date.now() >= new Date(tier.availableFrom).getTime();
}

export function TicketPurchaseForm({ event }: { event: LiveEvent }) {
  const router = useRouter();

  const [selectedTier, setSelectedTier] = useState<TicketTier["id"] | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const tier = event.tiers.find((t) => t.id === selectedTier);

  const validate = () => {
    if (!selectedTier) return "Please select a ticket type.";
    if (!name.trim()) return "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Please enter a valid email address.";
    if (!/^[6-9]\d{9}$/.test(phone.trim())) return "Please enter a valid 10-digit Indian mobile number.";
    return null;
  };

  const handlePurchase = async () => {
    const validationError = validate();
    if (validationError) { setError(validationError); return; }
    if (!tier) return;

    setError("");
    setLoading(true);

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      setError("Could not load payment gateway. Please refresh and try again.");
      setLoading(false);
      return;
    }

    // Create Razorpay order
    const orderRes = await fetch("/api/tickets/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: tier.price,
        notes: { event: event.title, tier: tier.label, name: name.trim() },
      }),
    });

    if (!orderRes.ok) {
      setError("Could not initiate payment. Please try again.");
      setLoading(false);
      return;
    }

    const { orderId, keyId } = await orderRes.json();

    const options = {
      key: keyId,
      amount: tier.price * 100,
      currency: "INR",
      name: "Nishant Creations",
      description: `${event.title} — ${tier.label} Ticket`,
      order_id: orderId,
      prefill: {
        name: name.trim(),
        email: email.trim(),
        contact: phone.trim(),
      },
      theme: { color: "#0D0D0D" },
      handler: async (response: {
        razorpay_order_id: string;
        razorpay_payment_id: string;
        razorpay_signature: string;
      }) => {
        // Verify payment server-side and create ticket
        const verifyRes = await fetch("/api/tickets/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            concertSlug: event.slug,
            ticketType: selectedTier,
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            amount: tier.price,
          }),
        });

        if (!verifyRes.ok) {
          const err = await verifyRes.json();
          setError(err.error || "Payment verified but ticket creation failed. Note your payment ID and contact support.");
          setLoading(false);
          return;
        }

        const { ticketId, rawToken } = await verifyRes.json();
        // Store token in sessionStorage so ticket page can build QR without another DB call
        sessionStorage.setItem(`ticket_token_${ticketId}`, rawToken);
        router.push(`/concerts/${event.slug}/ticket/${ticketId}`);
      },
      modal: {
        ondismiss: () => { setLoading(false); },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div>
      {/* Tier Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {event.tiers.map((t) => {
          const available = isTierAvailable(t);
          const selected = selectedTier === t.id;
          const openDate = new Date(t.availableFrom).toLocaleDateString("en-IN", {
            day: "numeric", month: "long", year: "numeric",
          });

          return (
            <button
              key={t.id}
              onClick={() => available && setSelectedTier(t.id)}
              disabled={!available}
              className={`text-left border p-6 transition-all duration-200 ${
                selected
                  ? "border-ink dark:border-night-text bg-ink dark:bg-night-text"
                  : available
                  ? "border-rule dark:border-night-rule bg-white dark:bg-night-surface hover:border-ink dark:hover:border-night-muted cursor-pointer"
                  : "border-rule dark:border-night-rule bg-paper-soft dark:bg-night opacity-60 cursor-not-allowed"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-sans font-medium tracking-widest uppercase ${
                  selected ? "text-gray-400 dark:text-ink-muted" : "text-ink-light dark:text-night-subtle"
                }`} style={{ letterSpacing: "0.12em" }}>
                  {t.label}
                </span>
                {!available && (
                  <span className="text-[10px] font-sans text-amber-600 dark:text-amber-500 font-medium">
                    Opens {openDate}
                  </span>
                )}
              </div>
              <p className={`font-sans text-2xl font-medium mb-2 ${
                selected ? "text-white dark:text-ink" : "text-ink dark:text-night-text"
              }`}>
                ₹{t.price}
              </p>
              <p className={`text-xs font-sans leading-relaxed ${
                selected ? "text-gray-300 dark:text-ink-muted" : "text-ink-muted dark:text-night-muted"
              }`}>
                {t.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Details form */}
      <div className="flex flex-col gap-4 max-w-md mb-6">
        <div>
          <label className="form-label">Full Name <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(""); }}
            placeholder="As it should appear on the ticket"
            className="form-input"
            disabled={loading}
          />
        </div>
        <div>
          <label className="form-label">Email Address <span className="text-red-500">*</span></label>
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            placeholder="your@email.com"
            className="form-input"
            disabled={loading}
          />
        </div>
        <div>
          <label className="form-label">Mobile Number <span className="text-red-500">*</span></label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); setError(""); }}
            placeholder="10-digit Indian mobile number"
            className="form-input"
            disabled={loading}
          />
        </div>
      </div>

      {error && (
        <div className="border border-red-200 dark:border-red-900 bg-red-50 dark:bg-[#1A0000] px-4 py-3 mb-4 max-w-md">
          <p className="text-xs text-red-700 dark:text-red-400 font-sans">{error}</p>
        </div>
      )}

      <button
        onClick={handlePurchase}
        disabled={loading || !selectedTier}
        className="btn-primary py-4 px-10 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Processing...
          </span>
        ) : tier ? (
          `Pay ₹${tier.price} — ${tier.label} Ticket`
        ) : (
          "Select a Ticket Type"
        )}
      </button>

      <p className="text-xs text-ink-light dark:text-night-subtle font-sans mt-4 max-w-md leading-relaxed">
        Payment is processed securely by Razorpay. Your e-ticket with QR code will be shown immediately after payment. Save or screenshot it — it is required for entry at the venue.
      </p>
    </div>
  );
}