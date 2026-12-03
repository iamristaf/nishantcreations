import type { Metadata } from "next";
import "./globals.css";
import { getContent } from "@/lib/content/server";
import { SITE_URL } from "@/data/ecosystem";
import { TopBar } from "@/components/TopBar";
import { Footer } from "@/components/Footer";
import { NavigationProgress } from "@/components/NavigationProgress";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeScript } from "@/components/ThemeScript";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Nishant Creations", template: "%s | Nishant Creations" },
  description: "Nishant Creations is an independent publisher and software studio.",
  authors: [{ name: "Nishant Creations" }],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getContent("site");
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <NavigationProgress />
          <TopBar site={site} />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer site={site} />
        </ThemeProvider>
      </body>
    </html>
  );
}
