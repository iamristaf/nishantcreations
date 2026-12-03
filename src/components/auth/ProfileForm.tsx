"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";

export function ProfileForm({ name }: { name: string }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<{ text: string; error?: boolean }>({ text: "" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = String(new FormData(event.currentTarget).get("name") ?? "").trim();
    if (!next) return setNotice({ text: "Enter your name.", error: true });
    setPending(true);
    setNotice({ text: "" });
    try {
      const { error } = await authClient.updateUser({ name: next });
      if (error) throw new Error(error.message);
      setNotice({ text: "Profile updated." });
      router.refresh();
    } catch {
      setNotice({ text: "Your name couldn’t be updated. Please try again.", error: true });
    } finally {
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={submit} className="grid gap-3">
      <label className="form-label" htmlFor="profile-name">Display name</label>
      <input id="profile-name" name="name" className="form-input" defaultValue={name} autoComplete="name" required maxLength={100} />
      <button type="submit" className="btn-primary justify-self-start" disabled={pending || !ready}>{pending ? "Saving…" : "Save changes"}</button>
      {notice.text && <p role={notice.error ? "alert" : "status"} className={notice.error ? "error-text" : "text-sm"}>{notice.text}</p>}
    </form>
  );
}
