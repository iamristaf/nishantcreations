"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

/** A thin top progress bar that runs while the next page loads. */
function Bar() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const [progress, setProgress] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval>>();
  const location = useRef(`${pathname}?${search}`);

  function start() {
    clearInterval(timer.current);
    setProgress(8);
    timer.current = setInterval(() => setProgress((p) => (p === null ? p : p + (92 - p) * 0.08)), 200);
  }

  function finish() {
    clearInterval(timer.current);
    setProgress((p) => (p === null ? p : 100));
    setTimeout(() => setProgress(null), 300);
  }

  // Route changed: complete the bar.
  useEffect(() => {
    const next = `${pathname}?${search}`;
    if (location.current !== next) { location.current = next; finish(); }
  }, [pathname, search]);

  // Link clicked: start the bar.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      start();
    }
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("click", onClick); clearInterval(timer.current); };
  }, []);

  return (
    <div className="nav-progress" role="progressbar" aria-hidden={progress === null} aria-label="Loading page" data-active={progress !== null}>
      <div style={{ width: `${progress ?? 0}%` }} />
    </div>
  );
}

export function NavigationProgress() {
  return <Suspense fallback={null}><Bar /></Suspense>;
}
