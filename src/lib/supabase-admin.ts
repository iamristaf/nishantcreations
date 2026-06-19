// lib/supabase-admin.ts
//
// Service-role client — full read/write access, bypasses RLS. Only ever
// import this from server code (API routes / route handlers), never from
// a 'use client' component. SUPABASE_SERVICE_ROLE_KEY must not carry a
// NEXT_PUBLIC_ prefix or it will be bundled into client JS.

import { createClient } from "@supabase/supabase-js";

let client: ReturnType<typeof createClient> | null = null;

export function supabaseAdmin() {
  if (client) return client;

  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set.");
  }

  client = createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
  return client;
}
