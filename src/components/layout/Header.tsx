"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/submit", label: "Submit Story" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-paper border-b border-rule">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-display text-xl font-light text-ink tracking-tight group-hover:text-ink-muted transition-colors">
              Nishant Creations
            </span>
            <span className="text-[9px] tracking-[0.2em] uppercase text-accent font-sans mt-0.5">
              Independent Publishing
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-xs tracking-widest uppercase font-sans font-medium transition-colors duration-200",
                  pathname === link.href
                    ? "text-ink"
                    : "text-ink-light hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/submit" className="btn-primary text-xs px-5 py-2.5">
              Submit Story
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-ink"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-rule bg-paper">
          <nav className="flex flex-col divide-y divide-rule">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-6 py-4 text-xs tracking-widest uppercase font-sans font-medium",
                  pathname === link.href ? "text-ink bg-paper-soft" : "text-ink-light"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-6 py-4">
              <Link
                href="/submit"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full text-center"
              >
                Submit Story
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
