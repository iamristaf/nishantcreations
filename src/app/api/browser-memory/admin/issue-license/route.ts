// app/api/browser-memory/admin/issue-license/route.ts
//
// Recovery tool for exactly the situation you just hit: a payment that
// genuinely captured in Razorpay, but where the license never got issued
// (a misconfigured env var, a dropped connection, anything). Protected by
// ADMIN_SECRET — not for customer use, just for you.
//
// Usage once ADMIN_SECRET is set:
//
//   curl -X POST https://iamristaf.in/api/browser-memory/admin/issue-license \
//     -H "Authorization: Bearer $ADMIN_SECRET" \
//     -H "Content-Type: application/json" \
//     -d '{"paymentId": "pay_XXXXXXXXXXXX"}'
//
// Find the payment ID in the Razorpay Dashboard → Payments (or in the
// confirmation email Razorpay sends on every successful charge).

import { NextRequest, NextResponse } from "next/server";
import { fetchPayment } from "@/lib/razorpay";
import { issueLicenseForPayment } from "@/lib/license-store";
import { PRO_PRICE_PAISE } from "@/lib/pricing";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const adminSecret = process.env.ADMIN_SECRET;
  if (!adminSecret) {
    return NextResponse.json({ error: "ADMIN_SECRET is not configured." }, { status: 500 });
  }

  const authHeader = req.headers.get("authorization") ?? "";
  if (authHeader !== `Bearer ${adminSecret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const { paymentId } = await req.json();
    if (!paymentId) {
      return NextResponse.json({ error: "Missing paymentId." }, { status: 400 });
    }

    // Re-confirm directly with Razorpay rather than trusting anything the
    // caller asserts — this is the actual source of truth, independent of
    // whatever the browser's checkout flow did or didn't manage to send.
    const payment = await fetchPayment(paymentId);

    if (payment.status !== "captured") {
      return NextResponse.json(
        { error: `Payment status is "${payment.status}", not "captured" — refusing to issue a license.` },
        { status: 400 }
      );
    }

    if (payment.amount !== PRO_PRICE_PAISE) {
      // Not necessarily fraud (you may have changed PRO_PRICE_PAISE since
      // this payment was made) — surface it rather than silently issuing.
      console.warn("[admin/issue-license] amount mismatch", {
        paymentId,
        paid: payment.amount,
        expected: PRO_PRICE_PAISE,
      });
    }

    const license = await issueLicenseForPayment({
      razorpayPaymentId: payment.id,
      razorpayOrderId: payment.order_id,
      email: payment.email || undefined,
    });

    return NextResponse.json({ key: license.key, wasAlreadyIssued: license.razorpay_payment_id === paymentId });
  } catch (err) {
    console.error("[admin/issue-license]", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to issue license." },
      { status: 500 }
    );
  }
}
