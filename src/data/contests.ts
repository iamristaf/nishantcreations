export type PrizeTier = {
  place: string;
  reward: string;
  note?: string;
};

export type TimelinePhase = {
  id: string;
  label: string;
  startDate: string;
  endDate: string;
};

export type Contest = {
  id: string;
  slug: string;
  title: string;
  shortName: string;
  tagline: string;
  description: string;
  startDate: string;
  status: "upcoming" | "open" | "closed";
  categories: string[];
  prizes: PrizeTier[];
  timeline: TimelinePhase[];
  // If the submission form for this contest is live, set this to the path
  // it should link to (e.g. "/contests/abcw/submit"). Leave undefined to
  // show a "launching soon" message instead of a working link.
  submissionUrl?: string;
  // Set true once a contest's submission window has fully closed for this
  // cycle. The form code stays in the project for reuse next cycle.
  submissionsClosed?: boolean;
  // Optional manual override — set this to a phase id to force that phase
  // as "current" regardless of today's date. Leave undefined for automatic
  // date-based progress calculation.
  currentPhaseOverride?: string;
};

export const contests: Contest[] = [
  
   
  {
    id: "sys-2026",
    slug: "sys",
    title: "Submit Your Story",
    shortName: "SYS",
    tagline: "Our yearly open call for stories worth publishing.",
    description:
      "Submit Your Story (SYS) is Nishant Creations' yearly writing contest, open to authors across every category and experience level. This is the same author submission programme used to discover and publish new voices through Nishant Creations.",
    startDate: "2026-06-17T00:00:00+05:30",
    status: "closed",
    categories: ["Novel", "Poem", "Book", "Short Story"],
    prizes: [
      {
        place: "Three Selected Authors",
        reward: "Publishing Support & Up to 95% Royalty Earnings",
        note: "Up to 3 outstanding submissions are selected per cycle for full publishing support.",
      },
    ],
    timeline: [
      {
        id: "submissions",
        label: "Submission Window",
        startDate: "2026-06-17T00:00:00+05:30",
        endDate: "2026-06-21T23:59:59+05:30",
      },
      {
        id: "review",
        label: "Review Process",
        startDate: "2026-06-22T00:00:00+05:30",
        endDate: "2026-07-15T23:59:59+05:30",
      },
      {
        id: "results",
        label: "Results Declared",
        startDate: "2026-07-16T00:00:00+05:30",
        endDate: "2026-07-16T23:59:59+05:30",
      },
    ],
    submissionsClosed: true,
    // No submissionUrl — SYS is closed, no form link anywhere
  },
  // To add a new contest, copy the object above and fill in all fields.
];
