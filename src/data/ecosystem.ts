// Single source of truth for everything Nishant Creations does.
// Used by the home page and the footer.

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

export type Offering = {
  id: string;
  label: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  external: boolean;
};

export const offerings: Offering[] = [
  {
    id: "publishing",
    label: "Publishing",
    title: "Books & Publishing",
    description:
      "We write and publish books, and open our doors to new authors. Browse the catalogue or submit your own story.",
    cta: "Browse Books",
    href: "https://store.iamristaf.in",
    external: false,
  },
  {
    id: "audio",
    label: "Audio Stories",
    title: "Audio Stories",
    description: "Narrated tales from the Nishant Creations universe, free for everyone to listen to.",
    cta: "Listen Now",
    href: URLS.audioStories,
    external: true,
  },
  {
    id: "app",
    label: "Mobile App",
    title: "Nishant Creations App",
    description: "Every one of our books, listed in one place and ready to read on your Android phone.",
    cta: "Download APK",
    href: APP_DOWNLOAD_URL,
    external: true,
  },
  {
    id: "polls",
    label: "Polls",
    title: "Vote on Books & Creators",
    description: "Readers decide. Vote for the latest books and the creators behind them.",
    cta: "Cast Your Vote",
    href: URLS.polls,
    external: true,
  },
  {
    id: "extension",
    label: "Extension",
    title: "Browser Memory",
    description: "A privacy-first browser extension that keeps your browsing timeline entirely on your device.",
    cta: "Get Browser Memory",
    href: "/browser-memory/pro",
    external: false,
  },
  {
    id: "game",
    label: "Game",
    title: "Cozy Colony",
    description: "A calm, endless city-builder game you can play right in your browser.",
    cta: "Play Now",
    href: URLS.game,
    external: true,
  },
  {
    id: "blogs",
    label: "Blogs",
    title: "Blogs",
    description: "Essays, notes and behind-the-scenes writing from the people at Nishant Creations.",
    cta: "Read the Blog",
    href: URLS.blogs,
    external: true,
  },
  {
    id: "notes",
    label: "Notes Platform",
    title: "Notes Sharing",
    description: "A notes sharing platform we built, so students can share and find study material.",
    cta: "Open Notes",
    href: URLS.notes,
    external: true,
  },
  {
    id: "podcast",
    label: "Podcast",
    title: "Be Part of Our Podcast",
    description: "Want a seat at the table? Fill in a short form and tell us why you should be on the show.",
    cta: "Apply Now",
    href: URLS.podcast,
    external: true,
  },
];
