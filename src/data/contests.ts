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
    id: "abcw-2026",
    slug: "abcw",
    title: "Any Body Can Write",
    shortName: "ABCW",
    tagline: "A contest for every kind of writer, at every stage of their journey.",
    description:
      "Any Body Can Write (ABCW) is Nishant Creations' open writing contest built on a simple belief: great writing can come from anyone, regardless of experience, background, or credentials. Whether you have a finished novel, a single poem, or a short story you have been sitting on, this is your chance to be seen, recognised, and rewarded.",
    startDate: "2026-07-17T00:00:00+05:30",
    status: "open",
    categories: ["Novel", "Poem", "Book", "Short Story"],
    prizes: [
      {
        place: "1st Place",
        reward: "Free Publishing with Full Copyrights or ₹500",
        note: "Winner can choose between getting their writing published through Nishant Creations with complete copyright ownership retained, or a cash prize of ₹500.",
      },
      {
        place: "2nd Place",
        reward: "₹100 or Possible Publishing Opportunity",
        note: "Runner-up receives ₹100 in cash. A publishing opportunity may also be extended, though this is not guaranteed.",
      },
      {
        place: "3rd Place",
        reward: "₹50",
        note: "Third place receives a cash prize of ₹50.",
      },
    ],
    timeline: [
      {
        id: "announcements",
        label: "Announcements",
        startDate: "2026-06-22T00:00:00+05:30",
        endDate: "2026-07-17T23:59:59+05:30",
      },
      {
        id: "submissions",
        label: "Submission Deadline",
        startDate: "2026-07-17T00:00:00+05:30",
        endDate: "2026-07-30T23:59:59+05:30",
      },
      {
        id: "review",
        label: "Review Process",
        startDate: "2026-08-01T00:00:00+05:30",
        endDate: "2026-08-15T23:59:59+05:30",
      },
      {
        id: "top10",
        label: "Top 10 Selections",
        startDate: "2026-08-16T00:00:00+05:30",
        endDate: "2026-08-20T23:59:59+05:30",
      },
      {
        id: "top3",
        label: "Top 3 Selections",
        startDate: "2026-08-21T00:00:00+05:30",
        endDate: "2026-08-25T23:59:59+05:30",
      },
      {
        id: "results",
        label: "Results Declared",
        startDate: "2026-08-27T00:00:00+05:30",
        endDate: "2026-08-27T23:59:59+05:30",
      },
    ],
    submissionUrl: "/contests/abcw/submit",
    // currentPhaseOverride: "review",
  },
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
