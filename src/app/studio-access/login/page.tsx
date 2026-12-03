import Image from "next/image";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/AuthForm";
import { authConfigured } from "@/lib/auth/config";
import { getStudioSession } from "@/lib/auth/session";

export const metadata = { title: "Admin sign-in", robots: { index: false, follow: false } };

export default async function StudioLoginPage() {
  if (await getStudioSession()) redirect("/studio-access");

  return (
    <div className="studio-container auth-page">
      <div className="auth-layout auth-layout-single">
        <div className="auth-main">
          <Image src="/logo.png" width={48} height={48} alt="" className="mb-5 rounded-xl" />
          <header>
            <p className="auth-studio-name">Nishant Creations · Admin</p>
            <h1>Administrator sign-in</h1>
            <p>Restricted area. Authorised administrators only.</p>
          </header>
          <AuthForm mode="studio" enabled={authConfigured()} />
        </div>
      </div>
    </div>
  );
}
