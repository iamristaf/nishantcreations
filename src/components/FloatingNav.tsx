"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type NavItem = {
  href: string;
  label: string;
  icon: (active: boolean) => React.ReactNode;
};

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10" />
    </svg>
  );
}

function BookIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
  );
}

function TeamIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}

function TrophyIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 01-10 0V4z" />
      <path d="M7 5H4a1 1 0 00-1 1c0 2.5 1.5 4 4 4M17 5h3a1 1 0 011 1c0 2.5-1.5 4-4 4" />
    </svg>
  );
}

function SubmitIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5" />
      <path d="M5 12l7-7 7 7" />
    </svg>
  );
}

function ContactIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

function MenuDotsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="5" cy="12" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="19" cy="12" r="1.8" />
    </svg>
  );
}

function GripIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="8" cy="6" r="1.6" />
      <circle cx="16" cy="6" r="1.6" />
      <circle cx="8" cy="12" r="1.6" />
      <circle cx="16" cy="12" r="1.6" />
      <circle cx="8" cy="18" r="1.6" />
      <circle cx="16" cy="18" r="1.6" />
    </svg>
  );
}

function OrientationIcon({ vertical }: { vertical: boolean }) {
  return vertical ? (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="9" y="3" width="6" height="18" rx="2" />
    </svg>
  ) : (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="9" width="18" height="6" rx="2" />
    </svg>
  );
}

const navItems: NavItem[] = [
  { href: "/", label: "Home", icon: (a) => <HomeIcon active={a} /> },
  { href: "/books", label: "Books", icon: (a) => <BookIcon active={a} /> },
  { href: "/team", label: "Team", icon: (a) => <TeamIcon active={a} /> },
  { href: "/contests", label: "Contests", icon: (a) => <TrophyIcon active={a} /> },
  { href: "/submit", label: "Submit", icon: (a) => <SubmitIcon active={a} /> },
  { href: "/contact", label: "Contact", icon: (a) => <ContactIcon active={a} /> },
];

const HIDE_KEY = "nc-nav-hidden";
const POS_KEY = "nc-nav-pos";
const ORIENT_KEY = "nc-nav-orientation";

type Position = { x: number; y: number } | null;

export function FloatingNav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrollFaded, setScrollFaded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [position, setPosition] = useState<Position>(null);
  const [dragging, setDragging] = useState(false);

  const lastScrollY = useRef(0);
  const navRef = useRef<HTMLDivElement>(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  // Initial mount: load persisted state
  useEffect(() => {
    setMounted(true);
    const storedHidden = localStorage.getItem(HIDE_KEY);
    if (storedHidden === "true") setHidden(true);

    const storedOrientation = localStorage.getItem(ORIENT_KEY);
    if (storedOrientation === "vertical") setVertical(true);

    const storedPos = localStorage.getItem(POS_KEY);
    if (storedPos) {
      try {
        setPosition(JSON.parse(storedPos));
      } catch {
        setPosition(null);
      }
    }

    lastScrollY.current = window.scrollY;

    const checkDesktop = () => setIsDesktop(window.innerWidth >= 768);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  // Scroll-aware fade
  useEffect(() => {
    let ticking = false;
    let idleTimer: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const current = window.scrollY;
          const delta = current - lastScrollY.current;
          if (delta > 6 && current > 120) setScrollFaded(true);
          else if (delta < -4 || current < 120) setScrollFaded(false);
          lastScrollY.current = current;
          ticking = false;
        });
        ticking = true;
      }
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => setScrollFaded(false), 700);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(idleTimer);
    };
  }, []);

  const dismiss = () => {
    setHidden(true);
    localStorage.setItem(HIDE_KEY, "true");
  };

  const restore = () => {
    setHidden(false);
    localStorage.setItem(HIDE_KEY, "false");
  };

  const toggleOrientation = () => {
    const next = !vertical;
    setVertical(next);
    localStorage.setItem(ORIENT_KEY, next ? "vertical" : "horizontal");
  };

  const resetPosition = () => {
    setPosition(null);
    localStorage.removeItem(POS_KEY);
  };

  // ── Drag handlers (desktop only) ──
  const clampPosition = useCallback((x: number, y: number) => {
    const el = navRef.current;
    const w = el?.offsetWidth ?? 200;
    const h = el?.offsetHeight ?? 56;
    const maxX = window.innerWidth - w - 8;
    const maxY = window.innerHeight - h - 8;
    return {
      x: Math.min(Math.max(8, x), Math.max(8, maxX)),
      y: Math.min(Math.max(8, y), Math.max(8, maxY)),
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (!isDesktop) return;
    const el = navRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragOffset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const next = clampPosition(e.clientX - dragOffset.current.x, e.clientY - dragOffset.current.y);
    setPosition(next);
  };

  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (position) localStorage.setItem(POS_KEY, JSON.stringify(position));
  };

  if (!mounted) return null;

  const useFreePosition = isDesktop && position !== null;

  const navStyle: React.CSSProperties = useFreePosition
    ? { position: "fixed", left: position!.x, top: position!.y, bottom: "auto", transform: "none" }
    : {};

  const navPositionClass = useFreePosition
    ? ""
    : "fixed bottom-5 left-1/2 -translate-x-1/2";

  return (
    <>
      {/* Re-summon tab — desktop only */}
      {hidden && (
        <button
          onClick={restore}
          className="hidden md:flex fixed bottom-6 right-6 z-50 items-center justify-center w-10 h-10 rounded-full bg-ink dark:bg-[#E8E6E1] text-white dark:text-ink shadow-lg hover:scale-105 transition-transform duration-200"
          aria-label="Show navigation"
          title="Show navigation"
        >
          <MenuDotsIcon />
        </button>
      )}

      <nav
        ref={navRef}
        style={navStyle}
        className={`${navPositionClass} z-50 transition-all duration-300 ${dragging ? "transition-none" : ""} ${
          hidden
            ? "md:opacity-0 md:translate-y-20 md:pointer-events-none"
            : scrollFaded && !dragging
            ? "opacity-40 md:opacity-50"
            : "opacity-100"
        }`}
        aria-hidden={hidden}
      >
        <div
          className={`flex ${vertical && isDesktop ? "flex-col" : "flex-row"} items-center gap-1 px-2 py-2 rounded-full bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl border border-rule/60 dark:border-[#2A2A2A] shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)]`}
        >
          {/* Drag handle — desktop only */}
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            className={`hidden md:flex items-center justify-center w-6 h-6 rounded-full text-ink-light dark:text-[#4B5563] hover:text-ink dark:hover:text-[#E8E6E1] cursor-grab active:cursor-grabbing touch-none select-none ${
              vertical ? "mb-1" : "mr-1"
            }`}
            title="Drag to move"
          >
            <GripIcon />
          </div>

          {navItems.map((item) => {
            const active = pathname === item.href;
            const isSubmit = item.href === "/submit";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-2 rounded-full transition-all duration-200 ${
                  isSubmit
                    ? "px-4 py-2.5 bg-ink dark:bg-[#E8E6E1] text-white dark:text-ink hover:bg-ink-muted dark:hover:bg-white"
                    : active
                    ? "px-4 py-2.5 bg-paper-soft dark:bg-[#1E1E1E] text-ink dark:text-[#E8E6E1]"
                    : "px-3 py-2.5 md:px-4 text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] hover:bg-paper-soft dark:hover:bg-[#1A1A1A]"
                }`}
              >
                {item.icon(active || isSubmit)}
                {isDesktop && !vertical && (
                  <span className="text-xs font-sans font-medium whitespace-nowrap">
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}

          {/* Orientation toggle — desktop only */}
          <button
            onClick={toggleOrientation}
            className="hidden md:flex items-center justify-center w-7 h-7 rounded-full text-ink-light dark:text-[#4B5563] hover:text-ink dark:hover:text-[#E8E6E1] hover:bg-paper-soft dark:hover:bg-[#1A1A1A] transition-colors duration-200"
            aria-label="Toggle nav orientation"
            title={vertical ? "Switch to horizontal" : "Switch to vertical"}
          >
            <OrientationIcon vertical={vertical} />
          </button>

          {/* Dismiss button — desktop only */}
          <button
            onClick={dismiss}
            className="hidden md:flex items-center justify-center w-7 h-7 rounded-full text-ink-light dark:text-[#4B5563] hover:text-ink dark:hover:text-[#E8E6E1] hover:bg-paper-soft dark:hover:bg-[#1A1A1A] transition-colors duration-200"
            aria-label="Hide navigation"
            title="Hide navigation"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Reset position hint — only shows when nav has been moved from default */}
        {useFreePosition && !dragging && (
          <button
            onClick={resetPosition}
            className={`hidden md:block absolute text-[10px] font-sans text-ink-light dark:text-[#4B5563] hover:text-ink dark:hover:text-[#E8E6E1] underline underline-offset-2 whitespace-nowrap ${
              vertical ? "left-1/2 -translate-x-1/2 -bottom-5" : "left-1/2 -translate-x-1/2 -bottom-5"
            }`}
          >
            Reset position
          </button>
        )}
      </nav>
    </>
  );
}