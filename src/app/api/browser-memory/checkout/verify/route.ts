// app/api/browser-memory/checkout/verify/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { issueLicenseForPayment } from "@/lib/license-store";

export const runtime = "nodejs";

function verifySignature(orderId: string, paymentId: string, signature: string): boolean {
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) throw new Error("RAZORPAY_KEY_SECRET is not set.");

  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "hex");
  const givenBuf = Buffer.from(signature, "hex");
  if (expectedBuf.length !== givenBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, givenBuf);
}

export async function POST(req: NextRequest) {
  let razorpay_payment_id: string | undefined;

  try {
    const body = await req.json();
    const { razorpay_order_id, razorpay_signature, email } = body ?? {};
    razorpay_payment_id = body?.razorpay_payment_id;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Missing payment fields." }, { status: 400 });
    }

    const valid = verifySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (!valid) {
      // Don't issue a license on an unverified payment, ever.
      return NextResponse.json({ error: "Payment verification failed." }, { status: 400 });
    }

    const license = await issueLicenseForPayment({
      razorpayPaymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
      email: typeof email === "string" ? email : undefined,
    });

    return NextResponse.json({ key: license.key });
  } catch (err) {
    console.error("[checkout/verify] payment captured but license issuance failed", {
      razorpay_payment_id,
      error: err instanceof Error ? err.message : err,
    });
    // The Razorpay webhook (app/api/browser-memory/checkout/webhook) will
    // independently retry issuing this same license the moment Razorpay's
    // payment.captured event arrives — issueLicenseForPayment is idempotent
    // on razorpay_payment_id, so that retry is safe even if this request
    // partially succeeded. If you need the key immediately and the webhook
    // isn't configured yet, see the admin recovery endpoint in the README.
    return NextResponse.json(
      {
        error:
          "Payment succeeded but we couldn't issue your key right away. Hold onto your payment confirmation — contact support with it and we'll get your key to you immediately.",
        razorpayPaymentId: razorpay_payment_id,
      },
      { status: 500 }
    );
  }
}
