"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "@/components/ThemeProvider";

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  );
}

export function Footer() {
  const { theme, toggle } = useTheme();

  const showFloatingNav = () => {
    localStorage.setItem("nc-nav-hidden", "false");
    window.location.reload();
  };

  return (
    <footer className="bg-white dark:bg-[#0A0A0A] border-t border-rule dark:border-[#1E1E1E] mt-24 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Nishant Creations Logo"
                width={32}
                height={32}
                className="h-8 w-8 object-contain dark:invert"
              />
              <span className="font-serif text-base font-semibold text-ink dark:text-[#E8E6E1] tracking-tight">
                Nishant Creations
              </span>
            </Link>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] leading-relaxed">
              An independent studio publishing books, audio stories, apps, games and tools.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="editorial-label mb-4">Navigation</p>
            <nav className="flex flex-col gap-2.5">
              <Link href="/" className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors">Home</Link>
              <Link href="https://store.iamristaf.in" className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors">Books</Link>
              <Link href="/team" className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors">Team</Link>
              <Link href="/submissions" className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors">Submissions</Link>
              <Link href="/contact" className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors">Contact</Link>
            </nav>
          </div>

          {/* Apps */}
          <div>
            <p className="editorial-label mb-4">Apps &amp; Platforms</p>
            <nav className="flex flex-col gap-2.5">
              <a
                href="https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
              >
                Download Android App
              </a>
              <Link
                href="/cozy-colony"
                className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
              >
                Cozy Colony (Game)
              </Link>
              {[
                ["Audio Stories", "https://stories.iamristaf.in"],
                ["Polls", "https://polls.iamristaf.in"],
                ["Blogs", "https://blogs.iamristaf.in"],
                ["Notes", "https://notes.iamristaf.in"],
                ["Join Our Podcast", "https://podcast.iamristaf.in"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
                >
                  {label}
                </a>
              ))}
              <Link
                href="/browser-memory/pro"
                className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
              >
                Browser Memory Pro
              </Link>
              <button
                onClick={showFloatingNav}
                className="hidden md:block text-left text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
              >
                Show Floating Nav
              </button>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <p className="editorial-label mb-4">Legal</p>
            <nav className="flex flex-col gap-2.5">
              <Link href="/terms" className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors">Terms & Conditions</Link>
              <Link href="/privacy" className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors">Privacy Policy</Link>
              <Link href="/cozy-colony/privacy" className="text-sm text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors">Cozy Colony Privacy Policy</Link>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-rule dark:border-[#1E1E1E] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans">
            {new Date().getFullYear()} Nishant Creations. All rights reserved.
          </p>
          <button
            onClick={toggle}
            className="flex items-center gap-2.5 px-4 py-2 border border-rule dark:border-[#2A2A2A] text-ink-muted dark:text-[#6B7280] hover:border-ink dark:hover:border-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-all duration-200"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
            <span className="text-xs font-sans">{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
          </button>
          <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans">
            Independent Studio · Est. 2024
          </p>
        </div>
      </div>
    </footer>
  );
}