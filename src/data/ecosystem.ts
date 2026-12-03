export const SITE_URL = "https://nishantcreations.com";
export const BOOKSTORE_URL = "https://store.iamristaf.in";
export const APP_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT";

export const URLS = {
  audioStories: "https://stories.iamristaf.in",
  polls: "https://polls.iamristaf.in",
  game: "https://cozycolony.iamristaf.in",
  blogs: "https://blogs.iamristaf.in",
  notes: "https://notes.iamristaf.in",
  podcast: "https://podcast.iamristaf.in",
} as const;

export const offeringGroups = ["Reading & listening", "Apps & games", "Community"] as const;

type OfferingGroup = (typeof offeringGroups)[number];
type OfferingAction = { label: string; href: string };

export type Offering = {
  slug: string;
  path: string;
  group: OfferingGroup;
  title: string;
  description: string;
  actions: [OfferingAction, ...OfferingAction[]];
  sections: { title: string; body: string }[];
};

// Projects and products are stored in MongoDB and managed from the admin panel.
