import Link from "next/link";
import { SupportForm } from "@/components/requests/SupportForm";
import { getUserSession } from "@/lib/auth/session";
import { getContent } from "@/lib/content/server";
import { siteMetadata } from "@/lib/site-metadata";

export async function generateMetadata() {
  const { contact: page } = await getContent("pages");
  return siteMetadata(page.title, page.description, "/contact");
}

export default async function ContactPage() {
  const [{ contact: page }, session] = await Promise.all([getContent("pages"), getUserSession()]);
  return (
    <div className="studio-container studio-content">
      <header className="studio-page-heading">
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </header>
      <div className="studio-detail-layout">
        <section id="support" className="auth-panel" aria-labelledby="support-heading">
          <div>
            <h2 id="support-heading" className="text-2xl font-semibold">Get support</h2>
            <p className="mt-2 text-sm text-ink-muted dark:text-night-muted">Open a ticket for account, book, publishing, or product questions. You can follow our replies in your account.</p>
          </div>
          {session ? (
            <>
              <SupportForm />
              <Link href="/account/requests/support" className="studio-text-link text-sm" prefetch={false}>View my support tickets</Link>
            </>
          ) : <Link href="/login?next=%2Fcontact%23support" className="btn-primary justify-self-start">Sign in to open a ticket</Link>}
        </section>
        <div className="space-y-8">
        <section className="studio-detail-section">
          <h2>{page.emailTitle}</h2>
          <p>{page.emailIntro}</p>
          <a href={`mailto:${page.email}`} className="studio-text-link mt-3 inline-block break-all">
            {page.email}
          </a>
          <p className="mt-2 text-sm">{page.replyText}</p>
        </section>
        <section className="studio-detail-section">
          <h2>{page.submissionsTitle}</h2>
          <p>{page.submissionsText}</p>
          <Link href="/submissions" className="studio-text-link mt-3 inline-block">Read the submission guidelines</Link>
        </section>
        </div>
      </div>
    </div>
  );
}
