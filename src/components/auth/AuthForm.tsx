"use client";

import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { GoogleMark } from "./GoogleMark";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { authClient, studioAuthClient } from "@/lib/auth/client";

type Mode = "login" | "signup" | "studio" | "reset";

export function AuthForm({
  mode,
  enabled,
  google = false,
  email = false,
  token,
  oauthError = false,
  returnTo = "/account",
}: {
  mode: Mode;
  enabled: boolean;
  google?: boolean;
  email?: boolean;
  token?: string;
  oauthError?: boolean;
  returnTo?: string;
}) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [reveal, setReveal] = useState(false);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ text: string; error?: boolean }>(
    oauthError ? { text: "Google sign-in could not be completed. If you have a password account, verify its email first. If you previously signed up with a password, sign in and connect Google from your account.", error: true } : { text: "" },
  );
  const signup = mode === "signup";
  const studio = mode === "studio";
  const reset = mode === "reset";
  const canUseForm = enabled && (!reset || Boolean(token) || email);
  const canSendVerification = mode === "login" && email;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !canUseForm) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const form = new FormData(event.currentTarget, submitter);
    const address = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");
    const action = String(form.get("action") ?? "");
    setPending(true);
    setStatus({ text: "" });

    try {
      if (action === "verify") {
        const { error } = await authClient.sendVerificationEmail({ email: address, callbackURL: `/login?next=${encodeURIComponent(returnTo)}` });
        if (error) throw new Error(error.message);
        setStatus({ text: "If the account needs verification, we’ve sent a new link." });
        return;
      }
      if (signup) {
        const { error } = await authClient.signUp.email({
          name: String(form.get("name") ?? "").trim(),
          email: address,
          password,
          callbackURL: `/login?next=${encodeURIComponent(returnTo)}`,
        });
        if (error) throw new Error(error.message);
        if (email) {
          setStatus({ text: "Check your email for a verification link, then sign in." });
        } else {
          router.replace(returnTo);
          router.refresh();
        }
        return;
      }
      if (reset) {
        const { error } = token
          ? await authClient.resetPassword({ newPassword: password, token })
          : await authClient.requestPasswordReset({ email: address, redirectTo: "/reset-password" });
        if (error) throw new Error(error.message);
        setStatus({ text: token ? "Password updated. You can now sign in." : "If this email has an account, we’ve sent a reset link." });
        return;
      }

      const client = studio ? studioAuthClient : authClient;
      const { error } = await client.signIn.email({ email: address, password, rememberMe: !studio });
      if (error) throw new Error(studio ? "The studio credentials are invalid." : error.message);
      router.replace(studio ? "/studio-access" : returnTo);
      router.refresh();
    } catch (error) {
      setStatus({ text: error instanceof Error ? error.message : "Please try again.", error: true });
    } finally {
      setPending(false);
    }
  }

  async function continueWithGoogle() {
    if (pending) return;
    setPending(true);
    setStatus({ text: "" });
    try {
      const { data, error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: returnTo,
        errorCallbackURL: `/${signup ? "signup" : "login"}?error=google&next=${encodeURIComponent(returnTo)}`,
        disableRedirect: true,
      });
      if (error || !data?.url) throw new Error(error?.message || "Google sign-in is unavailable.");
      window.location.assign(data.url);
    } catch (error) {
      setStatus({ text: error instanceof Error ? error.message : "Please try again.", error: true });
      setPending(false);
    }
  }

  return (
    <div className="auth-methods">
      {google && enabled && (
        <button className="google-auth-button" type="button" disabled={pending || !ready} onClick={continueWithGoogle}>
          <GoogleMark />
          {signup ? "Sign up with Google" : "Sign in with Google"}
        </button>
      )}
      {google && canUseForm && <div className="auth-divider"><span>or use email</span></div>}
      {canUseForm ? (
        <form method="post" className="grid gap-4" onSubmit={submit}>
          {signup && (
            <label className="form-label">
              Full name
              <input className="form-input mt-1.5" name="name" autoComplete="name" placeholder="e.g. Aditi Sharma" required maxLength={100} />
            </label>
          )}
          {!token && (
            <label className="form-label">
              Email address
              <input className="form-input mt-1.5" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
            </label>
          )}
          {(!reset || token) && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <label className="form-label" htmlFor="auth-password">{token ? "New password" : "Password"}</label>
                {canSendVerification && <Link href="/reset-password" className="studio-text-link text-sm">Forgot password?</Link>}
              </div>
              <div className="auth-password">
                <input
                  className="form-input"
                  id="auth-password"
                  name="password"
                  type={reveal ? "text" : "password"}
                  autoComplete={signup || token ? "new-password" : "current-password"}
                  placeholder={signup || token ? "At least 12 characters" : "Enter your password"}
                  required
                  minLength={signup || token ? 12 : undefined}
                  maxLength={128}
                />
                <button type="button" aria-label={reveal ? "Hide password" : "Show password"} className="site-icon-button" onClick={() => setReveal(!reveal)}>
                  {reveal ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
            </div>
          )}
          <button type="submit" className="btn-primary" disabled={pending || !ready}>
            {pending ? "Please wait…" : signup ? "Create account" : reset ? token ? "Set password" : "Send reset link" : "Sign in"}
          </button>
          {canSendVerification && (
            <button
              type="submit"
              formNoValidate
              onClick={(event) => {
                const emailInput = event.currentTarget.form?.elements.namedItem("email");
                if (emailInput instanceof HTMLInputElement && !emailInput.reportValidity()) event.preventDefault();
              }}
              name="action"
              value="verify"
              disabled={pending || !ready}
              className="studio-text-link justify-self-start text-sm"
            >
              Resend verification link
            </button>
          )}
        </form>
      ) : (
        <p role="status" className="text-sm text-ink-muted dark:text-night-muted">
          {enabled ? "Password reset email is currently unavailable. If your account is connected to Google, you can sign in with Google." : "Account services are temporarily unavailable."}
        </p>
      )}
      {status.text && <p role={status.error ? "alert" : "status"} className={status.error ? "error-text" : "text-sm"}>{status.text}</p>}
    </div>
  );
}
