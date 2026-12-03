import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthPage } from "@/components/auth/AuthPage";
import { AuthForm } from "@/components/auth/AuthForm";
import { authConfigured, emailConfigured, googleConfigured } from "@/lib/auth/config";
import { accountReturnPath } from "@/lib/auth/return-path";
import { getUserSession } from "@/lib/auth/session";

export const metadata = { title: "Sign in", robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const { error, next } = await searchParams;
  const returnTo = accountReturnPath(next);
  if (await getUserSession()) redirect(returnTo);

  return (
    <AuthPage access="login" title="Sign in" description="Access your submissions, support tickets, and profile.">
      <AuthForm mode="login" enabled={authConfigured()} google={googleConfigured()} email={emailConfigured()} returnTo={returnTo} oauthError={Boolean(error)} />
      <p className="auth-switch">New here? <Link href={`/signup?next=${encodeURIComponent(returnTo)}`} className="studio-text-link">Create an account</Link></p>
    </AuthPage>
  );
}
