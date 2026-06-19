"use client";
// app/browser-memory/pro/PurchaseFlow.tsx
//
// Only the public key_id ever reaches this file — it comes back from
// /api/browser-memory/checkout/create-order, which is the only place
// RAZORPAY_KEY_SECRET is read, server-side.

import { useEffect, useState } from "react";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

function loadRazorpayScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Couldn't load the payment widget. Check your connection and try again."));
    document.body.appendChild(script);
  });
}

type Status = "idle" | "loading" | "success" | "error";

export function PurchaseFlow({ priceInr }: { priceInr: number }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [licenseKey, setLicenseKey] = useState("");
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);
  // Kept around (not just thrown away on error) so a failed verify call
  // can be retried without making the person pay again — issueLicenseForPayment
  // on the server is idempotent per razorpay_payment_id, so this is safe
  // to click as many times as needed.
  const [lastPayment, setLastPayment] = useState<RazorpayResponse | null>(null);

  // If a previous attempt got interrupted (tab closed, etc.) before we
  // could confirm success, offer to pick it back up rather than silently
  // losing track of a payment that already went through.
  useEffect(() => {
    try {
      const raw = localStorage.getItem("bm_pending_payment");
      if (!raw) return;
      const pending = JSON.parse(raw) as { paymentId: string; at: number };
      // Only offer recovery for something recent-ish — a month-old stale
      // entry is more likely confusing than helpful.
      if (Date.now() - pending.at < 30 * 24 * 60 * 60 * 1000) {
        setError(
          `It looks like a payment (${pending.paymentId}) didn't finish issuing a key last time. Contact support with this payment ID if the button below doesn't resolve it.`
        );
        setStatus("error");
      }
    } catch {
      /* ignore malformed/inaccessible localStorage */
    }
  }, []);

  const verifyPayment = async (response: RazorpayResponse) => {
    setLastPayment(response);
    try {
      localStorage.setItem(
        "bm_pending_payment",
        JSON.stringify({ paymentId: response.razorpay_payment_id, at: Date.now() })
      );
    } catch {
      /* non-critical */
    }

    try {
      const verifyRes = await fetch("/api/browser-memory/checkout/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...response, email: email || undefined }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyRes.ok) throw new Error(verifyData.error ?? "Verification failed.");

      try {
        localStorage.removeItem("bm_pending_payment");
      } catch {
        /* non-critical */
      }
      setLicenseKey(verifyData.key);
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong after payment.");
      setStatus("error");
    }
  };

  const handleBuy = async () => {
    setStatus("loading");
    setError("");
    try {
      await loadRazorpayScript();

      const orderRes = await fetch("/api/browser-memory/checkout/create-order", { method: "POST" });
      if (!orderRes.ok) throw new Error("Couldn't start checkout. Please try again.");
      const order = await orderRes.json();

      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Nishant Creations",
        description: "Browser Memory — Pro (lifetime)",
        prefill: email ? { email } : undefined,
        theme: { color: "#B5562C" },
        handler: verifyPayment,
        modal: {
          ondismiss: () => {
            if (status !== "success") setStatus("idle");
          },
        },
      });

      razorpay.open();
      setStatus("idle");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't start checkout.");
      setStatus("error");
    }
  };

  const copyKey = async () => {
    await navigator.clipboard.writeText(licenseKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (status === "success") {
    return (
      <div className="rounded-lg border border-[#2E5C4A]/30 bg-[#2E5C4A]/5 p-6 flex flex-col gap-3">
        <p className="font-semibold text-[#2E5C4A]">Payment successful — here's your license key</p>
        <code className="bg-white border rounded px-4 py-3 text-lg font-mono tracking-wide select-all">
          {licenseKey}
        </code>
        <div className="flex gap-2">
          <button
            onClick={copyKey}
            className="px-4 py-2 rounded bg-[#B5562C] text-white text-sm font-medium hover:bg-[#8C4322] transition-colors"
          >
            {copied ? "Copied" : "Copy key"}
          </button>
        </div>
        <p className="text-sm text-gray-600">
          Paste this into Browser Memory → Upgrade to Pro → Activate. Keep it somewhere safe — this is the only
          time it's shown on screen{email ? "; we've also noted it against the email you entered" : ""}.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm text-gray-600">
        Email (optional — for your records, not required to activate)
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-1 w-full border rounded px-3 py-2 text-sm"
        />
      </label>

      <button
        onClick={handleBuy}
        disabled={status === "loading"}
        className="px-5 py-3 rounded bg-[#B5562C] text-white font-medium hover:bg-[#8C4322] transition-colors disabled:opacity-60"
      >
        {status === "loading" ? "Starting checkout…" : `Pay ₹${priceInr} — get your license key`}
      </button>

      {status === "error" && (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-red-600">{error}</p>
          {lastPayment && (
            <button
              onClick={() => verifyPayment(lastPayment)}
              className="self-start px-3 py-1.5 rounded border border-red-300 text-red-700 text-xs font-medium hover:bg-red-50"
            >
              Retry issuing my key (no charge)
            </button>
          )}
        </div>
      )}

      <p className="text-xs text-gray-400">
        Payments handled by Razorpay. Your license key never touches your browsing activity — Browser Memory's
        only network request is this activation check.
      </p>
    </div>
  );
}
