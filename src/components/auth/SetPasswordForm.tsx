"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { setAccountPassword } from "@/app/account/password";

export function SetPasswordForm() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const data = new FormData(event.currentTarget);
      const result = await setAccountPassword(String(data.get("password")));
      if (!result.saved) setError(result.error || "The password couldn’t be set.");
      else router.refresh();
    } catch {
      setError("The password couldn’t be set. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={submit} className="grid gap-2">
      <label className="form-label">
        Add a password
        <input name="password" className="form-input mt-1.5" type="password" autoComplete="new-password" placeholder="At least 12 characters" minLength={12} maxLength={128} required />
      </label>
      <button type="submit" className="btn-secondary justify-self-start" disabled={pending || !ready}>{pending ? "Saving…" : "Save password"}</button>
      {error && <p className="error-text" role="alert">{error}</p>}
    </form>
  );
}
