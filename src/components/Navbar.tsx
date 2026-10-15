"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "https://store.iamristaf.in", label: "Books" },
    { href: "/team", label: "Team" },
    { href: "/submit", label: "Submit" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="w-full border-b border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#0A0A0A] sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Nishant Creations Logo"
            width={32}
            height={32}
            className="h-8 w-8 object-contain dark:invert"
            priority
          />
          <span className="font-serif text-base font-semibold text-ink dark:text-[#E8E6E1] tracking-tight">
            Nishant Creations
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-sans transition-colors duration-200 ${
                pathname === link.href
                  ? "text-ink dark:text-[#E8E6E1] font-medium"
                  : "text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/submit" className="btn-primary text-xs py-2 px-5">
            Submit Story
          </Link>
        </nav>

        <button
          className="md:hidden p-2 text-ink dark:text-[#E8E6E1]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-px bg-ink dark:bg-[#E8E6E1] transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-px bg-ink dark:bg-[#E8E6E1] transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px bg-ink dark:bg-[#E8E6E1] transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#0A0A0A]">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-sans text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/submit"
              className="btn-primary text-xs py-2.5 px-5 w-fit"
              onClick={() => setMenuOpen(false)}
            >
              Submit Story
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}