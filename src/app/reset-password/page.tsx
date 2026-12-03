import Link from "next/link";
import { AuthPage } from "@/components/auth/AuthPage";
import { AuthForm } from "@/components/auth/AuthForm";
import { authConfigured, emailConfigured } from "@/lib/auth/config";

export const metadata = { title: "Reset password", robots: { index: false, follow: false } };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string; error?: string }> }) {
  const { token, error } = await searchParams;

  return (
    <AuthPage title="Reset password" description={token ? "Choose a new password for your account." : "Enter your email to receive a password reset link."}>
      {error && <p role="alert" className="error-text mb-4">This link has expired or is invalid. Request a new link below.</p>}
      <AuthForm mode="reset" enabled={authConfigured()} email={emailConfigured()} token={token} />
      <Link href="/login" className="studio-text-link mt-5 inline-block text-sm">Back to sign in</Link>
    </AuthPage>
  );
}
