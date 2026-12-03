import Link from "next/link";
import { redirect } from "next/navigation";
import { SubmissionForm } from "@/components/SubmissionForm";
import { getUserSession } from "@/lib/auth/session";

export const metadata = { title: "Manuscript submission form", robots: { index: false, follow: false } };

export default async function ManuscriptFormPage() {
  const session = await getUserSession();
  if (!session) redirect("/login?next=%2Fsubmit%2Fform");

  return (
    <div className="studio-container studio-content">
      <nav className="studio-breadcrumb" aria-label="Breadcrumb"><Link href="/submissions">For authors</Link></nav>
      <header className="studio-page-heading">
        <h1>Manuscript submission form</h1>
        <p>Tell us about yourself and your story. You’ll be able to follow the review in your account after submitting.</p>
      </header>
      <div className="max-w-3xl">
        <SubmissionForm author={{ name: session.user.name, email: session.user.email }} />
      </div>
    </div>
  );
}
