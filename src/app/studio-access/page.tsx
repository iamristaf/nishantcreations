import Link from "next/link";
import { BookOpenCheck, BookText, Headphones, Home, Plus, Rocket, Users } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { RequestList } from "@/components/requests/RequestList";
import { requireStudioSession } from "@/lib/auth/session";
import { userSummary } from "@/lib/admin/users";
import { requestCounts } from "@/lib/requests/store";
import { listCatalog } from "@/lib/catalog/store";

export const metadata = { title: "Admin dashboard", robots: { index: false, follow: false } };

export default async function AdminDashboard() {
  const session = await requireStudioSession();
  const [counts, users, books] = await Promise.all([requestCounts(), userSummary(), listCatalog("books")]);
  const stats = [
    { label: "Open support tickets", value: counts.supportOpen, note: `${counts.support} in total`, href: "/studio-access/inbox/support", icon: Headphones, tone: "tone-rose" },
    { label: "Manuscripts to review", value: counts.manuscriptsPending, note: `${counts.manuscripts} in total`, href: "/studio-access/inbox/manuscripts", icon: BookOpenCheck, tone: "tone-teal" },
    { label: "Registered users", value: users.total, note: "Website accounts", href: "/studio-access/users", icon: Users, tone: "tone-indigo" },
    { label: "Books in catalogue", value: books.length, note: "Manage the catalogue", href: "/studio-access/catalog/books", icon: BookText, tone: "tone-amber" },
  ];
  return (
    <AdminShell active="dashboard" email={session.user.email} title="Dashboard" description="An overview of what needs your attention.">
      <dl className="admin-stats">
        {stats.map(({ icon: Icon, ...s }) => (
          <Link key={s.label} href={s.href} prefetch={false} className={`admin-stat ${s.tone}`}>
            <span className="icon-chip"><Icon size={22} aria-hidden="true" /></span>
            <div><dt>{s.label}</dt><dd>{s.value}</dd><small>{s.note}</small></div>
          </Link>
        ))}
      </dl>
      <section className="admin-card mt-8" aria-label="Quick actions">
        <h2>Quick actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/studio-access/catalog/books/new" prefetch={false} className="btn-primary"><Plus size={16} aria-hidden="true" /> Add a book</Link>
          <Link href="/studio-access/catalog/offerings/new" prefetch={false} className="btn-secondary"><Rocket size={16} aria-hidden="true" /> Add a project</Link>
          <Link href="/studio-access/settings?tab=home" prefetch={false} className="btn-secondary"><Home size={16} aria-hidden="true" /> Edit homepage</Link>
        </div>
      </section>
      <div className="admin-grid">
        <section className="admin-card" aria-label="Latest support tickets">
          <h2>Latest tickets <Link href="/studio-access/inbox/support" prefetch={false}>View all</Link></h2>
          <RequestList kind="support" base="/studio-access/inbox/support" limit={5} />
        </section>
        <section className="admin-card" aria-label="Latest manuscripts">
          <h2>Latest manuscripts <Link href="/studio-access/inbox/manuscripts" prefetch={false}>View all</Link></h2>
          <RequestList kind="manuscripts" base="/studio-access/inbox/manuscripts" limit={5} />
        </section>
      </div>
    </AdminShell>
  );
}
