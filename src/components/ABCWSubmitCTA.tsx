"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const FORM_OPEN_DATE = new Date("2026-07-17T00:00:00+05:30");

export function ABCWSubmitCTA({ submissionUrl }: { submissionUrl: string }) {
  const [formOpen, setFormOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setFormOpen(Date.now() >= FORM_OPEN_DATE.getTime());
    const id = setInterval(() => {
      setFormOpen(Date.now() >= FORM_OPEN_DATE.getTime());
    }, 10_000);
    return () => clearInterval(id);
  }, []);

  if (!mounted) return null;

  if (formOpen) {
    return (
      <>
        <p className="font-sans text-2xl text-ink dark:text-night-text font-medium mb-3">
          Ready to enter ABCW?
        </p>
        <p className="text-sm text-ink-muted dark:text-night-muted font-sans max-w-md mx-auto leading-relaxed mb-6">
          The entry form is open now. Fill it out and upload your writing to compete in this contest.
        </p>
        <Link href={submissionUrl} className="btn-primary text-sm">
          Submit Your Entry
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </>
    );
  }

  return (
    <>
      <p className="font-sans text-2xl text-ink dark:text-night-text font-medium mb-3">
        Submissions open 17 July 2026.
      </p>
      <p className="text-sm text-ink-muted dark:text-night-muted font-sans max-w-md mx-auto leading-relaxed mb-6">
        The entry form will unlock automatically on 17 July 2026. Browse the contest details and prepare your writing in the meantime.
      </p>
      <Link href={submissionUrl} className="btn-secondary text-sm">
        Preview the Entry Form
      </Link>
    </>
  );
}

// Smaller inline version for use in the header section
export function ABCWSubmitHeaderButton({ submissionUrl }: { submissionUrl: string }) {
  const [formOpen, setFormOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setFormOpen(Date.now() >= FORM_OPEN_DATE.getTime());
    const id = setInterval(() => {
      setFormOpen(Date.now() >= FORM_OPEN_DATE.getTime());
    }, 10_000);
    return () => clearInterval(id);
  }, []);

  if (!mounted) return null;

  return (
    <Link href={submissionUrl} className="btn-primary mt-8 text-sm">
      {formOpen ? "Submit Your Entry" : "Entry Form — Opens 17 July"}
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}