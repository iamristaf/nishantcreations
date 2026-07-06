export type TicketTier = {
  id: "vip" | "normal";
  label: string;
  price: number; // in INR
  description: string;
  availableFrom: string; // ISO date — controls when sale opens
  totalSeats?: number;
};

export type LiveEvent = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  venue: string;
  city: string;
  date: string; // ISO
  description: string;
  longDescription?: string;
  status: "upcoming" | "live" | "ended";
  tiers: TicketTier[];
};

export const liveEvents: LiveEvent[] = [
  {
    id: "ristaf-fest-2027",
    slug: "ristaf-fest-2027",
    title: "RISTAF FEST",
    subtitle: "The First Live Edition",
    venue: "KRB Cineplex",
    city: "Bahadurgarh, Haryana",
    date: "2027-08-05T00:00:00+05:30",
    description: "RISTAF FEST goes live. An in-person event at KRB Cineplex, Bahadurgarh.",
    longDescription:
      "After the success of RISTAF FEST online, we are bringing it to the real world. Join us at KRB Cineplex, Bahadurgarh for an evening of stories, music, and everything Nishant Creations. Limited seats available.",
    status: "upcoming",
    tiers: [
      {
        id: "vip",
        label: "VIP",
        price: 499,
        description: "Priority seating, exclusive access, and a Nishant Creations gift pack.",
        availableFrom: "2026-01-01T00:00:00+05:30", // on sale now
      },
      {
        id: "normal",
        label: "General Admission",
        price: 199,
        description: "Standard entry to the event.",
        availableFrom: "2027-01-01T00:00:00+05:30", // opens Jan 1 2027
      },
    ],
  },
  // Add more live events here following the same structure
];