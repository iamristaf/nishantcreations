// app/api/browser-memory/checkout/create-order/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createOrder } from "@/lib/razorpay";
import { PRO_PRICE_PAISE } from "@/lib/pricing";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const receipt = `bm-pro-${Date.now()}`;
    const order = await createOrder(PRO_PRICE_PAISE, receipt);

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      // Safe to expose — this is the public key_id, not the secret.
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error("[checkout/create-order]", err);
    return NextResponse.json({ error: "Could not start checkout. Please try again." }, { status: 500 });
  }
}
