export type Concert = {
  id: string;
  slug: string;
  title: string;
  eventType: "online-streaming" | "in-person" | "hybrid";
  description: string;
  longDescription?: string;
  date: string; // ISO string in IST
  price: "free" | number;
  status: "upcoming" | "live" | "ended";
  platformLabel?: string; // e.g. "YouTube Live"
  platformUrl?: string;   // link to the stream (added once live)
  requiresRegistration: boolean;
};

export const concerts: Concert[] = [
  {
    id: "ristaf-fest-2026",
    slug: "ristaf-fest",
    title: "RISTAF FEST",
    eventType: "online-streaming",
    description: "Coming on YouTube Live.",
    longDescription:
      "RISTAF FEST is Nishant Creations' first online streaming event, broadcast live on YouTube. Register your email below to secure your spot — your registration email must match the account you use to join the YouTube Live stream.",
    date: "2026-08-05T12:30:00+05:30",
    price: "free",
    status: "upcoming",
    platformLabel: "YouTube Live",
    requiresRegistration: true,
  },
  // To add a new concert, copy the object above and fill in all fields.
];
