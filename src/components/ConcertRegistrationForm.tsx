"use client";

import { useState } from "react";
import { registerForConcert } from "@/lib/concertRegistrations";

export function ConcertRegistrationForm({
  concertSlug,
  onSuccess,
}: {
  concertSlug: string;
  onSuccess: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setError("");
    const result = await registerForConcert(concertSlug, trimmedName, trimmedEmail);
    setLoading(false);

    if (result.success) {
      onSuccess();
    } else {
      setError(result.error || "Registration failed.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-3 max-w-md">
        <input
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(""); }}
          placeholder="Your name"
          className="form-input"
          disabled={loading}
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setError(""); }}
          placeholder="your@email.com"
          className="form-input"
          disabled={loading}
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="btn-primary py-3 px-6 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Registering...
            </span>
          ) : (
            "Register Free"
          )}
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-500 font-sans mt-2">{error}</p>
      )}
      <p className="text-xs text-ink-light dark:text-night-subtle font-sans mt-3 leading-relaxed">
        Use the same email you will join the YouTube Live stream with. Your name and masked email will be shown publicly in the attendee list below.
      </p>
    </form>
  );
}