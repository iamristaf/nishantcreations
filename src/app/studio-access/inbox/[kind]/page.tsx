import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { notFound } from "next/navigation";
import { requireStudioSession } from "@/lib/auth/session";
import { isRequestKind } from "@/lib/requests/model";
import { RequestList } from "@/components/requests/RequestList";

export const metadata = { title: "Studio inbox", robots: { index: false, follow: false } };

export default async function StudioInbox({ params, searchParams }: {
  params: Promise<{ kind: string }>;
  searchParams: Promise<{ after?: string }>;
}) {
  const session = await requireStudioSession();
  const { kind } = await params;
  if (!isRequestKind(kind)) notFound();
  const { after } = await searchParams;
  return (
    <AdminShell active={kind === "support" ? "support" : "manuscripts"} email={session.user.email}
      title={kind === "support" ? "Support tickets" : "Manuscript submissions"}
      description={kind === "support" ? "Read requests, reply to users, and resolve issues." : "Read submissions, update their review status, and share editorial feedback."}>
      <nav className="admin-tabs" aria-label="Inboxes">
        <Link href="/studio-access/inbox/support" prefetch={false} aria-current={kind === "support" ? "page" : undefined}>Support</Link>
        <Link href="/studio-access/inbox/manuscripts" prefetch={false} aria-current={kind === "manuscripts" ? "page" : undefined}>Manuscripts</Link>
      </nav>
      <RequestList kind={kind} base={`/studio-access/inbox/${kind}`} cursor={after} />
    </AdminShell>
  );
}
