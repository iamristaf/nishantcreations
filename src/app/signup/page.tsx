import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthPage } from "@/components/auth/AuthPage";
import { AuthForm } from "@/components/auth/AuthForm";
import { authConfigured, emailConfigured, googleConfigured } from "@/lib/auth/config";
import { accountReturnPath } from "@/lib/auth/return-path";
import { getUserSession } from "@/lib/auth/session";

export const metadata = { title: "Create an account", robots: { index: false, follow: false } };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const { error, next } = await searchParams;
  const returnTo = accountReturnPath(next);
  if (await getUserSession()) redirect(returnTo);

  return (
    <AuthPage access="signup" title="Create an account" description="Use your email or Google account to get started.">
      <AuthForm mode="signup" enabled={authConfigured()} google={googleConfigured()} email={emailConfigured()} returnTo={returnTo} oauthError={Boolean(error)} />
      <p className="auth-switch">Already registered? <Link href={`/login?next=${encodeURIComponent(returnTo)}`} className="studio-text-link">Sign in</Link></p>
    </AuthPage>
  );
}
