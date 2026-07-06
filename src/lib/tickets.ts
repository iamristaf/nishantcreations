// Ticket DB helpers — uses Supabase REST API directly (no SDK needed)
//
// ── Supabase SQL (run once in your SQL editor) ──────────────────────────────
//
// CREATE TABLE tickets (
//   id uuid PRIMARY KEY,
//   concert_slug text NOT NULL,
//   ticket_type text NOT NULL,
//   name text NOT NULL,
//   email text NOT NULL,
//   phone text NOT NULL,
//   amount integer NOT NULL,
//   razorpay_payment_id text NOT NULL,
//   razorpay_order_id text NOT NULL,
//   verify_token_hash text NOT NULL,
//   checked_in boolean DEFAULT false,
//   checked_in_at timestamptz,
//   created_at timestamptz DEFAULT now()
// );
//
// ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
//
// -- Anyone can read a specific ticket by ID (for ticket display page)
// CREATE POLICY "Read own ticket by id"
//   ON tickets FOR SELECT USING (true);
//
// -- No public inserts — tickets are only created by the API route
// -- (API route uses service_role key, bypasses RLS)
//
// ─────────────────────────────────────────────────────────────────────────────

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
// Public anon key — used for SELECT only
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
// Service role key — used for INSERT and UPDATE (server-side API routes only)
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export type Ticket = {
  id: string;
  concert_slug: string;
  ticket_type: "vip" | "normal";
  name: string;
  email: string;
  phone: string;
  amount: number;
  razorpay_payment_id: string;
  razorpay_order_id: string;
  verify_token_hash: string;
  checked_in: boolean;
  checked_in_at: string | null;
  created_at: string;
};

// Generate a cryptographically random token (32 hex chars = 128 bits)
export function generateVerifyToken(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// SHA-256 hash of the token — stored in DB, never exposed raw
export async function hashToken(token: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(token);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

// QR payload format: ticketId:rawToken
export function buildQRPayload(ticketId: string, rawToken: string): string {
  return `${ticketId}:${rawToken}`;
}

export function parseQRPayload(payload: string): { ticketId: string; token: string } | null {
  const parts = payload.split(":");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  return { ticketId: parts[0], token: parts[1] };
}

// ── Server-side (API routes) — uses service role key ──────────────────────

export async function insertTicket(ticket: Omit<Ticket, "checked_in_at" | "created_at" | "checked_in">): Promise<boolean> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/tickets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_SERVICE_KEY,
      Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(ticket),
  });
  return res.ok;
}

export async function markCheckedIn(ticketId: string): Promise<boolean> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/tickets?id=eq.${ticketId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_SERVICE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        checked_in: true,
        checked_in_at: new Date().toISOString(),
      }),
    }
  );
  return res.ok;
}

export async function getTicketByIdServer(ticketId: string): Promise<Ticket | null> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/tickets?id=eq.${ticketId}&limit=1`,
    {
      headers: {
        apikey: SUPABASE_SERVICE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
      },
      cache: "no-store",
    }
  );
  if (!res.ok) return null;
  const rows = await res.json();
  return rows[0] ?? null;
}

// ── Client-side (public pages) — uses anon key, read-only ─────────────────

export async function getTicketByIdClient(ticketId: string): Promise<Ticket | null> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/tickets?id=eq.${ticketId}&limit=1`,
    {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      cache: "no-store",
    }
  );
  if (!res.ok) return null;
  const rows = await res.json();
  return rows[0] ?? null;
}