import type { Metadata } from "next";
import "./globals.css";
import { AwardsPollBar } from "@/components/AwardsPollBar";
import { TopBar } from "@/components/TopBar";
import { FloatingNav } from "@/components/FloatingNav";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeScript } from "@/components/ThemeScript";

export const metadata: Metadata = {
  metadataBase: new URL("https://nishantcreations.com"),
  title: {
    default: "Nishant Creations — Books, Audio, Apps & More",
    template: "%s | Nishant Creations",
  },
  description:
    "Nishant Creations is an independent studio: we publish books, tell audio stories, and build apps, games, browser extensions and tools.",
  keywords: [
    "Nishant Creations",
    "book publishing",
    "author submission",
    "indie publishing",
    "audio stories",
    "Browser Memory",
    "Cozy Colony",
    "story submission",
    "publish your book",
    "eBook publishing",
    "new authors",
  ],
  authors: [{ name: "Nishant Creations" }],
  creator: "Nishant Creations",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nishantcreations.com",
    siteName: "Nishant Creations",
    title: "Nishant Creations — Books, Audio, Apps & More",
    description:
      "An independent studio publishing books, audio stories, apps, games and tools. Submit your story, listen, play and vote.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Nishant Creations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nishant Creations — Books, Audio, Apps & More",
    description: "An independent studio publishing books, audio stories, apps, games and tools.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
        <ThemeProvider>
          <AwardsPollBar />
          <TopBar />
          <main className="pb-28 md:pb-24">{children}</main>
          <Footer />
          <FloatingNav />
        </ThemeProvider>
      </body>
    </html>
  );
}