import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
export const runtime = "nodejs";
import { v4 as uuidv4 } from "uuid";
import {
  insertTicket,
  generateVerifyToken,
  hashToken,
} from "@/lib/tickets";

const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET!;

export async function POST(req: NextRequest) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      // Ticket details sent from client after payment
      concertSlug,
      ticketType,
      name,
      email,
      phone,
      amount, // INR
    } = await req.json();

    // ── 1. Verify Razorpay signature ─────────────────────────────────────────
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { error: "Payment verification failed. Signature mismatch." },
        { status: 400 }
      );
    }

    // ── 2. Generate ticket ID and secure verify token ──────────────────────
    const ticketId = uuidv4();
    const rawToken = generateVerifyToken();
    const tokenHash = await hashToken(rawToken);

    // ── 3. Insert ticket into Supabase ────────────────────────────────────
    const inserted = await insertTicket({
      id: ticketId,
      concert_slug: concertSlug,
      ticket_type: ticketType,
      name,
      email,
      phone,
      amount: Math.round(amount * 100), // store in paise
      razorpay_payment_id,
      razorpay_order_id,
      verify_token_hash: tokenHash,
    });

    if (!inserted) {
      console.error("Failed to insert ticket for payment:", razorpay_payment_id);
      return NextResponse.json(
        { error: "Ticket could not be saved. Contact support with your payment ID." },
        { status: 500 }
      );
    }

    // ── 4. Return ticket ID + raw token to client (only time token is sent) ─
    return NextResponse.json({
      ticketId,
      rawToken, // client embeds this in QR — never stored raw in DB
    });
  } catch (err) {
    console.error("verify-payment error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}