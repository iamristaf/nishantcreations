import { NextRequest, NextResponse } from "next/server";

// Force Node.js runtime — required for Buffer and to avoid Edge runtime issues
export const runtime = "nodejs";

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "";
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "";

export async function POST(req: NextRequest) {
  // Immediately check keys are present
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    console.error("Razorpay keys missing from environment");
    return NextResponse.json(
      { error: "Payment gateway not configured on the server." },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { amount, currency = "INR", notes } = body;

    if (!amount || typeof amount !== "number" || amount < 1) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    // Razorpay expects amount in paise
    const amountInPaise = Math.round(amount * 100);

    // Buffer is available in Node.js runtime
    const credentials = Buffer.from(
      `${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`
    ).toString("base64");

    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${credentials}`,
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency,
        receipt: `receipt_${Date.now()}`,
        notes: notes || {},
      }),
    });

    const responseText = await response.text();

    if (!response.ok) {
      console.error("Razorpay order creation failed:", response.status, responseText);
      return NextResponse.json(
        {
          error: `Payment gateway error (${response.status}). Please try again.`,
          detail: responseText,
        },
        { status: 500 }
      );
    }

    const order = JSON.parse(responseText);
    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error("create-order unexpected error:", err);
    return NextResponse.json(
      { error: "Internal server error. Check server logs." },
      { status: 500 }
    );
  }
}