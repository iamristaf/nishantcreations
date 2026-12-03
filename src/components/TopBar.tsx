"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ContentValue } from "@/lib/content/definitions";
import { AccountNav, UserBell } from "@/components/auth/AccountControls";
import { useTheme } from "@/components/ThemeProvider";

export function TopBar({ site }: { site: ContentValue<"site"> }) {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="studio-container site-header-inner">
        <Link href="/" className="site-brand" onClick={pathname === "/" ? () => setMenuOpen(false) : undefined}>
          <Image src={site.logo} className="site-brand-mark" alt="" width={34} height={34} priority />
          <span>{site.name}</span>
        </Link>
        <nav id="primary-navigation" aria-label="Main navigation" className="site-navigation" data-open={menuOpen}>
          {site.navigation.map(({ href, label }) => {
            const current = href === pathname;
            const active = current || pathname.startsWith(`${href}/`) ||
              (href === "/explore" && /^\/(cozy-colony|browser-memory)(\/|$)/.test(pathname));

            return (
              <Link
                key={href}
                href={href}
                data-active={active}
                aria-current={current ? "page" : undefined}
                onClick={current ? () => setMenuOpen(false) : undefined}
              >
                {label}
              </Link>
            );
          })}
          <AccountNav onClick={() => setMenuOpen(false)} />
        </nav>
        <div className="site-header-actions">
          <UserBell />
          <button
            type="button"
            className="site-icon-button"
            onClick={toggle}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
          >
            {theme === "dark" ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <button
            ref={menuButton}
            type="button"
            className="site-icon-button site-menu-toggle"
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
