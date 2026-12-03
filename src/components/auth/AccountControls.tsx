"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { NotificationBell } from "@/components/NotificationBell";
import { authClient, studioAuthClient } from "@/lib/auth/client";

export function AccountNav({ onClick }: { onClick?: () => void }) {
  const { data } = authClient.useSession();
  return <Link href={data ? "/account" : "/login"} onClick={onClick}>{data ? "Account" : "Sign in"}</Link>;
}

export function SignOutButton({ studio = false }: { studio?: boolean }) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function signOut() {
    setPending(true);
    setStatus("");
    try {
      const { error } = await (studio ? studioAuthClient : authClient).signOut();
      if (error) throw new Error(error.message);
      router.replace(studio ? "/studio-access/login" : "/");
      router.refresh();
    } catch {
      setStatus("Sign-out failed. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <button type="button" disabled={pending} onClick={signOut} className="btn-secondary">Sign out</button>
      {status && <p role="alert" className="error-text">{status}</p>}
    </div>
  );
}

export function ConnectGoogleButton() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function connect() {
    setPending(true);
    setStatus("");
    try {
      const { data, error } = await authClient.linkSocial({
        provider: "google",
        callbackURL: "/account/profile?google=connected",
        errorCallbackURL: "/account/profile?google=error",
        disableRedirect: true,
      });
      if (error || !data?.url) throw new Error(error?.message || "Google couldn’t be connected.");
      window.location.assign(data.url);
    } catch {
      setStatus("Google couldn’t be connected. Confirm that your Google account uses this email address.");
      setPending(false);
    }
  }

  return (
    <div>
      <button type="button" disabled={pending} onClick={connect} className="btn-secondary">Connect Google</button>
      {status && <p role="alert" className="error-text">{status}</p>}
    </div>
  );
}

export function UserBell() {
  const { data } = authClient.useSession();
  return data ? <NotificationBell audience="user" /> : null;
}
