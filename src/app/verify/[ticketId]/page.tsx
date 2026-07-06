"use client";

import { useState } from "react";
import { QRScanner } from "@/components/QRScanner";

export default function VerifyPage() {
  const [pin, setPin] = useState("");
  const [enteredPin, setEnteredPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [checking, setChecking] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = pin.trim();
    if (!trimmed) return;
    setChecking(true);
    setPinError("");

    // Validate PIN by sending a dummy verify request —
    // 401 = wrong PIN, anything else = PIN accepted
    const res = await fetch("/api/tickets/verify-scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ticketId: "pin-check-only",
        token: "pin-check-only",
        pin: trimmed,
      }),
    });

    setChecking(false);

    if (res.status === 401) {
      setPinError("Incorrect PIN. Please try again.");
      return;
    }

    // Any other status means PIN was accepted (ticket just wasn't found — expected)
    setEnteredPin(trimmed);
    setUnlocked(true);
  };

  if (!unlocked) {
    return (
      <div className="max-w-sm mx-auto px-6 py-24 flex flex-col items-center">
        <p className="editorial-label mb-4 text-center">Staff Access Only</p>
        <div className="section-rule mb-6 mx-auto" />
        <h1 className="font-serif text-3xl text-ink dark:text-[#E8E6E1] font-medium text-center mb-3">
          Ticket Verification
        </h1>
        <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans text-center mb-10 leading-relaxed">
          Enter the staff PIN to access the QR scanner.
        </p>

        <form onSubmit={handlePinSubmit} className="w-full flex flex-col gap-3">
          <input
            type="password"
            value={pin}
            onChange={(e) => { setPin(e.target.value); setPinError(""); }}
            placeholder="Staff PIN"
            className="form-input text-center tracking-[0.3em] text-xl"
            autoComplete="off"
            autoFocus
          />
          {pinError && (
            <p className="text-xs text-red-500 font-sans text-center">{pinError}</p>
          )}
          <button
            type="submit"
            disabled={checking}
            className="btn-primary py-3 text-sm disabled:opacity-60"
          >
            {checking ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Checking...
              </span>
            ) : "Unlock Scanner"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="editorial-label mb-4">RISTAF FEST 2027 — Staff</p>
        <div className="section-rule mb-6" />
        <h1 className="font-serif text-3xl text-ink dark:text-[#E8E6E1] font-medium mb-3">
          Ticket Scanner
        </h1>
        <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed">
          Point the camera at a ticket QR code. Green means valid — allow entry. Red means deny entry.
        </p>
      </div>

      <QRScanner pin={enteredPin} />

      <div className="mt-10 border-t border-rule dark:border-[#1E1E1E] pt-6">
        <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans leading-relaxed">
          Each QR can only be scanned once. For manual verification, ask the attendee for their Payment ID and check it in Supabase.
        </p>
      </div>
    </div>
  );
}