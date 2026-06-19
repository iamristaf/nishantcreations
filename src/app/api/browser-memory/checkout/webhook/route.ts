// app/api/browser-memory/checkout/webhook/route.ts
//
// Configure in Razorpay Dashboard → Settings → Webhooks:
//   URL: https://iamristaf.in/api/browser-memory/checkout/webhook
//   Active events: payment.captured
//   Secret: generate one in that same dialog, set it as RAZORPAY_WEBHOOK_SECRET
//
// This is the real fix for "payment succeeded but no key was issued" —
// it doesn't depend on the customer's browser successfully calling
// /checkout/verify (closed tab, network blip, the Supabase misconfig that
// caused this to need building in the first place). Razorpay retries
// webhook delivery on failure, and issueLicenseForPayment is idempotent,
// so this is safe to fire even if /checkout/verify already issued the
// same license.

import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { issueLicenseForPayment } from "@/lib/license-store";

export const runtime = "nodejs";

function verifyWebhookSignature(rawBody: string, signature: string | null): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret || !signature) return false;

  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const expectedBuf = Buffer.from(expected, "hex");
  const givenBuf = Buffer.from(signature, "hex");
  if (expectedBuf.length !== givenBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, givenBuf);
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature");

  if (!verifyWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
  }

  const event = JSON.parse(rawBody);

  if (event.event === "payment.captured") {
    const payment = event.payload?.payment?.entity;
    if (payment?.id && payment?.order_id) {
      try {
        await issueLicenseForPayment({
          razorpayPaymentId: payment.id,
          razorpayOrderId: payment.order_id,
          email: payment.email || undefined,
        });
      } catch (err) {
        console.error("[checkout/webhook] failed to issue license", { paymentId: payment.id, err });
        // Return 500 so Razorpay retries this delivery later rather than
        // marking it as handled.
        return NextResponse.json({ error: "License issuance failed." }, { status: 500 });
      }
    }
  }

  // Acknowledge everything else (other event types) without further action.
  return NextResponse.json({ received: true });
}
