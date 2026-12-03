"use client";

import { useRouter } from "next/navigation";
import { useRef, useEffect, useState, type FormEvent } from "react";
import { openSupportTicket } from "@/app/account/requests/actions";
import { supportCategories } from "@/lib/requests/model";

export function SupportForm() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const operation = useRef<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      operation.current ??= crypto.randomUUID();
      const form = Object.fromEntries(new FormData(event.currentTarget));
      const result = await openSupportTicket(form, operation.current);
      if (!result.id) {
        setError(result.error || "Your ticket couldn’t be opened.");
        return;
      }
      router.push(`/account/requests/support/${result.id}?received=1`);
    } catch {
      setError("Your ticket couldn’t be opened. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form method="post" onSubmit={submit} className="grid gap-4">
      <label className="form-label">
        Category
        <select name="category" className="form-select mt-1.5" defaultValue="" required>
          <option value="" disabled>Select a category</option>
          {supportCategories.map((category) => <option key={category}>{category}</option>)}
        </select>
      </label>
      <label className="form-label">
        Subject
        <input name="title" className="form-input mt-1.5" placeholder="e.g. I need help with Browser Memory" required minLength={5} maxLength={120} />
      </label>
      <label className="form-label">
        How can we help?
        <textarea name="message" className="form-textarea mt-1.5" placeholder="Tell us what happened and include any relevant reference number." required minLength={15} maxLength={4000} rows={5} />
      </label>
      {error && <p className="error-text" role="alert">{error}</p>}
      <button type="submit" className="btn-primary justify-self-start" disabled={busy || !ready}>{busy ? "Opening ticket…" : "Open support ticket"}</button>
    </form>
  );
}
