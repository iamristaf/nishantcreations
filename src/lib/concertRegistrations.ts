// Supabase direct REST API — no SDK needed, uses the same anon key
// you already have from Browser Memory / other projects.
//
// Required env vars (add to .env.local and Vercel dashboard):
//   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
//   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
//
// Required Supabase table (run this SQL in your Supabase SQL editor):
//   CREATE TABLE concert_registrations (
//     id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
//     concert_slug text NOT NULL,
//     name text NOT NULL,
//     email text NOT NULL,
//     created_at timestamptz DEFAULT now(),
//     UNIQUE (concert_slug, email)
//   );
//   ALTER TABLE concert_registrations ENABLE ROW LEVEL SECURITY;
//   CREATE POLICY "Anyone can register"
//     ON concert_registrations FOR INSERT
//     WITH CHECK (true);
//   CREATE POLICY "Anyone can view registrations"
//     ON concert_registrations FOR SELECT
//     USING (true);

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

function headers() {
  return {
    "Content-Type": "application/json",
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    Prefer: "return=minimal",
  };
}

export type Registration = {
  id: string;
  concert_slug: string;
  name: string;
  email: string;
  created_at: string;
};

// Masks email: nishant@gmail.com → n*****@gmail.com
export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return email;
  const visible = local[0];
  const masked = "*".repeat(Math.min(local.length - 1, 5));
  return `${visible}${masked}@${domain}`;
}

export async function registerForConcert(
  concertSlug: string,
  name: string,
  email: string
): Promise<{ success: boolean; error?: string }> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return { success: false, error: "Registration service is not configured." };
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/concert_registrations`,
      {
        method: "POST",
        headers: { ...headers(), Prefer: "return=minimal" },
        body: JSON.stringify({ concert_slug: concertSlug, name: name.trim(), email }),
      }
    );

    if (res.status === 409 || res.status === 400) {
      // Unique constraint violation = duplicate
      const body = await res.json().catch(() => null);
      const msg: string = body?.message || body?.details || "";
      if (
        msg.toLowerCase().includes("unique") ||
        msg.toLowerCase().includes("duplicate") ||
        res.status === 409
      ) {
        return { success: false, error: "This email is already registered for this event." };
      }
      return { success: false, error: "Registration failed. Please check your email and try again." };
    }

    if (!res.ok) {
      return { success: false, error: "Something went wrong. Please try again." };
    }

    return { success: true };
  } catch {
    return { success: false, error: "Network error. Please check your connection and try again." };
  }
}

export async function getRegistrations(
  concertSlug: string
): Promise<Registration[]> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return [];

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/concert_registrations?concert_slug=eq.${encodeURIComponent(concertSlug)}&order=created_at.asc`,
      {
        method: "GET",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        cache: "no-store",
      }
    );

    if (!res.ok) return [];
    return (await res.json()) as Registration[];
  } catch {
    return [];
  }
}