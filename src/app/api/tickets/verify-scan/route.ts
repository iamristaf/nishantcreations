import { NextRequest, NextResponse } from "next/server";
import { getTicketByIdServer, markCheckedIn, hashToken } from "@/lib/tickets";
export const runtime = "nodejs";

// Staff PIN — set this in your .env as TICKET_VERIFY_PIN
// Anyone without this PIN cannot use the verify scanner page
const VERIFY_PIN = process.env.TICKET_VERIFY_PIN || "0000";

export async function POST(req: NextRequest) {
  try {
    const { ticketId, token, pin } = await req.json();

    // ── 1. Check staff PIN ────────────────────────────────────────────────
    if (!pin || pin !== VERIFY_PIN) {
      return NextResponse.json({ error: "Invalid PIN." }, { status: 401 });
    }

    if (!ticketId || !token) {
      return NextResponse.json({ error: "Invalid QR payload." }, { status: 400 });
    }

    // ── 2. Fetch ticket from DB ───────────────────────────────────────────
    const ticket = await getTicketByIdServer(ticketId);

    if (!ticket) {
      return NextResponse.json(
        { valid: false, reason: "Ticket not found. This QR code is not recognised." },
        { status: 200 }
      );
    }

    // ── 3. Verify token hash ──────────────────────────────────────────────
    const incomingHash = await hashToken(token);
    if (incomingHash !== ticket.verify_token_hash) {
      return NextResponse.json(
        { valid: false, reason: "Token mismatch. This ticket may be forged or tampered with." },
        { status: 200 }
      );
    }

    // ── 4. Check if already used ──────────────────────────────────────────
    if (ticket.checked_in) {
      return NextResponse.json(
        {
          valid: false,
          reason: `This ticket was already scanned at ${new Date(ticket.checked_in_at!).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}. Do not allow entry.`,
          ticket: {
            name: ticket.name,
            type: ticket.ticket_type,
            phone: ticket.phone,
          },
        },
        { status: 200 }
      );
    }

    // ── 5. Mark as checked in ─────────────────────────────────────────────
    await markCheckedIn(ticketId);

    return NextResponse.json({
      valid: true,
      ticket: {
        name: ticket.name,
        type: ticket.ticket_type,
        phone: ticket.phone,
        payment_id: ticket.razorpay_payment_id,
      },
    });
  } catch (err) {
    console.error("verify-scan error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}