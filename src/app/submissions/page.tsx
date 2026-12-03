import Link from "next/link";
import { getContent } from "@/lib/content/server";
import { siteMetadata } from "@/lib/site-metadata";

export async function generateMetadata() {
  const { submissions: page } = await getContent("pages");
  return siteMetadata(page.title, page.description, "/submissions");
}

export default async function ForAuthorsPage() {
  const { submissions: page } = await getContent("pages");
  return (
    <div className="studio-container studio-content">
      <header className="studio-page-heading">
        <h1>{page.title}</h1>
        <p>{page.description}</p>
        <div className="studio-actions">
          <Link href="/submit/form" className="btn-primary" prefetch={false}>Start a submission</Link>
          <Link href="/account/requests/manuscripts" className="btn-secondary" prefetch={false}>Check my submissions</Link>
        </div>
      </header>

      <div className="studio-detail-layout">
        <div>
          <section className="studio-detail-section">
            <h2>What we publish</h2>
            <p>Send us an original novel, short story, poem, or book proposal you own the rights to. The form asks whether the work is complete, has been published before, or is under contract so the editorial team can assess it in context.</p>
          </section>
          <section className="studio-detail-section">
            <h2>What to prepare</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted dark:text-night-muted">
              <li>Your author name, contact details, and any relevant writing experience.</li>
              <li>The title, genre, audience, language, and approximate word count.</li>
              <li>A one-line pitch and a synopsis that covers the beginning, middle, and end.</li>
              <li>Details about your characters, setting, and what makes the story distinctive.</li>
              <li>Information about your rights, publication history, and interest in working with an editor.</li>
            </ul>
          </section>
          <section className="studio-detail-section">
            <h2>How editorial review works</h2>
            <p>Sign in before starting so the studio can attach your entry to your account. After you submit, open your manuscript history to see its review status and any editorial replies. The team may ask for more material if your work is shortlisted.</p>
          </section>
        </div>
        <aside className="studio-related" aria-labelledby="submission-review">
          <h2 id="submission-review">{page.reviewTitle}</h2>
          <p className="text-sm text-ink-muted dark:text-night-muted">{page.reviewText}</p>
          <Link href="/explore/publishing" className="mt-4 inline-block">About our publishing programme</Link>
        </aside>
      </div>
    </div>
  );
}
